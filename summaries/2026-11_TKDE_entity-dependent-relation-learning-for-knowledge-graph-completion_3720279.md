# Entity-Dependent Relation Learning for Knowledge Graph Completion 总结

## 基本信息
- **标题**: Entity-Dependent Relation Learning for Knowledge Graph Completion
- **作者**: Kangye Wang、Pengwen Dai、Chuan Wang 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-11
- **日期来源**: Crossref 正式卷期出版年月，在线首发未提供
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3720279 | 📄 [LOCAL_10.1109_tkde.2026.3720279.pdf](papers/LOCAL_10.1109_tkde.2026.3720279.pdf)
## 一句话概括
REGMP 把关系边改造为节点,学习依赖相邻实体的关系表示,提高知识图谱缺失链接预测能力。

## 问题与动机
现有图消息传递偏重实体表征,关系表示往往独立于邻近实体更新,难以区分相同关系在不同上下文中的细粒度含义;深层聚合又容易过平滑。

## 方法
构造关系—实体异构图,将实体间一跳连接展开为经关系节点的两跳路径;联合局部关系与全局关系学习,以反应—扩散消息传递和注意力缓解过平滑,连接 ConvE 等解码器完成预测。

## 实验与结果
在 WN18RR、FB15k-237、Kinship 及 CODEX 等基准上验证效果;ogbl-biokg 测试 MRR 为0.9341,NELL-995 为0.538。层数分析显示比比较 GAT 更能保持深层性能。

## 贡献与局限
规模和稀疏度增加时相对优势会变化,CODEX-L 的收益不及较小数据集;未见实体或子图的归纳泛化及动态知识图谱仍属未来扩展。

---
DOI: 10.1109/tkde.2026.3720279 | 📄 [LOCAL_10.1109_tkde.2026.3720279.pdf](papers/LOCAL_10.1109_tkde.2026.3720279.pdf)
