# Toward Practical Large-Scale Dynamic Heterogeneous Graph Embedding: Cold-Start Resilient Recommendation 总结

## 基本信息
- **标题**: Toward Practical Large-Scale Dynamic Heterogeneous Graph Embedding: Cold-Start Resilient Recommendation
- **作者**: Mabiao Long、Jiaxi Liu、Yufeng Li 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-11
- **日期来源**: Crossref 正式卷期出版年月，在线首发未提供
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3728237 | 📄 [LOCAL_10.1109_tkde.2026.3728237.pdf](papers/LOCAL_10.1109_tkde.2026.3728237.pdf)
## 一句话概括
以 HetSGFormer 静态图学习搭配 CPU 增量更新 ILLE,兼顾大规模动态推荐的冷启动、表示质量和刷新速度。

## 问题与动机
广告推荐图包含多类节点关系且不断变化,全图重训昂贵;稀疏属性与新用户、新广告又使冷启动和数据新鲜度难以兼顾。

## 方法
先采样限制度数并初始化属性与身份表示,HetSGFormer 以类型嵌入和边感知注意力捕获异构全局结构;ILLE 依据局部线性重构目标,只在 CPU 更新新增或变化节点,与周期性 GPU 静态训练协同。

## 实验与结果
私有离线数据含5300万用户、300万广告和1.58亿交互,另验证4个公开数据集。线上 A/B 测试中 Advertiser Value 最多提高6.11%,ILLE 再增3.22%,表示刷新间隔缩短83.2%。

## 贡献与局限
商业保密限制了私有超参数、原始分布及绝对营收披露;增量更新追求低成本刷新而非任意预算下最高离线精度,公开集精度保持在全量重训的90%以上,仍存在精度—效率权衡。

---
DOI: 10.1109/tkde.2026.3728237 | 📄 [LOCAL_10.1109_tkde.2026.3728237.pdf](papers/LOCAL_10.1109_tkde.2026.3728237.pdf)
