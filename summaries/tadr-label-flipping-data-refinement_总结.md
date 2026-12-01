## 基本信息
- **标题**: TADR: Threat-Aligned Data Refinement against label-flipping attacks in AI-powered Intrusion Detection Systems
- **作者**: Kiet T. Le, Tuyen T. Nguyen, Minh T. Nguyen et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-14
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105202
- **PDF**: [LOCAL_10.1016_j.cose.2026.105202.pdf](papers/LOCAL_10.1016_j.cose.2026.105202.pdf)

## 一句话概括
提出 TADR，将噪声隔离与标签恢复分开处理，防御把攻击流量标为良性的非对称标签翻转，并支持多种下游 IDS 模型。

## 问题与动机
表格流量中正常与攻击特征本就重叠，攻击转良性的标签污染不改变特征，却会扭曲多类分类边界。通用邻域投票或置信学习在高噪声下容易误删稀有攻击样本，造成数据匮乏。

## 方法
先用 Denoising Autoencoder 改善潜在表示，以 K-means 压缩良性核心，再用距离平方倒数加权 KNN 筛选代表样本。随后利用早停 DNN 的早期学习特性，在置信阈值与类别容量上限约束下修复标签，并仅回收高置信样本，避免无差别丢弃造成少数类缺失。

## 实验与结果
在 NSL-KDD、CSE-CIC-IDS2018、Edge-IIoTset 上，使用 CatBoost、XGBoost、LightGBM、Random Forest、Bagging 和 DNN，对比 KNN Defense、Cleanlab、UQ-LED。无防御时定向翻转可令 Macro-F1 下降超过 80%；当每类 70% 攻击样本被污染时，三套数据的已接受修复精确率均超过 98%，全部评估设置的范围为 96.71%–100.00%。

## 贡献与局限
论文给出与下游模型解耦的数据净化层，并通过受约束的标签恢复兼顾修复可靠性与训练样本保留。标签修复精确率只衡量已接受修复，不能代表恢复覆盖率或数据已无污染。方法增加离线重训练成本，聚类数和恢复参数的联合敏感性、真实 SOC 流量及自适应攻击仍需进一步评估。

---
DOI: 10.1016/j.cose.2026.105202
