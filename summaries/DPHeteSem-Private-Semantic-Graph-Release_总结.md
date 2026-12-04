## 基本信息
- **标题**: DPHeteSem: Differentially private semantic graph release for privacy-preserving data sharing in recommender systems
- **作者**: Chenyue Luo, Xianjin Fang, Pengfei Zhang et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-11-19
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105248
- **PDF**: [LOCAL_10.1016_j.cose.2026.105248.pdf](papers/LOCAL_10.1016_j.cose.2026.105248.pdf)
- **代码**: https://github.com/From158/DPHeteSem

## 一句话概括
提出 DPHeteSem，在推荐系统向第三方共享异构语义图之前进行差分隐私合成，降低元路径语义边泄露风险并保留推荐效用。

## 问题与动机
元路径诱导的高阶连接可暴露用户兴趣与关系，直接发布语义视图会形成训练前即可利用的攻击面。已有隐私推荐方法主要保护模型训练，单图发布方法则未充分协调多个共享节点的关联视图。

## 方法
在共享分区上使用 Laplace 机制发布各视图的低维块边计数与节点度，再按这些私有统计采样生成语义图，避免直接扰动高维邻接矩阵。通过消耗独立预算的 DP sketch 改进分区，并结合跨视图度耦合和一致性校准，使多个视图在相同隐私核算下保留更协调的结构。

## 实验与结果
在 Last.fm、Amazon、Yelp、Douban Book、Douban Movie 和 MovieLens-1M 上测试 IHGCL 推荐效用，并以 TmF、LDPGen、PrivGraph 比较结构保真度。ε=1 时，四个攻击评测数据集的单视图语义边推断 AUC 从原始发布的 1.000 降至 0.587–0.684；六数据集共 36 项推荐指标的私有与非私有比值平均为 95.33%，而 HGCL 的跨架构复用显示效用仍依赖视图整合方式。

## 贡献与局限
明确语义边级发布隐私问题，给出多视图组合保证，并将共享分区、私有统计与协调合成构成可复用的数据发布机制。该保证不等同于原始边级或用户级隐私，目前仅处理静态快照，动态重复发布还需累计核算隐私预算。

---
DOI: 10.1016/j.cose.2026.105248
