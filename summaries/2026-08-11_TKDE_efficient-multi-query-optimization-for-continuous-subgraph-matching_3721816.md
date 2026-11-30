# Efficient Multi-Query Optimization for Continuous Subgraph Matching Over Streaming Graphs 总结

## 基本信息
- **标题**: Efficient Multi-Query Optimization for Continuous Subgraph Matching Over Streaming Graphs
- **作者**: Ziyi Ma、Xinming Ma、Jianye Yang 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-11
- **日期来源**: Date of publication 11 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3721816 | 📄 [LOCAL_10.1109_tkde.2026.3721816.pdf](papers/LOCAL_10.1109_tkde.2026.3721816.pdf)
## 一句话概括
MQ-Match 共享多查询公共结构并消除对称搜索,加速流图上的连续子图匹配。

## 问题与动机
已有高效方法多面向单查询,多查询持续更新会重复计算共同子结构,现有方案性能不足。

## 方法
用候选分类图维护局部匹配并剪枝;共享匹配树合并公共结构,图更新时只处理一次;增强版通过排除集跳过自同构冗余分支。

## 实验与结果
5个真实数据集上,相比既有方法加速2.0至37280.7倍,多数配置内存更少,并扩展到十亿边图。

## 贡献与局限
倍数受基线和查询配置影响很大;有向及非连通图还需要适配索引和匹配过程。

---
DOI: 10.1109/tkde.2026.3721816 | 📄 [LOCAL_10.1109_tkde.2026.3721816.pdf](papers/LOCAL_10.1109_tkde.2026.3721816.pdf)
