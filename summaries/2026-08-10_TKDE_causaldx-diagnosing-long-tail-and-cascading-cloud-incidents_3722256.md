# CausalDX: Diagnosing Long-Tail and Cascading Cloud Incidents With LLM-Guided Causal Reasoning 总结

## 基本信息
- **标题**: CausalDX: Diagnosing Long-Tail and Cascading Cloud Incidents With LLM-Guided Causal Reasoning
- **作者**: Zhuo Chang、Yinjun Wu、Haozhe Feng 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-10
- **日期来源**: Date of publication 10 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3722256 | 📄 [LOCAL_10.1109_tkde.2026.3722256.pdf](papers/LOCAL_10.1109_tkde.2026.3722256.pdf)
## 一句话概括
CausalDX 以异常级因果图、大模型引导搜索和观测自验证,诊断长尾及级联云故障。

## 问题与动机
稀有故障难被模式系统识别,级联异常组合又易产生伪相关,混淆根因与表象。

## 方法
将诊断表示为因果图遍历,AGRCS 联合专家规则与 LLM 逐步搜索;以变分推断把根因置信度与实际系统观测对照。

## 实验与结果
真实云故障中自动诊断成功率73.2%,长尾召回35.2%,级联精确率68.4%;自验证使幻觉诱发误报减少17.9%。

## 贡献与局限
证据来自给定工业平台事故;大模型推理与观测验证提高诊断可靠性,但不能把生成的因果假说视为已证实因果。

---
DOI: 10.1109/tkde.2026.3722256 | 📄 [LOCAL_10.1109_tkde.2026.3722256.pdf](papers/LOCAL_10.1109_tkde.2026.3722256.pdf)
