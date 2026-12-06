## 基本信息
- **标题**: Lingshu: Generalist Foundation Model for Unified Multimodal Medical Understanding and Reasoning
- **作者**: Weiwen Xu, Hou Pong Chan, Long Li et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-02
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3730310
- **PDF**: [LOCAL_10.1109_tpami.2026.3730310.pdf](papers/LOCAL_10.1109_tpami.2026.3730310.pdf)
- **代码**: https://huggingface.co/lingshu-medical-mllm

## 一句话概括
构建涵盖多源采集、高质量合成与三阶段渐进训练的医疗通用多模态基础模型Lingshu-Med（7B/32B）及统一评测工具包MedEvalKit，在多项医疗问答与影像报告任务上刷新开源SOTA。

## 问题与动机
通用多模态大语言模型（MLLMs）在临床医疗场景中仍受制于医学知识覆盖不足（忽视药理、公卫等非影像医学文本知识）、数据清洗与蒸馏失控引发高幻觉率、训练阶段与数据配比缺乏系统规律，以及医疗基准评测环境碎片化、难以公平复现等问题。

## 方法
作者提出完整的数据-训练-评测体系：首先构建多源数据策展与合成管线，整合公开医学多模态数据、海量纯医学文本与通用领域图文/文本数据，并经严格质控合成长篇诊断描述、医学OCR、VQA与长思维链（CoT）推理样本；其次基于Qwen2.5-VL（7B/32B）设计“浅层到深层”三阶段渐进训练范式（医学浅层对齐、医学深层对齐与医学指令微调）训练Lingshu-Med，并探索了基于GRPO的可验证奖励强化学习（RLVR）变体Lingshu-Med-RL；最后发布统一标准化医疗评测框架MedEvalKit，集成主流多模态与文本医疗基准。

## 实验与结果
在7项医疗多模态基准（MMMU-Med、SLAKE、PathVQA、VQA-RAD、PMC-VQA、OmniMedVQA、MedXpertQA）、7项医学文本基准及MIMIC-CXR/CheXpert Plus/IU-Xray报告生成任务上，与GPT-4.1、Claude Sonnet 4、Gemini-2.5-Flash及InternVL3、HuatuoGPT-V、MedGemma等对比，并邀请两名放射科医师开展六维临床盲评。多模态基准上，Lingshu-Med-7B平均分达61.8（领先10B以内最优基线+4.5，其中SLAKE 83.1、PathVQA 61.9远超MedGemma-4B-IT的48.8、OmniMedVQA 82.9）；Lingshu-Med-32B平均分达66.6，超越Gemini-2.5-Flash（65.1）、GPT-4.1与Claude Sonnet 4且领先次优基线均值7.2分；文本基准上32B领先InternVL3-38B平均3.4分，报告生成与医师盲评亦全面领先。

## 贡献与局限
开源了性能领先的7B/32B医疗多模态基础模型、数据策展范式与标准化评测工具MedEvalKit，并经系统消融揭示了医学纯文本（尤其是CoT推理数据）、通用高逻辑复杂度数据及早期长描述对齐对突破医疗MLLM上限的关键作用。局限在于RLVR（GRPO）后训练在视觉细粒度依赖强的任务（SLAKE -0.6%、PathVQA -0.8%、OmniMedVQA -1.6%）上反而退化，暴露了纯文本推理优化与医学视觉感知之间的“视觉-推理瓶颈”；此外，在深度临床文本推理上较顶级闭源模型仍有差距，且数据量达75%–100%后出现规模收益递减，CT与X光单模态表现亦略逊于个别专用基线。

---
DOI: 10.1109/tpami.2026.3730310
