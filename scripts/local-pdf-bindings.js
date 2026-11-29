"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

function within(folder, file) {
  const relative = path.relative(folder, file);
  return relative !== "" && relative !== ".."
    && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative);
}

function refreshLocalPdfBindings(root, papers) {
  const runs = path.join(root, "skill-runs");
  const attemptsPath = path.join(runs, "pdf_attempts.json");
  const attempts = fs.existsSync(attemptsPath)
    ? JSON.parse(fs.readFileSync(attemptsPath, "utf8"))
    : {};
  const manifests = new Map();
  const bindings = {};

  for (const paper of papers) {
    if (paper.pdf || paper.contentState !== "complete") continue;
    const doi = String(paper.doi || "").trim().toLowerCase();
    const attempt = attempts[doi];
    const evidence = attempt?.evidence || "";
    const sha256 = attempt?.source_pdf_sha256;
    if (!doi || !/^[a-f0-9]{64}$/.test(sha256) || !evidence.endsWith(".json")) continue;

    const manifestPath = path.resolve(root, evidence);
    if (!within(runs, manifestPath)) throw new Error(`${doi}: 本地原件清单须位于 skill-runs/`);
    // A checkout used for public deployment may not contain the local delivery files.
    if (!fs.existsSync(manifestPath)) continue;
    if (!within(runs, fs.realpathSync(manifestPath))) {
      throw new Error(`${doi}: 本地原件清单指向项目目录之外`);
    }
    if (!manifests.has(manifestPath)) {
      const data = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      manifests.set(manifestPath, Array.isArray(data) ? data : data.papers);
    }
    const row = manifests.get(manifestPath)?.find(entry =>
      String(entry.doi || "").trim().toLowerCase() === doi && entry.sha256 === sha256);
    const source = row?.source_pdf || row?.file;
    if (!source) throw new Error(`${doi}: 原件清单缺少匹配 DOI 和 SHA-256 的文件`);

    const pdf = fs.realpathSync(path.resolve(root, source));
    if (!within(path.join(root, "papers", "instsci"), pdf) || path.extname(pdf).toLowerCase() !== ".pdf") {
      throw new Error(`${doi}: 本地原件须位于 papers/instsci/`);
    }
    const bytes = fs.readFileSync(pdf);
    if (bytes.subarray(0, 5).toString() !== "%PDF-"
        || createHash("sha256").update(bytes).digest("hex") !== sha256) {
      throw new Error(`${doi}: 本地 PDF 的文件头或 SHA-256 核验失败`);
    }
    bindings[doi] = path.relative(root, pdf).split(path.sep).map(encodeURIComponent).join("/");
  }

  const dir = path.join(runs, "local-ledger");
  fs.mkdirSync(dir, { recursive: true });
  const destination = path.join(dir, "pdf-bindings.js");
  const temporary = `${destination}.${process.pid}.part`;
  try {
    fs.writeFileSync(temporary, `window.PAPERLEDGER_LOCAL_PDFS = ${JSON.stringify(bindings, null, 2)};\n`, "utf8");
    fs.renameSync(temporary, destination);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
  return Object.keys(bindings).length;
}

module.exports = { refreshLocalPdfBindings };
