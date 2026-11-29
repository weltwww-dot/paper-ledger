'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process');
const { createHash } = require('node:crypto');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'paper-window-test-'));
try {
  for(const d of ['scripts','shared','data','summaries','skill-runs','papers','papers/instsci'])fs.mkdirSync(path.join(root,d));
  for(const f of ['scripts/sync-papers.js','scripts/local-pdf-bindings.js','shared/paper-parser.js','shared/publication-window.js'])fs.copyFileSync(path.join(__dirname,'..',f),path.join(root,f));
  fs.writeFileSync(path.join(root,'index.html'),'<html><head><title>Ledger</title><script src="data/papers.js" defer></script><script src="shared/ledger-store.js?v=old"></script><script src="shared/theme-stats.js?v=old"></script><script src="app.js?v=old"></script></head><body></body></html>');
  const recent={id:'r-new',title:'Recent paper',doi:'10.1000/recent',published:'2026-07-01'};
  const old={id:'r-old',title:'Old paper',doi:'10.1000/old',published:'2026-06-30'};
  const held={id:'r-held',title:'Unverified date',doi:'10.1000/held',published:'2026-09-01'};
  fs.writeFileSync(path.join(root,'data/papers.js'),'window.PAPERLEDGER_SEED = '+JSON.stringify([old,recent,held])+';');
  fs.mkdirSync(path.join(root,'summaries/date-unverified'));
  fs.writeFileSync(path.join(root,'summaries/date-unverified/held.md'),'## 基本信息\n- **标题**: Unverified date\n- **DOI**: 10.1000/held\n- **发表**: 2026-09-01\n');
  fs.writeFileSync(path.join(root,'data/theme-tags.json'),JSON.stringify({'10.1000/recent':['机器学习方法'],'10.1000/old':['机器学习方法']}));
  fs.writeFileSync(path.join(root,'data/retired-papers.json'),JSON.stringify({retired:[{doi:'10.1000/retired',online_date:'2026-06-29'}]}));
  for(const [slug,title,doi,date]of [['new','Recent paper','recent','2026-07'],['old','Old paper','old','2026-06-30'],['retired','Bad restored date','retired','2026-09-30']]){
    fs.writeFileSync(path.join(root,'summaries',slug+'.md'),`## 基本信息\n- **标题**: ${title}\n- **DOI**: 10.1000/${doi}\n- **发表**: ${date}\n- **内容状态**: 完整\n`);
  }
  const pdf = '%PDF-1.7\nfixture\n%%EOF\n';
  const source = 'papers/instsci/private recent.pdf';
  const sha256 = createHash('sha256').update(pdf).digest('hex');
  fs.writeFileSync(path.join(root, source), pdf);
  const evidence = 'skill-runs/verified.json';
  fs.writeFileSync(path.join(root, evidence), JSON.stringify({ papers: [
    { doi: '10.1000/RECENT', source_pdf: source, sha256 },
    { doi: '10.1000/old', source_pdf: 'papers/instsci/expired.pdf', sha256 },
  ] }));
  fs.writeFileSync(path.join(root, 'skill-runs/pdf_attempts.json'), JSON.stringify({
    '10.1000/recent': { evidence, source_pdf_sha256: sha256 },
    '10.1000/old': { evidence, source_pdf_sha256: sha256 },
  }));
  // Missing window filtering or tombstone checks makes expired/restored entries reappear.
  cp.execFileSync(process.execPath,[path.join(root,'scripts/sync-papers.js'),'--as-of','2026-10-01']);
  const read=()=>{const s=fs.readFileSync(path.join(root,'data/papers.js'),'utf8');return JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1));};
  assert.deepEqual(read().map(p=>p.doi),['10.1000/recent']);
  assert.equal(read()[0].id,'r-new');
  assert.equal(read()[0].published,'2026-07');
  assert.equal(read()[0].pdf, '');
  const local = path.join(root, 'skill-runs/local-ledger/pdf-bindings.js');
  const bindings = fs.readFileSync(local, 'utf8');
  assert.match(bindings, /"10\.1000\/recent": "papers\/instsci\/private%20recent\.pdf"/);
  assert.doesNotMatch(bindings, /expired\.pdf/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /instsci/);
  assert.doesNotMatch(fs.readFileSync(path.join(root,'index.html'),'utf8'),/\?v=old/);
  cp.execFileSync(process.execPath,[path.join(root,'scripts/sync-papers.js'),'--as-of','2026-10-01']);
  assert.deepEqual(read().map(p=>p.doi),['10.1000/recent']);
  const publicBefore = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  fs.appendFileSync(path.join(root, source), 'changed');
  const failed = cp.spawnSync(process.execPath, [path.join(root, 'scripts/sync-papers.js'), '--as-of', '2026-10-01'], { encoding: 'utf8' });
  assert.notEqual(failed.status, 0);
  assert.match(failed.stderr, /SHA-256/);
  assert.equal(fs.readFileSync(local, 'utf8'), bindings);
  assert.equal(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), publicBefore);
  console.log('PASS: sync binds only current, verified local PDFs and keeps their paths out of the public ledger.');
} finally {fs.rmSync(root,{recursive:true,force:true});}
