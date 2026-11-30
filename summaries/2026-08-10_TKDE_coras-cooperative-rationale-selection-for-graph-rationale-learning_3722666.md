# CoRas: Cooperative Rationale Selection for Graph Rationale Learning in Out-of-Distribution Graphs 总结

## 基本信息
- **标题**: CoRas: Cooperative Rationale Selection for Graph Rationale Learning in Out-of-Distribution Graphs
- **作者**: Fangzhou Yao、Linan Yue、Weibo Gao 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-10
- **日期来源**: IEEE 正式 PDF 首页 Date of publication
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3722666 | 📄 [LOCAL_10.1109_tkde.2026.3722666.pdf](papers/LOCAL_10.1109_tkde.2026.3722666.pdf)
## 一句话概括
CoRas 用双分类器合作筛选可靠子图理由,增强分布外图分类泛化。

## 问题与动机
早期理由提取器常生成偏差子图,直接据此训练会误导分类器并反过来恶化理由质量。

## 方法
同时考虑小预测损失和分类器预测分歧,合作选择训练理由,减轻仅依据自身预测进行筛选的偏差。

## 实验与结果
合成与真实基准上改进图分类和理由可靠性,分布外设置下收益尤其明显。

## 贡献与局限
当前针对图级分类;节点和链接任务、动态图以及理由与专家语义的一致性仍需专门定义与验证。

---
DOI: 10.1109/tkde.2026.3722666 | 📄 [LOCAL_10.1109_tkde.2026.3722666.pdf](papers/LOCAL_10.1109_tkde.2026.3722666.pdf)
