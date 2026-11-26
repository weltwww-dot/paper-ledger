# Generative and agentic artificial intelligence for network intrusion detection: a systematic literature review 总结

## 基本信息
- **标题**: Generative and agentic artificial intelligence for network intrusion detection: a systematic literature review
- **作者**: Naveed Ahmed、Nur Haliza Abdul Wahab、Uzma Batool 等
- **期刊 / 会议**: International Journal of Information Security 2026
- **卷期 / 文章号**: 25，文章号193
- **发表**: 2026-11-23
- **日期来源**: Springer 出版社 citation_online_date，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01361-8 | 📄 [IJIS_2026_generative-agentic-ai-nids-slr_s10207-026-01361-8.pdf](papers/IJIS_2026_generative-agentic-ai-nids-slr_s10207-026-01361-8.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
这篇系统性文献综述全面梳理了 2018–2026 年间生成式 AI 与智能体 AI 应用于网络入侵检测系统（NIDS）的 78 项研究，揭示了“基准性能优异与实际部署滞后”之间的核心鸿沟，并提出面向下一代 NIDS 的五层生成-智能体协同概念框架。

## 问题与动机
传统基于签名与规则的 NIDS 难以应对零日攻击、多态恶意软件与自适应对抗行为，而常规机器学习和深度学习模型又受限于类别不平衡、对抗脆弱性、跨数据集泛化差以及可解释性不足。尽管近年已有分别针对 GAN、IoT/IIoT 生成式检测或泛网络安全智能体的综述，但学界尚缺乏在 NIDS 领域联合审视多种生成范式（GAN、VAE、扩散模型、LLM）与多级智能体策略（RL/DRL、MAS/MARL、LLM Agent）并聚焦工程部署就绪度的可审计系统综述。

## 方法
作者联合遵循 Kitchenham 系统综述指南、PRISMA 筛选流程与 Wohlin 滚雪球法，在 IEEE Xplore、ACM Digital Library、Springer Nature Link、ScienceDirect、Wiley Online Library 和 arXiv 六大数据库检索 2018–2026 年文献，并采用涵盖自主等级（至少达到 Level 2 多步工具/反馈决策）的操作性定义与四项双人盲审质量评估标准（需满足至少 3/4 项）。在提取研究级元数据、技术范式、数据集、指标及延迟/内存报告情况的基础上，按互斥主技术与互斥主题进行定量统计与专题综合，并归纳提出包含生成仿真、检测分类、智能体响应、可信与可解释、隐私与部署五层及多项横切原则的 Generative-Agentic Synergy Framework。

## 实验与结果
检索初筛共获 1,247 条记录，去重（215 篇）、题摘筛选（排除 720 篇）与全文评估（312 篇中因缺少方法描述 89 篇、缺少评估 91 篇、偏题 54 篇共排除 234 篇）后最终纳入 78 篇研究（2023 年以 20 篇达峰值）。按互斥主技术分布，GAN 类占 32 篇（41.0%），RL/DRL 占 16 篇（20.5%），混合生成-智能体占 11 篇（14.1%），MAS/MARL 占 6 篇（7.7%），VAE/AAE 占 5 篇（6.4%），扩散模型与 LLM 中心方法各占 4 篇（5.1%）；按互斥主导主题分布，自主检测占 31 篇（39.7%），数据增强占 26 篇（33.3%），混合框架占 11 篇（14.1%），对抗鲁棒性占 8 篇（10.3%），可解释 AI 仅占 2 篇（2.6%）。跨研究综合发现高度集中于 NSL-KDD、CIC-IDS2017 和 UNSW-NB15 等少数基准，且口径异质（表 6 单研究准确率跨度 70.2%–99.90%，仅 3 项研究的 5 个上下文报告可比 FAR/FPR，范围为 0.16%–15.06%）；部署指标严重缺失，仅 7/78 篇（9.0%）报告检测/推理延迟、2/78 篇（2.6%）报告内存开销、15/78 篇（19.2%）报告广义资源指标，仅 1 篇评估能效。

## 贡献与局限
该综述首次在统一、可逐篇审计的 PRISMA 语料上联合评估生成式 AI 与智能体 AI 在 NIDS 中的演进脉络、双刃剑对抗风险（已有白盒对抗流绕过率最高可达 99%）、概念漂移敏感性及部署约束，并以五层协同框架给出兼顾跨数据集泛化、低延迟（如高速监测 <10 ms）、边缘内存（1–4 GB）、XAI 与隐私保护的多目标评估路线图。作者也明确指出其局限：检索限于六大数据库、英文全文及 2018–2026 时间窗口，且原始研究在数据集、指标、威胁模型与实验协议上高度异质，因而只能做定性与比较性综合而无法开展正式定量元分析；所提协同框架亦属概念指导，尚未形成具体工程实现。

---
DOI: 10.1007/s10207-026-01361-8 | 📄 [IJIS_2026_generative-agentic-ai-nids-slr_s10207-026-01361-8.pdf](papers/IJIS_2026_generative-agentic-ai-nids-slr_s10207-026-01361-8.pdf)
