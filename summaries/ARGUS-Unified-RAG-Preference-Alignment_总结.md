## 基本信息
- **标题**: ARGUS: Aligning Retriever and Generator Preferences in RAG via Unified Signals
- **作者**: Dong Huang, Biao Chen, Man-Sheng Chen et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-26
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109962
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109962.pdf](papers/LOCAL_10.1016_j.neunet.2026.109962.pdf)
- **代码**: https://github.com/biu0904/ARGUS

## 一句话概括
提出 ARGUS，将检索相关性、答案生成收益与推理支持代理信号统一为监督分布，训练轻量 reranker 缩小 RAG 检索器和生成器的偏好差异。

## 问题与动机
与问题高度相似的段落未必真正帮助生成答案，已有偏好对齐又多关注结果概率，忽略中间推理所需证据。单用 perplexity 还可能把模型内部知识造成的低生成难度错误归因于检索段落。

## 方法
用有无段落条件下的对比 perplexity 估计生成贡献，并以段落和训练时答案条件 rationale 的嵌入相似度近似推理支持，再与原始检索分数融合。通过 KL divergence 把统一偏好蒸馏到 BGE-reranker-base，推理时只输入问题和候选段落，并允许从模型生成的 pseudo passage 与外部证据中共同选取上下文。

## 实验与结果
在 WebQuestions、NQ、SQuAD、TriviaQA、HotpotQA 和 2Wiki 上比较 Standard RAG、Re2G、Self-RAG、DPA-RAG、GainRAG 等；HotpotQA 的 relaxed EM/F1 为 38.91/41.42，GainRAG 为 38.33/40.90。SQuAD 的两指标平均值由 GainRAG 的 39.22 升至 39.97；单 RTX 3090 的 reranker 推理延迟为 323.2 ms/query、峰值显存 0.87 GB，显著小于所测 7B listwise reranker 的资源需求。

## 贡献与局限
把答案收益和推理支持代理联合用于段落效用建模，并使复杂离线监督转化为轻量查询段落打分。推理相似度仍只是代理，训练依赖答案条件解释且 pseudo passage 缺少可验证来源；大模型 listwise reranker 在部分数据集上更准确，细粒度证据整合和离线监督成本仍待改进。

---
DOI: 10.1016/j.neunet.2026.109962
