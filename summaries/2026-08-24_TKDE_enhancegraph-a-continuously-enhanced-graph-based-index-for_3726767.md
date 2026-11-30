# EnhanceGraph: A Continuously Enhanced Graph-Based Index for High-Dimensional Approximate Nearest Neighbor Search 总结

## 基本信息
- **标题**: EnhanceGraph: A Continuously Enhanced Graph-Based Index for High-Dimensional Approximate Nearest Neighbor Search
- **作者**: Xiaoyao Zhong、Jiabao Jin、Peng Cheng 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-24
- **日期来源**: Date of publication 24 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3726767 | 📄 [LOCAL_10.1109_tkde.2026.3726767.pdf](papers/LOCAL_10.1109_tkde.2026.3726767.pdf)
## 一句话概括
EnhanceGraph 重用图索引构建和查询日志,持续补充近似最近邻检索遗漏的路径和邻居。

## 问题与动机
现有图索引通常静态使用,生命周期内产生的搜索与剪边日志没有充分利用,易陷入局部最优。

## 方法
建立辅助共轭图:记录局部最优到全局最优的跳转及构建时剪去的边,在原索引搜索后补充候选。

## 实验与结果
公开与工业数据实验中提升搜索召回,最大观察到的 Recall@1 从41.74%升至93.42%,补充阶段开销有限。

## 贡献与局限
提升幅度是特定配置最大值;依赖可用日志及辅助图存储,需结合业务负载衡量收益。

---
DOI: 10.1109/tkde.2026.3726767 | 📄 [LOCAL_10.1109_tkde.2026.3726767.pdf](papers/LOCAL_10.1109_tkde.2026.3726767.pdf)
