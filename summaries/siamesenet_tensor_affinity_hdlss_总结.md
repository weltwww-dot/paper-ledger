## 基本信息
- **标题**: SiameseNet+: Classification of HDLSS data with tensor affinities
- **作者**: Hongmin Cai, Yu Wang, Fei Qi et al.
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-09-17
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104623
- **PDF**: [OA_10.1016_j.artint.2026.104623.pdf](papers/OA_10.1016_j.artint.2026.104623.pdf)

## 一句话概括
提出 SiameseNet+，把二阶、三阶和四阶样本亲和关系联合融入 Siamese 分类网络，改善高维小样本数据中的距离集中与过拟合问题。

## 问题与动机
在特征维度远大于样本量的 HDLSS 场景中，欧氏距离逐渐集中，单纯的成对相似性难以提供稳定的判别信号。高阶关系能够补充几何结构信息，但全局张量构造又会带来较高存储与计算成本。

## 方法
通过 mode-k tensor product 将样本嵌入与多阶亲和张量相结合，在成对判别之外刻画三个及四个样本之间的结构关联，并与分类目标共同学习表示。采用 mini-batch 训练避免穷举全局高阶张量，在保留多样本监督的同时控制内存开销；论文还给出归一化关联目标与理想类别分配之间的理论联系。

## 实验与结果
在 Colon、Leukemia、ALLAML、SMK、GLI、Prostate 等共 12 个真实 HDLSS 数据集及合成数据上，对比 TabPFN、WPFS、VABDR、SAEI 等 12 种基线，并进行噪声、消融和维度敏感性分析。在合成数据维度达到 10^6 时，SiameseNet+ 的 AUC 为 86.73%，高于 TabPFN 的 71.03% 和 SAEI 的 72.30%，误分类率为 31.30%。

## 贡献与局限
主要贡献是将多阶几何亲和与 Siamese 表示学习统一，并以局部批训练缓解高阶建模的资源负担。实验支持其在受测 HDLSS 场景中的稳定性，但高阶关系的构造和批大小仍影响计算代价，其在更大规模、结构更复杂数据上的适用边界仍值得研究。

---
DOI: 10.1016/j.artint.2026.104623
