# SKEP: Syntactic knowledge enhanced prompting for cross-domain aspect sentiment triplet extraction 总结

## 基本信息
- **标题**: SKEP: Syntactic knowledge enhanced prompting for cross-domain aspect sentiment triplet extraction
- **作者**: Wang Zou、Xia Sun、Yuze Wang 等
- **期刊 / 会议**: Neural Networks 2026
- **卷期 / 文章号**: 207，文章号109950
- **发表**: 2026-11-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109950
- **代码**: https://github.com/ZouWang-spider/SKEP

## 一句话概括
针对跨领域方面情感三元组抽取（Cross-domain ASTE）忽视句法不变特征迁移且易受低质量源-目标句对噪声干扰的问题，本文提出句法知识增强提示框架 SKEP，通过融合依存/词性不变图特征、细粒度短语成分检索加权与目标矩阵监督优化微调 BART，在多组跨领域基准上取得稳定领先。

## 问题与动机
现有跨领域 ASTE 方法（如 SRC、DASA、HiPM）主要侧重源域与目标域之间的句级实例对齐或全局表征匹配，忽视了源句情感要素之间跨领域稳定的句法不变关系（依存关系与词性配对关系）的迁移。此外，基于短语结构相似度的源-目标句对检索受限于目标域数据规模，容易产生低质量匹配对（如原文示例最佳相似度仅 0.397）并引入负向噪声，削弱跨领域三元组抽取的泛化能力。

## 方法
SKEP 在转导式跨领域设定下基于 BART-base 与 AdaLoRA 构建三大模块：首先，句法知识学习模块利用 Stanford CoreNLP 解析依存关系与 POS 标签，分别构建依存图与词性配对图，经双层 R-GAT 编码后通过门控自适应融合提取句法不变特征；其次，成分检索学习模块用 FastKASSIM 树核检索最相似目标句，通过成分检索算法挖掘共享的（祖父节点、父节点、叶节点）细粒度短语特征，并以相似度得分经 Sigmoid 门控加权抑制低质量句对噪声；最后，三元组生成优化模块将两类特征作为软提示与任务指令、源/目标句硬提示拼接微调 BART，并引入冻结 BERT 编码真实目标序列构建相关性矩阵，以余弦相似度损失监督解码器隐状态相关性矩阵。

## 实验与结果
在 ASTE-Data-v2（6 组跨领域迁移）与 DMASTE（16 组跨领域迁移）两个基准上以三元组精确匹配 F1（%）评估：ASTE-Data-v2 上 SKEP 总平均 F1 达 58.63%（优于 TFMT 56.99%、DASA 56.97% 与 HiPM 54.78%），其中 Restaurant→Laptop 平均 F1 为 52.40%（较 DASA 提升 1.53 个百分点、较 HiPM 提升 5.72 个百分点），Laptop→Restaurant 为 64.85%（较 DASA 提升 1.79 个百分点、较 HiPM 提升 1.97 个百分点），5 次随机种子配对 t 检验均具统计显著性（p < 0.05）。DMASTE 上 SKEP 16 组任务总平均 F1 达 45.30%（高于 DASA 44.50% 与 SRC 42.82%），向 Book、Pet、Toy 迁移较 DASA 平均提升 1.50%、1.06% 与 0.65%，且在 16/16 组任务上显著优于 SRC、15/16 组显著优于 DASA（Fashion→Pet 除外）。消融实验表明同时移除句法与成分模块会使 ASTE-Data-v2 与 DMASTE 平均 F1 分别下降 7.53 与 6.35 个百分点；与上下文学习 LLM（如 Grok 4.3 CoT 在 R14→L14 仅 38.35%、L14→R14 为 45.28%）及指令微调 PLM（Qwen3/Llama-3.2 均不超过 35.82%）相比亦具明显优势。

## 贡献与局限
本文系统地将依存与词性配对不变图表示、相似度门控细粒度短语成分对齐与目标相关性矩阵软监督结合进软硬混合提示生成范式，在显著提升跨领域 ASTE 性能与推理稳定性的同时保持了具竞争力的训练与显存开销（低于 HiPM）。局限在于：在含高比例复杂多词三元组（方面词与观点词均为多词短语，Grocery 测试集占比 10.38%）的迁移任务（如 Electronics→Grocery、Beauty→Grocery 及 Fashion→Pet）中仍略逊于 DASA；案例与错误分析表明模型对复杂多词术语边界及长难句结构的识别仍有不足，且依赖外部句法解析器与无标注目标域训练集进行离线配对检索。

---
DOI: 10.1016/j.neunet.2026.109950
