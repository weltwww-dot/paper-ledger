## 基本信息
- **标题**: Reflective fusion of document and sentence perspectives for ATT&CK TTP extraction with large language models
- **作者**: Jinpeng Li, Yubo Chen, Guodong Lin et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105200
- **PDF**: [LOCAL_10.1016_j.cose.2026.105200.pdf](papers/LOCAL_10.1016_j.cose.2026.105200.pdf)
- **代码**: https://github.com/lijp22/RefCon-TTP

## 一句话概括
提出 RefCon-TTP，融合文档与句子两种上下文视角，并通过反思共识模块从非结构化威胁情报提取 ATT&CK 技术及行为描述。

## 问题与动机
句子级提取容易因上下文不足漏检，文档级提取又可能被冗余信息干扰。直接取两路结果的并集或交集，无法有效处理误配、矛盾和遗漏，限制了威胁知识库的更新质量。

## 方法
合成双视角指令数据，微调 14B 参数的领域模型 ExTack，使其同时支持文档级与句子级技术和子技术提取。通用 LLM 构成的 RCM 对照原文及官方技术描述确认候选、补充遗漏并协调分歧，随后生成相应行为描述。

## 实验与结果
MITRE procedure example 测试中，样本平均召回率为 84.88%、传统精确率为 48.83%、F1 为 59.37%。在独立标注的 40 篇 CTI-HAL 报告上，微平均 F1 为 66.02%，高于原基线的 61.04%，召回为 78.70%、精确率为 56.86%；完整流程平均每篇消耗 0.020 美元、165 秒。

## 贡献与局限
论文提供统一的双视角领域模型及反思融合机制，并用独立人工标注语料补充 MITRE 衍生测试。多 LLM 一致性定义的 augmented-precision 不能替代传统精确率，当前结果仍有明显误提取。RCM 增加调用成本，且 CTI-HAL 与系统所用 ATT&CK 版本不同，跨版本评价存在边界。

---
DOI: 10.1016/j.cose.2026.105200
