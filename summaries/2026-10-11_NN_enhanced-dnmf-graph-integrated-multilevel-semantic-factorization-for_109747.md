# Enhanced DNMF-graph integrated multilevel semantic factorization for contextual named entity recognition 总结

## 基本信息
- **标题**: Enhanced DNMF-graph integrated multilevel semantic factorization for contextual named entity recognition
- **作者**: Pallabi Kakati、Devendra Dandotiya
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-11
- **日期来源**: Available online 11 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109747 | 📄 [LOCAL_10.1016_j.neunet.2026.109747.pdf](papers/LOCAL_10.1016_j.neunet.2026.109747.pdf)
## 一句话概括
以 DNMF 潜在语义、词元图社群及 Transformer-CRF 联合建模命名实体。

## 问题与动机
仅依赖局部上下文难以利用语料级词元关系,在噪声或低资源文本中尤其易混淆实体边界。

## 方法
对词元—上下文矩阵做深度非负分解,构建词元交互图和社群嵌入,以门控融合语义/结构/上下文后由 CRF 输出一致标签序列。

## 实验与结果
在 CoNLL-2003、OntoNotes 5.0、WNUT-2017 比较 BiLSTM-CRF、BERT/CRF、RoBERTa 等,报告噪声社交文本上更明显的收益。

## 贡献与局限
将语料级先验补充到上下文编码;图构建与矩阵分解带来额外步骤,跨领域更新及大语料可扩展性需要另外评估。

---
DOI: 10.1016/j.neunet.2026.109747 | 📄 [LOCAL_10.1016_j.neunet.2026.109747.pdf](papers/LOCAL_10.1016_j.neunet.2026.109747.pdf)
