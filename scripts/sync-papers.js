#!/usr/bin/env node
/*
 * 论文台账 · 自动同步脚本
 * 扫描 summaries/*.md（paper-summarize-fetch 六段式总结），生成 data/papers.js。
 * 已收录条目保持原 id 与相对顺序；新总结排在最前（作为最新收录）。
 * 用法: node scripts/sync-papers.js
 */

const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawnSync } = require("child_process");
const { refreshLocalPdfBindings } = require("./local-pdf-bindings.js");
const Parser = require(path.join(__dirname, "..", "shared", "paper-parser.js"));
const PublicationWindow = require(path.join(__dirname, "..", "shared", "publication-window.js"));

const ROOT = path.resolve(__dirname, "..");
const SUMMARIES_DIR = path.join(ROOT, "summaries");
const OUT_DIR = path.join(ROOT, "data");
const OUT_FILE = path.join(OUT_DIR, "papers.js");
const THEME_FILE = path.join(OUT_DIR, "theme-tags.json");
const fillThemes = process.argv.includes("--fill-themes");
const pythonArg = process.argv.indexOf("--python");
const python = pythonArg >= 0 && process.argv[pythonArg + 1] ? process.argv[pythonArg + 1] : "python";
const dateArg = process.argv.indexOf('--as-of');
const asOf = dateArg >= 0 ? process.argv[dateArg + 1] : PublicationWindow.today();

