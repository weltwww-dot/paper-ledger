# Enhancing pesticide-likeness prediction via multimodal deep learning ensemble framework 总结

## 基本信息
- **标题**: Enhancing pesticide-likeness prediction via multimodal deep learning ensemble framework
- **作者**: Changwei Du、Chenyang Ling、Yutong Qian 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254，文章号112538
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112538 | 📄 [LOCAL_10.1016_j.compag.2026.112538.pdf](papers/LOCAL_10.1016_j.compag.2026.112538.pdf)
- **代码**: https://github.com/density04/Pesticide-likeness

## 一句话概括
RGG 将无监督序列概率与监督图模型进行加权集成，结合多样性导向的负样本构建提高农药相似性预测，独立杀菌活性先导物评估 AUC 为 0.81，可用于候选分子排序。

## 问题与动机
已登记农药分子数量有限，而真正证明某个分子没有农药活性成本很高；随机抽取负样本还会使模型学习到偏差化学空间。研究希望联合序列和分子图表示，减少单一监督模型输出过度极化及负样本选择偏差，为农用化学品虚拟筛选提供连续、可解释的优先级评分。

## 方法
用 RDKit 标准化并去重 SMILES，将序列交给预训练后适配农药数据的 RNN 学习概率，将分子拓扑交给 GCN 与带注意力的 GCAN 进行监督学习。负样本由 ZINC20 经 Hao’s Rule 预筛选、Tanimoto 相似性与 Butina 聚类后按簇抽样，以增强结构多样性；三个子模型独立优化后通过基于准确率 logit 的加权投票集成，同时支持杀菌剂、杀虫剂和除草剂多标签类别及注意力片段解释。

## 实验与结果
训练相关数据包含 BCPC 的 1443 个去重农药分子及 ZINC 的 1443 个负样本；功能类原始计数为杀菌剂 372、杀虫剂 557、除草剂 553，类别有重叠。另收集文献中经过实验验证的 511 个杀菌活性分子用于独立测试正例。十折交叉验证中，RGG 相对单个子模型的平均准确率、precision、recall 报告增益分别为 5.33%、5.05%、5.46%；独立测试 AUC=0.81。聚类阈值敏感性和骨架泛化分析支持多样性抽样的作用。

## 贡献与局限
贡献是将无监督序列建模、监督图学习和针对农业化学空间的负样本策略结合，提供比纯监督极化输出更适合排序的连续评分及公开代码数据。ZINC 负例没有经过无活性实验确认，可能含未知活性物；BCPC 骨架覆盖与多标签注释也有限。独立活性测试聚焦杀菌先导物，杀虫及除草方向、未过滤大型化学库和前瞻筛选仍需验证，农药相似性分数不能替代真实药效与环境安全试验。

---
DOI: 10.1016/j.compag.2026.112538 | 📄 [LOCAL_10.1016_j.compag.2026.112538.pdf](papers/LOCAL_10.1016_j.compag.2026.112538.pdf)
