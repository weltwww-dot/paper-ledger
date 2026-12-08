## 基本信息
- **标题**: Temporal GWAS and QTL mapping of UAV-derived digital canopy height reveals stage-specific genetic effects in bread wheat
- **作者**: Fabio Fania, Patrizio Spadanuda, Damiano Puglisi et al.
- **期刊 / 会议**: Plant Phenomics 2026
- **发表**: 2026-09-03
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.plaphe.2026.100279
- **PDF**: [OA_10.1016_j.plaphe.2026.100279.pdf](papers/OA_10.1016_j.plaphe.2026.100279.pdf)
- **代码**: https://github.com/devitagroup/Temporal-association-studies-on-digital-canopy-height

## 一句话概括
结合多季无人机 RGB 冠层高度时序样条建模与 GWAS/QTL 联合定位，系统解析普通小麦全生育期株高动态生长速率的阶段特异性遗传架构。

## 问题与动机
传统小麦株高遗传研究多依赖成熟期一次性人工测量，难以捕捉从拔节、抽穗到成熟过程中不同发育阶段的动态生长速率与暂时性遗传效应，导致许多早期发育调控位点在终点表型分析中被掩盖。

## 方法
作者在意大利南部连续 3 个生长季（2021–2024）利用无人机 RGB 影像（30 m 航高、Pix4D SfM 点云）对 174 份普通小麦优异品种（9,805 个 SNP）和 162 个重组自交系（RIL，3,746 个 SNP）开展高频动态监测。提取 7 个数字冠层高度分位数（DCH40–DCH99）后，采用 SpATS 二维 P-样条去除田间空间异质性，再结合 StatGenHTP 沿积温（GDD）拟合 12 节点时序 P-样条以获取每日株高与一阶差分生长速率；随后分别运用 BLINK 与 gCIM 开展全时序 GWAS 与 QTL 定位，筛选持续时间 ≥50 GDD 的稳健位点，并通过 QTG-Miner 与 expVIP 在 ±2 Mb 窗口内优先排序候选基因。

## 实验与结果
无人机数字冠层高度与地面实测高度高度一致（优异群体 R²=0.89–0.95、RIL 群体 R²=0.94–0.98，RMSE=0.07–0.20 m；46 个品系独立尺测验证 R²=0.926–0.957），其中 DCH70–DCH90 遗传力（H²≈0.70–0.95）显著高于易受噪点影响的 DCH99（<0.60）。全时序遗传分析共检出 427 个非冗余关联信号（335 个 MTA 与 92 个 QTL，其中 36 个与地面实测一致），且生长速率关联信号普遍比整株高度信号提前 100–200 GDD 显现。发现在 400–800 GDD 存在明显分蘖表观平台期，将早期 Vrn/Ppd 发育相关位点与后期 Rht-B1/Rht-D1 株高调控位点在 2A、4B、4D、5A、5B 等 5 个核心区段清晰分离，并筛选出 24 个共享高频候选基因（含 DELLA、TB1-like 与 WRKY 等）。

## 贡献与局限
该研究开源了无人机时序株高样条拟合与动态遗传关联分析流程，揭示了小麦生长速率相较终点株高更早暴露关键调控基因的发育时序规律，为动态株型分子育种提供了高通量表型-基因型整合范式。局限在于群体规模中等且芯片 SNP 密度偏低（D 亚基因组尤为稀疏，仅 6D 检出 1 个 QTL），2023–24 干旱季导致 RIL 株高方差压缩（H² 降至 0.17），且 ±2 Mb 候选基因仍需基因编辑或 TILLING 功能验证。

---
DOI: 10.1016/j.plaphe.2026.100279
