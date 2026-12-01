## 基本信息
- **标题**: A linear‐transformer hybrid for single‐nucleotide polymorphism‐based genotype‐to‐phenotype prediction in grapevine
- **作者**: Yibin Wang, Murukarthick Jayakodi, Silvas Kirubakaran et al.
- **期刊 / 会议**: The Plant Genome 2026
- **发表**: 2026-11-02
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1002/tpg2.70335
- **PDF**: [LOCAL_10.1002_tpg2.70335.pdf](papers/LOCAL_10.1002_tpg2.70335.pdf)

## 一句话概括
提出 LiT-G2P，将线性加性遗传分支与 Transformer 交互分支结合，利用 SNP 联合预测葡萄叶片两类毛被密度性状。

## 问题与动机
葡萄育种周期长，叶部复杂性状的测量又受田间条件和年份影响，稳定的基因型到表型预测可辅助提前选择。实际育种数据通常是高维 SNP 与较小种质群体，既需要保留加性效应，也需要控制非线性建模的样本需求与过拟合。

## 方法
将 SNP 编码为不重叠 patch，由紧凑 Transformer 学习标记区域间依赖，同时以并行线性分支表示加性主效应，使用共享骨干和性状专属输出联合学习两种毛被性状。按 accession 分组并在不同年份维持一致划分，避免同一材料跨训练与测试泄漏；另外结合模型权重与注意力对候选 SNP 排序，开展基因型分层表型分析。

## 实验与结果
使用 320 份葡萄种质及连续三年表型，与 ridge regression、XGBoost 和不含加性分支的 Transformer 比较。叶毛密度单年、跨年 RMSE 分别为 0.475、0.460，误差在 ±0.5 内的比例分别为 78.6%、72.9%；trichome 密度对应 RMSE 为 0.637、0.766，比例为 62.6%、58.2%，但单年 trichome RMSE 略高于纯 Transformer 的 0.630。

## 贡献与局限
工作将加性先验、非线性交互和多性状共享用于小样本 SNP 预测，并提供模型优先标记供后续验证。结果属于同一葡萄群体内部的单年与跨年验证，尚缺独立种质和更大多年数据，候选 SNP 排序也不能作为因果遗传证据。

---
DOI: 10.1002/tpg2.70335
