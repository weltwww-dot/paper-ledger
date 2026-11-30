# JTCSE: Joint tensor-modulus constraints and cross-attention for unsupervised contrastive learning of sentence embeddings 总结

## 基本信息
- **标题**: JTCSE: Joint tensor-modulus constraints and cross-attention for unsupervised contrastive learning of sentence embeddings
- **作者**: Tianyu Zong, Bingkang Shi, Hongzhu Yi 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-08
- **日期来源**: Available online 8 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109724 | 📄 [LOCAL_10.1016_j.neunet.2026.109724.pdf](papers/LOCAL_10.1016_j.neunet.2026.109724.pdf)
## 一句话概括
JTCSE 在句向量无监督对比学习中同时约束方向与模长,并用双编码器交叉注意力改善 CLS 汇聚。

## 问题与动机
余弦相似度只比较表示方向,正样本的模长不一致可能削弱对齐。BERT类模型还可能把注意力集中到信息较少的 token,降低承担句级语义的 CLS 表示质量。

## 方法
归一化向量差损失补充模长一致性目标,和已有对比目标共同优化。双编码器交叉注意力加强句级汇聚,并通过均方误差蒸馏得到单编码器版本,以区分集成收益和单模型表示收益。

## 实验与结果
在7个语义文本相似度任务及超过140个零样本下游任务上评估,包含多随机种子和消融。论文报告140项MTEB任务相对CSE基线的 Wilcoxon p<0.001;双塔和蒸馏模型均具竞争力,并讨论额外无标签SICKR数据对结果的影响。

## 贡献与局限
贡献是把模长对齐与注意力汇聚问题联结,并提供广泛迁移评估。双塔预训练依赖现有机器翻译系统构造往返翻译增强,低资源语言未必可用;训练数据、第三方基线复现及集成配置不同,比较应按对应设置理解。

---
DOI: 10.1016/j.neunet.2026.109724 | 📄 [LOCAL_10.1016_j.neunet.2026.109724.pdf](papers/LOCAL_10.1016_j.neunet.2026.109724.pdf)
