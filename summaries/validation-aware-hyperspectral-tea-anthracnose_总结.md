## 基本信息
- **标题**: Reduced-band hyperspectral modelling for presymptomatic detection of tea anthracnose with cultivar and seasonal transfer validation
- **作者**: Zhichao Chai, Xiaona Qian, Yongchen Yu et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-06
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112779
- **PDF**: [LOCAL_10.1016_j.compag.2026.112779.pdf](papers/LOCAL_10.1016_j.compag.2026.112779.pdf)
- **代码**: https://doi.org/10.17605/OSF.IO/7VMWP

## 一句话概括
构建面向茶树炭疽病显症前高光谱检测的严谨验证框架，揭示少波段近红外特征的跨品种与跨季节判别潜力及固定阈值部署漂移风险。

## 问题与动机
高光谱成像常被用于茶树炭疽病（Colletotrichum camelliae）显症前早期检测，但现有研究多在单一品种、单批次样本上进行随机划分，容易高估时序复杂模型与窄波段选择的真实泛化能力，且鲜有研究检验跨品种、跨季节及零小时未侵染基线下的误报漂移问题。

## 方法
作者采集覆盖 12 个茶树品种的 400–1000 nm（557 波段）高光谱数据，包括内部 0–66 h 叶盘时间序列（600 个叶盘、5,400 条记录）、2025 年 4 月与 7 月两季外部完整叶片 30 h 队列（各 288 样本）、0 h 基线压力测试集（576 样本）及 120 h 病斑终点数据。在嵌套分组交叉验证与留一品种验证（LOCO）下系统比较 SVM-RBF、PLS-DA、Elastic Net、RF 与 PCA(30)+GRU 模型，对比 VIP 与 CARS 波段选择的 Jaccard 稳定性，评估全光谱、前 30 波段、仅近红外及 840–900 nm 缩减波段性能，并检验基线锚定分数归一化（BASN/ZBTA）的校准效果。

## 实验与结果
在混合分组验证中，6–18 h 斜率特征 SVM-RBF 取得 AUC=0.9461，高于 18 h 单时点 PLS-DA（0.9043，ΔAUC=+0.0418）；但在严格 LOCO 跨品种验证下，最优 18–30 h Elastic Net（AUC=0.941）仅微弱领先 24 h 单时点 PLS-DA（0.939，ΔAUC=+0.0019），而 PCA+GRU 反而落后（混合 -0.049、LOCO -0.057）。30 h 波段稳定性分析显示 VIP 的 Jaccard 指数（混合 0.817、LOCO 0.835）远高于 CARS（0.151、0.186）；仅近红外波段在性能上与全光谱相当（混合 AUC 0.921 vs 0.923；LOCO 0.932 vs 0.931），跨季外部队列 AUC 达 0.984–1.000，但冻结源域阈值在 0 h 基线测试中总误报率高达 0.4583（4 月 0.861 vs 7 月 0.056）。

## 贡献与局限
该研究通过公开 OSF 数据与验证脚本，证明了低维近红外特征配合正则化线性模型在跨品种显症前茶病识别中的高稳定性，同时揭示了高 AUC 与固定阈值跨季误报漂移之间的鸿沟。局限在于数据来自实验室人工针刺接种单菌株的受控成像，外部队列仅覆盖单一年度两季的 30 h 节点，BASN/ZBTA 未能普适改善阈值校准，且对 120 h 严重度预测能力较弱。

---
DOI: 10.1016/j.compag.2026.112779
