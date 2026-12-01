## 基本信息
- **标题**: VEXGen: Automating Vulnerability Exploitability eXchange Generation for software projects
- **作者**: A. Germán Márquez, Ángel Jesús Varela-Vaca, Antonia M. Reina Quintero et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-09-23
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105164
- **PDF**: [OA_10.1016_j.cose.2026.105164.pdf](papers/OA_10.1016_j.cose.2026.105164.pdf)
- **代码**: https://github.com/securechaindev/securechain-vexgen

## 一句话概括
提出 VEXGen，从 SBOM、漏洞数据库和源码可达性分析自动生成 VEX，对无法自动判定的漏洞补充 TIX 情报与可配置优先级。

## 问题与动机
依赖中存在已知漏洞，并不意味着漏洞代码在具体产品中可被触达或利用，逐项编写 VEX 既耗时又易出错。现有工具多偏向漏洞发现、手工文档编辑或特定运行环境，缺少通用的源码级自动分诊能力。

## 方法
关联漏洞修复提交与受影响代码工件，先检查组件导入，再以函数级调用图判断漏洞代码是否可达，对有充分排除依据的条目生成标准化 not_affected 声明。对其余条目保持 under_investigation，并通过 TIX 记录 CVSS、CWE、已知 exploit 和可达代码证据，按用户权重排列调查优先级。

## 实验与结果
在六种编程语言的 100 个开源仓库、4695 条 VEX 声明上，完整模式自动解决 64.3%，仅包级导入基线为 45.4%，增加 18.9 个百分点。cve-bin-tool 的 5119 条声明按其检测用途均保持调查状态；权重敏感性分析中不同配置的 Spearman 相关最低为 0.949，说明排序总体稳定且能随风险偏好变化。

## 贡献与局限
贡献在于打通 SBOM 到 VEX 的自动分诊流程，并用 TIX 保留待调查条目的上下文与排序依据。可达性证据不等于实际可利用性，工具比较反映检测与分诊的不同职责，静态分析覆盖不足及真实分析员时间节省仍需进一步评估。

---
DOI: 10.1016/j.cose.2026.105164
