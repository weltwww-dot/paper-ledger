#!/usr/bin/env node
"use strict";

/* 一次真实浏览器会话覆盖：长文本布局、收起交互、PDF 新标签及发表时间倒序。 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn, spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const edge = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].find(fs.existsSync);

if (!edge) {
  console.error("FAIL: 未找到 Microsoft Edge，无法执行网站回归测试。");
  process.exit(1);
}

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "paper-ledger-regressions-"));
const fixtureFile = path.join(ROOT, `.site-regressions-${process.pid}.html`);
const port = 21000 + (process.pid % 10000);
const longToken = "EXPTIMECOMPLETE".repeat(32);
const dates = [
  ["invalid-day", "2026-02-30"],
  ["same-iso", "2026-09-10"],
  ["invalid-text", "日期未知"],
  ["year-only", "2026年"],
  ["same-zh", "2026年9月10日"],
  ["missing", ""],
  ["older-iso", "2026-09-09"],
  ["prior-year", "2025-12-31"],
  ["august", "2026-08-01"],
  ["boundary", "2026-07-01"],
  ["month-july", "2026-07"],
  ["month-current", "2026-10"],
  ["expired", "2026-06-30"],
  ["future", "2026-10-02"],
];
const expectedOrder = ["month-current", "same-iso", "same-zh", "older-iso", "august", "boundary", "month-july"];
const seed = dates.map(([id, published]) => ({
  id,
  title: id === "same-iso" ? longToken : `Regression ${id}`,
  journal: "Regression Journal",
  year: "2026",
  published,
  direction: {
    "older-iso": "信息安全",
    august: "农业计算与人工智能",
    boundary: "智慧农业",
  }[id] || "人工智能",
  tags: {
    "same-iso": ["深度学习"],
    "older-iso": ["隐私保护"],
    august: ["产量预测", "深度学习"],
    boundary: ["作物类型识别", "产量预测"],
  }[id] || [],
  summary: "用于验证论文台账前端回归的测试摘要。",
  question: "用于验证展开、收起与排序交互是否保持稳定。",
  method: id === "same-iso" ? longToken : "通过受控测试数据验证关键交互。",
  experiments: "浏览器端执行布局、导航与排序断言。",
  contribution: "以一次浏览器会话覆盖四类关键回归。",
  doi: `10.1000/${id}`,
  pdf: id === "same-iso" ? `papers/${longToken}.pdf` : "",
}));

let server;
let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = html.replace(/<script src="data\/agriculture-hotspots\.js(?:\?v=[^"]*)?" defer><\/script>/, "");
html = html.replace(/<script src="data\/papers\.js(?:\?v=[^"]*)?" defer><\/script>/, `<script>
  const NativeDate = Date;
  window.Date = class extends NativeDate {
    constructor(...args) { super(...(args.length ? args : ['2026-10-01T04:00:00Z'])); }
    static now() { return NativeDate.parse('2026-10-01T04:00:00Z'); }
  };
  window.PAPERLEDGER_SEED = ${JSON.stringify(seed)};
  window.AgricultureHotspots = {
    "农机路径规划": ["10.1000/august"],
    "AI 智能施药": ["10.1000/boundary"],
  };
</script>`);
html = html.replace("</body>", `<output id="site-regressions-test"></output>
  <script>
    const expectedOrder = ${JSON.stringify(expectedOrder)};
    let scrollRequest = null;
    Element.prototype.scrollIntoView = function(options) {
      scrollRequest = { target: this.id, behavior: options && options.behavior, block: options && options.block };
    };
    function report() {
      const failures = [];
      const latest = document.querySelector('#latest');
      const more = document.querySelector('#latest-more');
      const floating = document.querySelector('#latest-collapse-floating');
      if (more && !more.hidden && /查看全部/.test(more.textContent)) more.click();

      const actualOrder = [...document.querySelectorAll('#latest-list .paper')].map((card) => card.dataset.id);
      if (JSON.stringify(actualOrder) !== JSON.stringify(expectedOrder)) {
        failures.push('发表时间顺序:' + JSON.stringify({ expected: expectedOrder, actual: actualOrder }));
      }

      document.querySelectorAll('#latest-list .paper').forEach((card) => { card.open = true; });
      document.querySelectorAll('#latest-list .paper').forEach((card, cardIndex) => {
        const cardBox = card.getBoundingClientRect();
        card.querySelectorAll('.paper__blocks, .paper__block, .paper__block-text, .paper__foot, .paper__foot .link').forEach((node) => {
          const box = node.getBoundingClientRect();
          if (box.left < cardBox.left - 1 || box.right > cardBox.right + 1 || node.scrollWidth > node.clientWidth + 1) {
            failures.push('横向溢出:' + cardIndex + ':' + node.className + ':' + node.clientWidth + '/' + node.scrollWidth);
          }
        });
      });

      const pdfLink = [...document.querySelectorAll('.paper__foot a')].find((link) => link.textContent.includes('PDF'));
      if (!pdfLink || pdfLink.target !== '_blank' || !pdfLink.rel.split(/\\s+/).includes('noopener') || !pdfLink.rel.split(/\\s+/).includes('noreferrer')) {
        failures.push('PDF导航:' + JSON.stringify({ href: pdfLink && pdfLink.getAttribute('href'), target: pdfLink && pdfLink.target, rel: pdfLink && pdfLink.rel }));
      }

      const expandedCardCount = document.querySelectorAll('.paper').length;
      const rect = floating && floating.getBoundingClientRect();
      const style = floating && getComputedStyle(floating);
      const floatingVisible = Boolean(floating && !floating.hidden && style.display !== 'none' && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth);
      scrollRequest = null;
      if (floating) floating.click();
      const stayedExpandedDuringScroll = more.textContent.includes('收起') && document.querySelectorAll('.paper').length === expandedCardCount;
      const smoothRequested = Boolean(scrollRequest && scrollRequest.target === 'latest' && scrollRequest.behavior === 'smooth' && scrollRequest.block === 'start');
      window.dispatchEvent(new Event('scrollend'));
      window.setTimeout(() => {
        const collapsed = !more.hidden && more.textContent.includes('查看全部') && document.querySelectorAll('.paper').length < expandedCardCount;
        if (!floatingVisible || !smoothRequested || !stayedExpandedDuringScroll || !collapsed) {
          failures.push('收起交互:' + JSON.stringify({ floatingVisible, smoothRequested, stayedExpandedDuringScroll, collapsed, scrollRequest, latestTop: latest && latest.getBoundingClientRect().top }));
        }
        const directionButton = (selector, direction) =>
          [...document.querySelectorAll(selector + ' .chip')].find(button => button.textContent.startsWith(direction + ' '));
        const latestIds = () => [...document.querySelectorAll('#latest-list .paper')].map(card => card.dataset.id).join(',');
        const list = document.querySelector('#latest-list');
        for (const [direction, ids, theme] of [
          ['人工智能', 'month-current,same-iso,same-zh,month-july', '深度学习'],
          ['信息安全', 'older-iso', '隐私保护'],
          ['智慧农业', 'august,boundary', '农机路径规划'],
        ]) {
          const filter = directionButton('#filter-chips', direction);
          const scope = directionButton('#pulse-scope-chips', direction);
          if (!filter || !scope) {
            failures.push('研究方向:缺少共享筛选入口 · ' + direction);
            continue;
          }
          filter.click();
          if (document.querySelector('#filter-row').nextElementSibling !== list || latestIds() !== ids) {
            failures.push('研究方向:收录布局或列表不一致 · ' + direction);
          }
          directionButton('#pulse-scope-chips', direction).click();
          const topic = [...document.querySelectorAll('#pulse-hot-list .pulse-hot')].find(button => button.dataset.tag === theme);
          if (!topic) failures.push('研究方向:缺少共享热点 · ' + direction);
        }
        const hot = [...document.querySelectorAll('#pulse-hot-list .pulse-hot')];
        const planning = hot.find(button => button.dataset.tag === '农机路径规划');
        const spraying = hot.find(button => button.dataset.tag === 'AI 智能施药');
        if (hot.length !== 2 || !planning || !spraying || !planning.textContent.includes('1 篇') ||
            !spraying.textContent.includes('1 篇')) {
          failures.push('农业热点:未按计算方向计数');
        } else {
          planning.click();
          if (latestIds() !== 'august' || !list.querySelector('.tag--theme')?.textContent.includes('产量预测')) {
            failures.push('农业主题:计算热点筛选或原应用标签有误');
          }
          [...document.querySelectorAll('#pulse-hot-list .pulse-hot')].find(button => button.dataset.tag === 'AI 智能施药').click();
          if (latestIds() !== 'boundary') failures.push('农业主题:AI 智能施药筛选有误');
          directionButton('#filter-chips', '信息安全').click();
          directionButton('#pulse-scope-chips', '全部').click();
          [...document.querySelectorAll('#pulse-hot-list .pulse-hot')].find(button => button.dataset.tag === '农机路径规划').click();
          if (latestIds() !== 'august') failures.push('全部热点:主题筛选沿用了上一个研究方向');
        }
        document.querySelector('#import-text').value = ${JSON.stringify('## 基本信息\n- **标题**: Month import regression\n- **发表**: 2026-10\n- **期刊/会议**: Regression Journal\n- **DOI**: 10.1000/month-import\n## 一句话概括\n月份精度导入测试。')};
        document.querySelector('#import-parse').click();
        if (document.querySelector('#import-published').value !== '2026-10') failures.push('月份导入:解析后丢失年月');
        document.querySelector('#import-direction').value = '农业计算与人工智能';
        document.querySelector('#import-tags').value = '深度学习';
        document.querySelector('#import-confirm').click();
        if (document.querySelector('#import-confirm').disabled || !document.querySelector('#import-help').classList.contains('field__helper--error')) {
          failures.push('农业录入:缺少主主题时仍可录入');
        }
        document.querySelector('#import-tags').value = '倒伏风险预测；深度学习';
        document.querySelector('#import-confirm').click();
        window.setTimeout(() => {
          const imported = [...document.querySelectorAll('#latest-list .paper')].some(card => card.textContent.includes('Month import regression') && card.textContent.includes('2026-10'));
          if (!imported) failures.push('月份导入:未成功收录');
          const agricultureCount = [...document.querySelectorAll('#filter-chips .chip')].some(btn => btn.textContent === '智慧农业 3');
          if (!agricultureCount) failures.push('智慧农业:旧名称导入后未归入新方向');
          document.documentElement.dataset.siteRegressionsTest = failures.length ? 'fail' : 'pass';
          document.querySelector('#site-regressions-test').textContent = failures.join('|');
        }, 400);
      }, 0);
    }
    window.addEventListener('load', () => window.setTimeout(report, 0));
  </script></body>`);

try {
  fs.writeFileSync(fixtureFile, html, "utf8");
  server = spawn("python", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "--directory", ROOT], { stdio: "ignore", windowsHide: true });
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1000);
  const run = spawnSync(edge, [
    "--headless=new", "--edge-skip-compat-layer-relaunch", "--disable-gpu",
    `--user-data-dir=${profileDir}`, "--window-size=1280,900", "--virtual-time-budget=5000", "--dump-dom",
    `http://127.0.0.1:${port}/${path.basename(fixtureFile)}`,
  ], { encoding: "utf8", timeout: 15000, maxBuffer: 64 * 1024 * 1024 });
  if (run.error) throw run.error;
  if (run.status !== 0 || !/data-site-regressions-test="pass"/.test(run.stdout)) {
    const state = (run.stdout.match(/data-site-regressions-test="([^"]+)"/) || [])[1] || "未执行";
    const detail = (run.stdout.match(/<output id="site-regressions-test">([^<]*)<\/output>/) || [])[1] || "未返回诊断详情";
    console.error(`FAIL: state=${state}; ${detail}; browserStatus=${run.status}`);
    process.exitCode = 1;
  } else {
    console.log("PASS: 一次浏览器会话通过布局、收起、PDF 导航、发表时间顺序及农业主题筛选和录入回归。");
  }
} finally {
  if (server) server.kill();
  fs.rmSync(fixtureFile, { force: true });
  const tempRoot = fs.realpathSync(os.tmpdir());
  const resolvedProfile = fs.realpathSync(profileDir);
  if (!resolvedProfile.startsWith(tempRoot + path.sep)) throw new Error(`拒绝清理临时目录之外的路径：${resolvedProfile}`);
  fs.rmSync(resolvedProfile, { recursive: true, force: true });
}
