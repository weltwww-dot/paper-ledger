# Less is More: Unlabeled Data Selection for Efficient Tabular Self-supervised Learning 总结

## 基本信息
- **标题**: Less is More: Unlabeled Data Selection for Efficient Tabular Self-supervised Learning
- **作者**: Sintija Stevanoska、Christian L. Camacho Villalón、Sašo Džeroski 等
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-29
- **日期来源**: Published online: 29 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07133-8 | 📄 [ML_2026_public_s10994-026-07133-8.pdf](papers/ML_2026_public_s10994-026-07133-8.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
表格自监督预训练可以先挑选未标注样本,用更少数据保留甚至改善随后的分类表现。

## 问题与动机
完整预训练样本池可能包含大量冗余点,也会延长训练。只看标签样本的选取无法控制这一部分开销。

## 方法
比较不确定性、多样性及传输距离等采样策略,预训练后在不同标注量与标注偏差下评测,并以跨数据集分析追踪收益差异。

## 实验与结果
在 25 个表格基准和 4 种自监督模型中,文中发现小规模未标注子集能减少训练时间,很多设置下游表现与全量相当或更好,收益随数据性质而异。

## 贡献与局限
为未标注数据预算提供了直接对照。结论来自指定表格模型和分类基准,采样开销、任务和标签偏差变化时需重新测量。

---
DOI: 10.1007/s10994-026-07133-8 | 📄 [ML_2026_public_s10994-026-07133-8.pdf](papers/ML_2026_public_s10994-026-07133-8.pdf)
