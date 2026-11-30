# Improving GraphRAG with Multi-hop Knowledge Graph Completion on the Example of the Telecommunications Domain 总结

## 基本信息
- **标题**: Improving GraphRAG with Multi-hop Knowledge Graph Completion on the Example of the Telecommunications Domain
- **作者**: Aleksei Golovin、Nataly Zhukova、Tianxing Man
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-26
- **日期来源**: Published online: 26 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07141-8 | 📄 [LOCAL_10.1007_s10994-026-07141-8.pdf](papers/LOCAL_10.1007_s10994-026-07141-8.pdf)
## 一句话概括
在查询时用多跳关系补全增强 GraphRAG,使原本断开的知识链可被检索。

## 问题与动机
行业知识图常稀疏,涉及间接关系的问题可能找不到足够证据,直接生成则容易失去出处。

## 方法
在检索前调用基于 Transformer 的多跳关系预测,向候选子图补入结构支持较强的关系,并记录预测置信度和证据路径。

## 实验与结果
基于 TM Forum 电信框架构建图谱,对专家参考答案计算词元 F1,并对照 RAGAS 维度和受控图噪声。报告表明补全有助于主要多跳问题,图噪声会影响增益。

## 贡献与局限
将补边与下游答案评估连起来。证据来自一个行业图谱,补全的边仍是预测,先前支持关系欠缺或严重错误时需要额外核实。

---
DOI: 10.1007/s10994-026-07141-8 | 📄 [LOCAL_10.1007_s10994-026-07141-8.pdf](papers/LOCAL_10.1007_s10994-026-07141-8.pdf)
