# UAV-based multispectral imaging and machine learning for characterizing herbicide injury and desiccant responses in field crops 总结

## 基本信息
- **标题**: UAV-based multispectral imaging and machine learning for characterizing herbicide injury and desiccant responses in field crops
- **作者**: Manoj Natarajan、Keshav D. Singh、Charles M. Geddes 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号168
- **发表**: 2026-10-27
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10463-1 | 📄 [PA_2026_uav-multispectral-imaging-machine-learning_s11119-026-10463-1.pdf](papers/PA_2026_uav-multispectral-imaging-machine-learning_s11119-026-10463-1.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
本文在加拿大草原三地连续三年田间试验中，结合无人机多光谱植被指数、6 种机器学习回归模型与 AUDPC 时序分析，验证了非破坏性量化燕麦和芥菜除草剂药害及扁豆收获前干燥剂脱水进程的可行性，并揭示了跨地点/跨年份外推时精度显著衰减的泛化瓶颈。

## 问题与动机
在除草剂药效筛选与豆类作物收获前干燥剂评价中，传统田间目测评分（0%–100%）高度依赖评估员主观经验，且在多地点大规模试验中人工耗时巨大、难以保持跨团队一致性。无人机多光谱遥感虽能高频客观监测冠层胁迫，但在跨年份、跨气候区和不同传感器条件下，哪些植被指数与机器学习模型最能稳定反映除草剂药害与干燥剂脱水动态，以及模型能否直接迁移至未见站点与年份，尚缺乏多年多点系统评估。

## 方法
研究于 2022–2024 年在加拿大阿尔伯塔省莱斯布里奇、拉科姆及萨斯喀彻温省萨斯卡通 3 个地点开展随机区组试验（4 次重复，小区 2.5×6 m），采用栽培燕麦（AC Morgan，6 种除草剂+对照）与东方芥菜（AC Cutlass，8 种除草剂+对照）作为野燕麦和野生芥菜的替代模型，同时对扁豆（CDC Maxim/Proclaim）测试 7 种干燥剂处理+对照，累计获取 4,132 条观测记录（燕麦 1,344 条、芥菜 1,764 条、扁豆 1,024 条）。使用大疆 M300 搭载 MicaSense RedEdge-P/MX 及 Altum-PT 在 30 m 航高采集施药后 0–21 天（DAT）多光谱影像，经 OSAVI 土壤背景掩膜提取 NDVI、NDGI、VARI 和 MCARI 四种植被指数，结合地点、年份、处理和 DAT 输入 6 种回归模型（PLSR、SVR、梯度提升 GB、随机森林 RF、XGBoost、人工神经网络 ANN）。模型经 GridSearchCV 调参后，分别执行 100 次 80/20 随机划分与严格的留一地点（LOSO）、留一年份（LOYO）跨环境交叉验证，并结合线性混合模型、三次 B 样条、Bland-Altman 分析及干燥进展曲线下面积（AUDPC）评估处理差异。

## 实验与结果
跨作物相关性分析表明，NDVI 和 NDGI 与目测药害/脱水率相关性最强（汇总燕麦 NDVI 0.76、NDGI 0.67；芥菜 NDVI 0.67、NDGI 0.59；扁豆 NDGI 0.63、NDVI/VARI 0.62），MCARI 最弱。机器学习建模结果显示，树集成模型（GB、XGB、RF）在所有作物和站点上均一致优于 ANN、SVR 与 PLSR。单站点 80/20 验证下，燕麦 R² 达 66%–90%（GB 在萨斯卡通 90.49%、莱斯布里奇 87.63%、拉科姆 67.69%；三地合并 GB 为 70.77%，RMSE 19.75%）；芥菜 R² 为 60%–75%（XGB 在拉科姆 75.12%、莱斯布里奇 71.84%、萨斯卡通 60.96%；合并 XGB 69.01%，RMSE 19.71%）；扁豆 R² 为 43%–96%（XGB 在莱斯布里奇 95.76%、拉科姆 76.60%、萨斯卡通 43.85%；合并 XGB 83.01%，RMSE 15.84%）。然而跨环境泛化能力明显下滑：燕麦 LOSO R² 降至 21.33%–44.73%、LOYO 为 27.42%–57.32%；芥菜 LOSO 降至 14.58%–48.49%、LOYO 为 26.12%–48.32%（扁豆因站点-年份数据不均衡未做正式跨环境归因）。在扁豆 AUDPC 评估中，目测与无人机 NDGI 结果高度一致，32% 和 20% 壬酸铵在全部 3 个站点均稳定实现最强脱水效果（p<0.001），而敌草快效果呈现站点依赖性。

## 贡献与局限
本文通过跨三地三年的大样本田间试验，证明了无人机多光谱结合梯度提升类树模型与 AUDPC 能够可靠替代或辅助除草剂药害和干燥剂效果评估，同时以严格的 LOSO/LOYO 验证量化了跨环境模型迁移的真实误差边界。研究局限在于：跨站点使用的 3 款多光谱传感器空间分辨率不同（GSD 1.29–3.92 cm/px）且 RTK 与光照传感器（DLS-2）标定不一致，导致跨年跨地迁移性能下降；宽波段多光谱相比高光谱对早期微弱药害敏感度受限；使用栽培燕麦与芥菜模拟野生杂草可能与自然杂草群落存在响应差异；此外扁豆试验存在品种不统一（CDC Proclaim 与 Maxim）、拉科姆 2023 年局地病害干扰以及站点-年份样本不平衡（莱斯布里奇仅 2023 年）等问题。

---
DOI: 10.1007/s11119-026-10463-1 | 📄 [PA_2026_uav-multispectral-imaging-machine-learning_s11119-026-10463-1.pdf](papers/PA_2026_uav-multispectral-imaging-machine-learning_s11119-026-10463-1.pdf)
