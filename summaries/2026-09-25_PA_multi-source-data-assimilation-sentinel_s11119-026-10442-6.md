# Multi-source data assimilation of Sentinel-2 reflectance and SMAP soil moisture into APSIM for maize biomass estimation 总结

## 基本信息
- **标题**: Multi-source data assimilation of Sentinel-2 reflectance and SMAP soil moisture into APSIM for maize biomass estimation
- **作者**: Manuela Montella、Christian Bossung、Thanh Huy Nguyen 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号147
- **发表**: 2026-09-25
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC 4.0，仅留本地不公开入库）
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10442-6
- **PDF**: [PA_2026_public_s11119-026-10442-6.pdf](papers/PA_2026_public_s11119-026-10442-6.pdf)

## 一句话概括
研究以粒子滤波将 Sentinel-2 反射率和 SMAP 土壤水分同化进 APSIM，改善玉米生物量估计；联合同化在观测缺失和干旱条件下提供互补约束，但并非始终胜过单源同化。

## 问题与动机
作物生长模型依赖大量输入参数，结构与参数误差会累积，点尺度模拟也难以表示田内空间差异。光学反射率能够约束冠层状态，却受云和观测间断影响；土壤水分可补充作物水分状态，因此需要检验两类观测联合同化是否提高生物量估计的准确性与稳定性。

## 方法
将 APSIM Next Generation 与 PROSAIL-D 辐射传输模型耦合，把生长状态转换为可与 Sentinel-2 比较的反射率；SMAP L波段土壤水分直接进入 APSIM 同化。采用适合非线性、非高斯过程的粒子滤波，分别评估反射率、土壤水分和联合同化，先用合成实验检查流程，再用实测数据检验，并开展像元尺度同化生成田内生物量地图。

## 实验与结果
真实试验位于卢森堡 Everlange 附近两块相邻玉米田，覆盖2022与2023年，生物量分别在4个和7个日期采样，每次随机收集10–12株，并在田间设置土壤水分传感器。2023年联合同化的生物量 RMSE 为1258.83 kg/ha，nRMSE 为16.62%，偏差为−220.52 kg/ha。合成与真实实验均显示，反射率主要约束作物性状，土壤水分在光学缺测和干旱期间有助于稳定模拟轨迹，但联合方案没有在所有情形中超过单源方案。

## 贡献与局限
贡献是以同一粒子滤波框架融合冠层光学与土壤水分信息，并把作物模拟扩展为具有田内差异的空间监测。作者指出卫星传感器误差与 APSIM–PROSAIL 耦合不确定性会使真实实验误差高于理想合成实验；SMAP 自身也存在数据缺口，联合同化的优势依赖年份与观测条件。田间实际品种信息缺失，模拟采用经德国南部校准的 Companero 参数，后续仍需更多观测与更高时空分辨率水分资料支持。

---
DOI: 10.1007/s11119-026-10442-6 | 📄 [PA_2026_public_s11119-026-10442-6.pdf](papers/PA_2026_public_s11119-026-10442-6.pdf)