function fillMissingThemes(papers) {
  const temporary = path.join(os.tmpdir(), `paper-ledger-themes-${process.pid}-${Date.now()}.json`);
  try {
    fs.writeFileSync(temporary, JSON.stringify(papers), "utf8");
    const result = spawnSync(
      python,
      [path.join(__dirname, "fill_theme_tags.py"), "--write", "--input", temporary],
      { cwd: ROOT, stdio: "inherit" },
    );
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`主题补全失败（exit ${result.status}）`);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

/* 主题标签映射：DOI(小写) → 研究主题数组（data/theme-tags.json，人工维护） */
function loadThemeMap() {
  try {
    const map = JSON.parse(fs.readFileSync(THEME_FILE, "utf8"));
    const out = {};
    for (const [doi, tags] of Object.entries(map || {})) {
      out[String(doi).toLowerCase()] = Array.isArray(tags) ? tags.map((t) => String(t).trim()).filter(Boolean) : [];
    }
    return out;
  } catch (err) {
    console.warn("data/theme-tags.json 读取失败，本次不带主题标签:", err.message);
    return {};
  }
}

function attachTags(papers, themeMap) {
  let missing = 0;
  for (const p of papers) {
    const key = String(p.doi || "").toLowerCase();
    const tags = key && themeMap[key] ? themeMap[key] : [];
    if (!tags.length) missing++;
    p.tags = tags;
  }
  if (missing) console.warn(`注意：${missing} 篇论文未配置主题标签（详见 data/theme-tags.json）`);
  return papers;
}

/* ── 主流程 ──────────────────────────────────────────────────────── */
function main() {
  if (!fs.existsSync(SUMMARIES_DIR)) {
    console.error("summaries/ 目录不存在:", SUMMARIES_DIR);
    process.exit(1);
  }

  const files = fs.readdirSync(SUMMARIES_DIR).filter((f) => f.endsWith(".md")).sort();
  const parsed = [];
  for (const f of files) {
    const md = fs.readFileSync(path.join(SUMMARIES_DIR, f), "utf8");
    const entry = Parser.parseSummary(md);
    if (!entry.title) {
      console.warn("跳过（无标题）:", f);
      continue;
    }
    entry.id = Parser.entryId(entry.title);
    entry._file = f;
    parsed.push(entry);
  }

  /* 读取现有数据，保持已收录条目的相对顺序；新条目（按标题判断）放最前 */
  let existing = [];
  if (fs.existsSync(OUT_FILE)) {
    try {
      const src = fs.readFileSync(OUT_FILE, "utf8");
      const m = src.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
      if (m) existing = JSON.parse(m[1]);
    } catch (err) {
      console.warn("现有 data/papers.js 解析失败，重新生成:", err.message);
      existing = [];
    }
  }

  /*
   * Reconcile by DOI first, then title.  A pending placeholder may be
   * removed after its replacement summary is written; records without a
   * replacement must nevertheless remain in the ledger instead of silently
   * disappearing from data/papers.js.
   */
  const existingByDoi = new Map(
    existing
      .filter((p) => p.doi)
      .map((p) => [String(p.doi).trim().toLowerCase(), p]),
  );
  const existingByTitle = new Map(existing.map((p) => [p.title, p]));
  const replacements = new Map();
  const fresh = [];

  for (const p of parsed) {
    const key = String(p.doi || "").trim().toLowerCase();
    const ex = (key && existingByDoi.get(key)) || existingByTitle.get(p.title);
    if (ex) {
      p.id = ex.id;
      replacements.set(ex.id, p);
    } else {
      fresh.push(p);
    }
  }

  const knownOrder = existing.map((ex) => replacements.get(ex.id) || ex);
  const retiredPath = path.join(OUT_DIR, 'retired-papers.json');
  const retired = new Set(fs.existsSync(retiredPath)
    ? JSON.parse(fs.readFileSync(retiredPath,'utf8')).retired.map(p => String(p.doi).trim().toLowerCase()) : []);
  const heldDir = path.join(SUMMARIES_DIR, 'date-unverified');
  if (fs.existsSync(heldDir)) {
    for (const file of fs.readdirSync(heldDir).filter(name => name.endsWith('.md'))) {
      const entry = Parser.parseSummary(fs.readFileSync(path.join(heldDir, file), 'utf8'));
      if (entry.doi) retired.add(String(entry.doi).trim().toLowerCase());
    }
  }
  const ordered = PublicationWindow.filterRecent([...fresh, ...knownOrder], asOf)
    .filter(p => !retired.has(String(p.doi || '').trim().toLowerCase()))
    .map(({ _file, ...p }) => p);
  if (fillThemes) fillMissingThemes(ordered);
  attachTags(ordered, loadThemeMap());
  const localPdfCount = refreshLocalPdfBindings(ROOT, ordered);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const body = `/* 自动生成: node scripts/sync-papers.js · 请勿手改 */\nwindow.PAPERLEDGER_SEED = ${JSON.stringify(ordered, null, 2)};\n`;
  fs.writeFileSync(OUT_FILE, body, "utf8");

  /* 数据文件版本号：更新 index.html 引用，绕过浏览器/CDN 缓存 */
  const stamp = Math.floor(Date.now() / 1000).toString(36);
  const indexFile = path.join(ROOT, "index.html");
  let indexSrc = fs.readFileSync(indexFile, "utf8");
  const next = `data/papers.js?v=${stamp}`;
  indexSrc = indexSrc.replace(/data\/papers\.js(\?v=[a-z0-9]+)?/g, next);
  indexSrc = indexSrc.replace(/(shared\/publication-window\.js|shared\/ledger-store\.js|shared\/theme-stats\.js|data\/agriculture-(?:topics|hotspots)\.js|styles\.css|app\.js)(\?v=[a-z0-9]+)?/g, `$1?v=${stamp}`);
  fs.writeFileSync(indexFile, indexSrc, "utf8");

  console.log(`已同步 ${ordered.length} 篇 → data/papers.js`);
  console.log(`已刷新 ${localPdfCount} 个本地全文链接 → skill-runs/local-ledger/pdf-bindings.js`);
  console.log(`版本号已更新 → index.html 引用 ${next}`);
  const added = ordered.filter(p => !existingByDoi.has(String(p.doi || '').trim().toLowerCase()));
  if (added.length) {
    console.log("新增:", added.map((p) => "  " + p.title.slice(0, 70)).join("\n"));
  } else {
    console.log("无新增总结。");
  }
}

main();
