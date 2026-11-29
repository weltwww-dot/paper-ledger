# PDF 获取规则

适用于 [期刊目录](data/journals.json) 中的 43 本期刊。PDF 获取 agent 从本轮 DOI 派单接手，完成身份、完整性和版本核验后交整理 agent。开批前先查对应平台并执行 [无下载预检](#无下载预检)。

## 获取顺序

1. **按 DOI 去重和查版本。** 对照活动台账、原件清单和当前派单。已有核验正式版的交已有原件位置。早期文件留作版本证据，按下方触发条件复查。JMLR 等无 DOI 条目按官网文章 ID、题名和作者去重。
2. **先走公开 PDF。** 由 DOI 或官网文章 ID 进入正式文章页，优先跟随文章页 `Download PDF`、`View PDF` 等官方正文控件的实际目标。`citation_pdf_url` 可用作候选线索。对元数据标记 `publishedVersion` 的开放仓库副本，下载后照样核版本。许可、版本和 PDF 链接是各自独立的字段。Crossref 的全文链接仅用于许可和访问条件允许的场景。 [Unpaywall 版本字段](https://data.unpaywall.org/data-format) · [Crossref 全文链接说明](https://www.crossref.org/documentation/retrieve-metadata/text-and-data-mining/)
3. **有授权时走机构会话。** 同一出版社复用一个可见 InstSci 浏览器会话。保留全球云智能分流，校园 IP 授权使用真实本机校园出口，先运行项目直连检测。站点要求登录、人机验证或 2FA 时，由用户在官方页面操作，先挂起受影响的机构路线，并继续处理可用条目。无校园直连条件时使用学校提供的正式 SSO、馆藏链接解析或馆际互借。
4. **按站点限速、分批续跑。** 公开和机构两条队列可同时推进。每个机构站点先单篇验证，成功后再小批执行，同一 profile 由一个实例占用。遇到单库额度或限流时执行下节轮转。每条记录保留最后状态、时间、实测证据和再次进入队列的条件。

## 单库达到下载上限

先记录实际信号，再按证据显示的范围挂起。官方提示、网络状态和本轮预算分别登记。

| 信号 | 状态 | 恢复依据 |
|---|---|---|
| 官网、官方接口或额度面板明确显示下载配额耗尽或剩余额度为 0 | `quota_reached` | 官方重置时间或额度恢复证据 |
| HTTP `429` | `rate_limited` | 遵循 `Retry-After`；未提供时按官方限流说明或下轮单篇复核 |
| Agent 达到本轮预先配置的时间或下载量上限 | `run_budget_reached` | 记录本轮实际计数和上限，下一轮按剩余 DOI 续跑 |

HTTP 429 表示请求频率触发限制。额度是否耗尽以及限制覆盖的范围，以官方返回的具体信息为准。 [HTTP 429 标准](https://www.rfc-editor.org/rfc/rfc6585#section-4)

1. **DOI 级。** 正式取件时单篇未取得原件，记录该 DOI 的实际响应和后续复核条件，同库其他可执行条目继续处理。入口预检中的目标 404 只留观察。
2. **访问路线级。** 机构会话过期、登录或人机验证时，挂起受影响的机构路线。同库已有可用官方公开入口的条目可以继续。429 未说明作用范围时，先挂起触发限制的路线，按返回的等待时间或官方说明恢复。
3. **文献库级。** 有证据表明额度或限流覆盖整库时，挂起该库及共享同一额度的入口，按派单优先级自动切到下一个可用库。机构共享总额度按官方提示覆盖的范围挂起。
4. **保存与续跑。** 每次挂起时写回已核验文件，保留当前和未执行 DOI。交接至少记 DOI、平台、路线、信号、影响范围、时间和恢复条件。达到条件后从一篇待办验证并续跑。待办清空、本轮总预算用完或所有队列均无可执行条目时结束本轮。

## 期刊平台与下载入口

URL 路径中的标识从实际文章页读取。对于需要官方会话的 PDF，在可见浏览器里使用该页的下载控件。

| 平台 | 项目期刊 | 正文 PDF 入口与常见分支 |
|---|---|---|
| **ScienceDirect / Elsevier / KeAi** | `Computers & Security`、`Artificial Intelligence`、`Neural Networks`、`Computers and Electronics in Agriculture`、`Artificial Intelligence in Agriculture`、`Plant Phenomics`、`Biosystems Engineering`、`Field Crops Research`、`European Journal of Agronomy`、`Agricultural Systems`、`Agricultural Water Management`、`Agricultural and Forest Meteorology`、`Remote Sensing of Environment`、`ISPRS Journal of Photogrammetry and Remote Sensing` | DOI → `sciencedirect.com/science/article/pii/<PII>` → `View PDF` 或 `Download PDF`。OA 用页面给出的 PDF 链接，机构稿用授权会话里的按钮。链接带临时参数时从当前文章页重新打开。首页 `Journal Pre-proof`、占位日期或出版社明确标明未排版时进入版本队列。Plant Phenomics 历史稿跟随 DOI 到实际平台，旧稿可落在 Science Partner Journals。 [KeAi 期刊入口](https://www.keaipublishing.com/en/journals/artificial-intelligence-in-agriculture/) · [Plant Phenomics 当前文章例](https://www.sciencedirect.com/science/article/pii/S2643651526000312) · [历史平台](https://spj.science.org/page/plantphenomics/about/) |
| **IEEE Xplore** | `IEEE Transactions on Information Forensics and Security`、`IEEE Transactions on Dependable and Secure Computing`、`IEEE Security & Privacy`、`IEEE Transactions on Pattern Analysis and Machine Intelligence`、`IEEE Transactions on Neural Networks and Learning Systems`、`IEEE Transactions on Knowledge and Data Engineering`、`IEEE Transactions on Artificial Intelligence`、`IEEE Transactions on Geoscience and Remote Sensing`、`IEEE Transactions on Automation Science and Engineering` | DOI → `ieeexplore.ieee.org/document/<arnumber>` → `PDF` → 查看器的下载按钮。`arnumber` 从文章页取。短文件、刊头、封面、预发布占位或 DOI 不符，归为待核原件。遇读取中断先核会话和完整性。 [IEEE Xplore 文档入口](https://ieeexplore.ieee.org/Xplorehelp/ieee-xplore-training/working-with-documents) |
| **Springer Nature Link / BMC** | `International Journal of Information Security`、`Machine Learning`、`Precision Agriculture`、`Theoretical and Applied Genetics`、`Plant Methods` | DOI → Springer Nature Link 或 BMC 实际文章页 → `Download PDF`。直接跟随按钮给出的地址。Plant Methods 实测按钮可以指向 `_reference.pdf`，保留官网原路径，实收后核版本。 [Springer Nature PDF 下载说明](https://support.springernature.com/en/support/solutions/articles/6000210937-download-print-and-troubleshoot-springer-nature-pdf-files) · [Plant Methods](https://link.springer.com/journal/13007) |
| **Nature.com** | `Nature Machine Intelligence`、`Scientific Data`、`Nature Plants`、`Nature Food`、`Nature Sustainability` | DOI → `nature.com/articles/<article-id>` → `Download PDF`。跟随按钮实际地址，Scientific Data 实测存在普通 `.pdf` 和 `_reference.pdf` 两种目标。返回 HTML 时检查最终页是文章、登录、订阅还是挑战。正文首页标为 `Article in Press` 的文件登记 `waiting_vor`，待官网显示正式版信号后复取。 [Scientific Data 正式文章例](https://www.nature.com/articles/s41597-026-08375-w) · [Springer Nature 对 Article in Press 的定义](https://support.springernature.com/en/support/solutions/articles/6000281821-what-is-an-article-in-press-) |
| **Wiley Online Library** | `Journal of Field Robotics`、`Pest Management Science`、`The Plant Genome` | DOI → `onlinelibrary.wiley.com` 文章页 → `PDF` 或 `Download PDF`。优先读取页面给出的 PDF 链接，网页可能使用 `/doi/pdf/`、`/doi/pdfdirect/` 或 `epdf` 查看器。403 或挑战时核页面和机构会话，单篇确认后再跑批。`Early View` 条目按 PDF 的实际版本判断。 [Wiley 访问选项](https://onlinelibrary.wiley.com/researchers/read/access-options) · [Wiley PDF 入口示例](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/rob.21963) |
| **Oxford Academic** | `Horticulture Research`、`Journal of Cybersecurity` | DOI → `academic.oup.com` → `PDF`。官网给出的 `article-pdf` 或 `advance-article-pdf` 路径可能含独立的 PDF 文件 ID，完整复制页面链接。`Horticulture Research` 为 OA，若公开直链本机 403，核官方可见浏览器状态和同 DOI 的正式开放副本。 [期刊开放政策](https://academic.oup.com/hr/pages/general-instructions) · [官方 PDF 示例](https://academic.oup.com/hr/article-pdf/doi/10.1093/hr/uhab085/43837043/uhab085.pdf) |
| **ACM Digital Library** | `ACM Transactions on Privacy and Security` | DOI → `dl.acm.org/doi/...` → 文章页 `PDF` 或 `Download PDF`。优先核对完整文章类型和 DOI，文章页可能同时列补充材料与媒体。 [ACM 开放获取入口](https://www.acm.org/publications/openaccess) |
| **Sage Journals / 历史 IOS Press** | `Journal of Computer Security` | DOI 先解析到当期实际平台。`10.1177/...` 走 Sage 文章页的 `PDF` 或阅读器下载，旧 DOI 跟随实际出版归档。DNS/TCP 超时记 `network_error`，经合法 OA 或机构线路复核后再判定下载状态。 [Sage Journals 用户指南](https://journals.sagepub.com/user-guide) |
| **American Phytopathological Society（APS）** | `Plant Disease` | DOI → `apsjournals.apsnet.org` → 文章页 `PDF`。通过页面区分 Just Published、正式正文和补充材料，有访问要求时按馆藏或官方入口处理。 [Plant Disease 新发表入口](https://apsjournals.apsnet.org/toc/pdis/0/0) · [APS 开放政策](https://apsjournals.apsnet.org/page/open_access) |
| **Copernicus Publications / ESSD** | `Earth System Science Data` | DOI → `essd.copernicus.org/articles/<卷>/<起页>/<年>/` → `Download PDF`。近似的 `-discussion` 文章页和 discussion DOI 单列版本，正式版从期刊文章页取得。 [ESSD 正式 PDF 示例](https://essd.copernicus.org/articles/18/1061/2026/essd-18-1061-2026.pdf) |
| **JMLR 官网** | `Journal of Machine Learning Research` | 官网卷目录 → `abs` 或文章页 → `pdf`，实际 URL 常为 `/papers/volume<卷>/<文章ID>/<文章ID>.pdf`。无 DOI 时记录官方 ID 和文章页，按题名与作者逐项比对。 [JMLR 目录](https://www.jmlr.org/papers) · [正式 PDF 示例](https://www.jmlr.org/papers/volume27/25-0105/25-0105.pdf) |

## 无下载预检

1. 每条官方路线用一篇正式开放对照和一篇待办检查文章页。实际点击文章页官方正文 PDF 控件，记录页面、控件与目标。优先用 `Download PDF` 或 `PDF Version` 等官方正文控件。引文和附录链接不计入。无下载测试可在默认跳转前捕捉真实点击，也可在导航或文件请求发出后拦截。点击后目标返回 `404` 时只留观察，入口仍按点击证据判定。
2. `202`、只有页面外壳、`403` 或验证页挡在文章前时，入口记为待确认，由有授权会话的 agent 单篇复核可见页面。触发 `429` 时保存 `Retry-After`，停止本次对应探测，恢复按上节规则处理。
3. 正式获取阶段再检查公开直链文件头、实际版本、DOI、完整性和许可。`smart_pdf.py` 的 `direct` 需要读到 `%PDF-`，`article-pdf` 表示从文章页发现的候选入口。真实下载的文件校验仍按下方交付规则执行。

11 月 29 日的匿名 HTTP、Edge 文章页检查和实际点击记录保存在本地 `skill-runs/pdf_route_check_2026-11-29/REPORT.md`。

## Windows 执行入口

**已从官网获得稳定公开 PDF URL**时，可直接用项目下载器，输出到本轮本地原件目录。`$doi` 和 `$pdfUrl` 来自已核文章页，`$outputPdf` 使用批次内唯一的文件名。随后按下方标准检查正文和版本。

```powershell
python scripts/smart_pdf.py --doi $doi --url $pdfUrl --out $outputPdf
```

**使用机构路线或检查可见官方页**时，先确认运行环境、该站支持情况和网络出口。`$singleDoiList` 为本地单篇 DOI 文件，`$runDir` 为本批本地目录。持有会话的 agent 独占该浏览器 profile。

```powershell
$instsciCommand = Get-Command instsci -ErrorAction SilentlyContinue
$instsciCli = if ($instsciCommand) { $instsciCommand.Source } else {
    Join-Path $env:USERPROFILE 'Documents/Codex/tools/instsci-venv/Scripts/instsci.exe'
}
Test-Path -LiteralPath $instsciCli
& $instsciCli publisher-doctor --matrix
python scripts/route_check.py --require-direct
& $instsciCli papers $singleDoiList --publisher auto --mode diagnose --watch-browser focus --output $runDir
```

直连检查失败时先厘清代理和校园出口，按 [项目分流说明](proxy-rules/README.md) 或学校官方 SSO 路线处理。`route_check.py` 的结果只说明路由观察，出版商权限以正文访问实测为准。出现 `TargetClosedError` 时先确认是否仍有运行中的批次，结束的旧实例退出后再启动，并用剩余 DOI 小批续跑。

## 官方会话取件与续传

- IEEE Xplore 从官方文章页的 PDF 控件进入可见浏览器中的正文。一次批次中公开 HTTP 客户端返回 502，而可见浏览器成功取回原件。502 的根因和订阅状态需用其他证据判断。取回后核首页刊版和接受稿声明。
- Springer 的正式开放 PDF 可在独立公开会话跟随文章页按钮。若机构会话出现 303 登录循环，先检查该篇官网是否标注开放获取。有公开入口时从公开文章页进入。受限原件继续通过授权会话使用官网控件。
- 大文件传输中断时保留临时文件。确认服务器支持分段请求且文件标识一致后再续传，核对 206 的起始偏移。资源变更或服务器不支持续传时重新取件。合并后复核大小、PDF 文件头与尾、页数、身份、版本和 SHA-256。

## 故障分流

| 现场信号 | 状态与处理 |
|---|---|
| `200 text/html`、下载落回原文章页、`citation_pdf_url` 存在但返回 HTML | `version_unconfirmed` 或 `access_unconfirmed`。记录最终页类型，核对官网版本标签。已确认公开且官网已列正式版时，改用官方可见页面的 PDF 控件或核验同 DOI 正式开放副本。 |
| PDF 首页 `Article in Press`、`Journal Pre-proof`、接受稿标识 | `waiting_vor`。保留早期原件和首页证据。到复核轮看官网正式版标识、卷期或 PDF 更新再取，卷期变化仅作复核线索。 |
| `403`、挑战页、`challenge_or_viewer_timeout` | 读取可见页面区分验证、登录和权限。记录 `human_verification_required` 或 `access_unconfirmed`。按证据范围挂起，用户完成官方验证后从单篇恢复受影响的路线。 |
| `sso_required`、机构会话过期、确认为订阅提示 | `sso_required` 或 `entitlement_unconfirmed`。通过学校官方登录或馆藏入口续会话。也可核同 DOI 的正式开放副本。 |
| 已点到官方控件，PDF 目标返回 `404` | 无下载预检保留点击通过和响应记录。正式取件若仍未取得文件，留在待取队列。 |
| 官方文章页未找到正文 PDF 控件 | 入口待确认。核对 DOI 落地页、访问状态和可见文章页，发现官网入口后再试。 |
| 官方配额耗尽或 `429` | 按 [判据](#单库达到下载上限) 分别登记配额、限流和影响范围。确认限制覆盖整库时自动切换文献库。 |
| TCP/DNS/TLS 超时、5xx、下载流中断 | `network_error`。保留未完成状态，单篇复核连接后再续跑。 |
| 文件能打开却题名、作者、DOI 不符，或只有摘要、附录、封面 | `identity_mismatch` 或 `unverified`。保存独立失败记录，使用文章页的正文控件单篇复核。 |

## 阅读器已显示正文但未捕获

可见官方阅读器已显示正文，InstSci 返回 `pdf_not_captured` 时，登记 `viewer_rendered_not_captured`，并保留该 DOI 的浏览器观察。使用同一授权阅读器的下载按钮，或浏览器内置 PDF 查看器的保存功能。保存后重新核身份、完整性、版本和许可；无法保存时保留未完成状态，并切换到下一可执行 DOI 或路线。机构认证资料留在原浏览器会话，仅在交付中记录原件和实测证据。

Wiley 的排版 Early View 可作为正式版。先核官网版本状态与实际正文排版，首发按正式在线日期记录。带接受稿或未编辑标记的原件进入版本复取。 [Wiley 生产与校样说明](https://authors-sit.aws.wiley.com/help/production-and-proofing.html)

## 本地全文绑定

- 所有方向中已收录、经核验且完成全文总结的论文，都在本地台账提供 PDF 按钮。具备公开托管条件的 PDF 沿用公开链接。
- 需要保留在本地的原件放在 Git 忽略的 `papers/instsci/`。在本地批次 JSON 记录 `doi`、`source_pdf`（或 `file`）和 `sha256`。清单可为数组，或把数组放在 `papers` 字段中。相应 `skill-runs/pdf_attempts.json` 条目用 `evidence` 指向该 JSON，并用 `source_pdf_sha256` 记录同一哈希。
- 整理后执行 `node scripts/sync-papers.js`，确认本轮原件已生成对应按钮。用浏览器直接打开项目根目录 `index.html` 查看。同步生成的本地路径保存在 Git 忽略的 `skill-runs/local-ledger/pdf-bindings.js`，由文件协议打开的台账读取。

## 交付与计时

- PDF 检查 `%PDF-`、`%%EOF`、解析页数和首页身份，核题名、作者、DOI 或官方 ID、正文完整性、版本、在线首发、许可、SHA-256 和原件路径。公开直链的响应头与文件头只用于探测。机构稿记录可见浏览器的访问证据。
- 文件名、最终站点和页面类型即可描述访问证据。机构账户、Cookie、认证凭据、临时下载参数和机构原件保留在授权环境。公开发布许可由整理 agent 独立核查。
- 60 分钟试跑先用每条路线一篇已有正式 PDF 的对照。符合范围且已正式发表的清单进入计时。按出版社记总用时、等待、重试、核验通过的正式版与早期文件数量。提高 20% 的目标用同出版社、难度相近的批次验证。

## 2026-11-29 验证记录

- Scientific Data 正式对照 `10.1038/s41597-026-08375-w` 的官方 PDF 链接通过文件头探测，项目下载器随后下载并核验完整 15 页、首页 DOI 及题名。同日待办 `10.1038/s41597-026-08890-w` 的常规 PDF URL 返回 200 HTML，逐篇核官网版本和访问状态。
- 当轮 19 篇 Scientific Data 任务没有核验通过的正式版，现存直链明细有 15 份 HTML 响应。浏览器取得的 3 份原件首页已核为 `Article in Press`（文章 ID `08819-3`、`08834-4`、`08884-8`），其余 16 篇仍待逐篇核版本或访问状态。
- 项目下载器也完整取得 JMLR 50 页和 Copernicus ESSD 28 页的官方 PDF，均通过文件头、文件尾、页数和首页检查。Oxford Academic 的公开 PDF 对照在本机返回 403，记录为本机访问阻断。
