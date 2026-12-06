## 基本信息
- **标题**: Enhancing Practical Domain Generalization via Partially Shared Features
- **作者**: Zengmao Wang, Qizhou Wang, Chaoyang Zhou et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-11
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3733429
- **PDF**: [LOCAL_10.1109_tpami.2026.3733429.pdf](papers/LOCAL_10.1109_tpami.2026.3733429.pdf)

## 一句话概括
突破域泛化仅学习全域共享特征的传统假设，提出基于部分共享特征与反向元学习的通用框架 PSFL，在图像与图域泛化基准上实现一致提升。

## 问题与动机
经典域泛化（DG）理论普遍假设所有源域共享完全一致的语义因果因子，因而致力提取“完全共享特征（ESFs）”。然而现实多域数据中，不同源域往往仅呈现目标语义的不同侧面，强行只保留全部源域的共同交集会丢失大量仅在部分源域子集中成立的关键判别语义，限制模型在未知目标域上的泛化上限。

## 方法
作者修正了域泛化的结构因果图，正式定义跨源域子集（至少两个源域）共享的“部分共享特征（PSFs）”，并利用互信息权衡与目标域泛化界（Lemma 1、Theorems 1–3）刻画了联合学习 ESFs 与 PSFs 的理论收益。算法上提出 PSFL 框架：将现有 ESF 对齐方法（如 CORAL 或 RISE）与新设计的反向元学习（Inverse Meta-Learning）结合，引入 N 个辅助分类器，内循环在单个被排除源域上沿 L2 归一化任务损失方向执行梯度上升以逼迫特征远离该域，外循环则在其余源域子集上最小化任务损失并对齐损失方差，从而显式发掘跨子集共享特征。

## 实验与结果
在 7 个图像域泛化基准（PACS、VLCS、RS、FMOW、DomainNet、MRSSC、ICAM，涵盖 ResNet-50、ResNet-18 与 CLIP 三种主干）以及 1 个图域泛化数据集（GOOD-Twitch，3 层 GNN）上，与 ERM、CORAL、RISE、ITTA、Arith、GMDG、LFME 等 17 种基线对比并辅以配对 t 检验。在 ResNet-50 上 PSFL(C) 与 PSFL(R) 平均 OOD 准确率均达到 69.4%（超越 ERM 66.9%、CORAL 68.5% 与 RISE 68.4%）；在 ResNet-18 上 PSFL(C)/PSFL(R) 分别达 64.8%/64.7%（CORAL 63.8%、RISE 63.4%）；在 CLIP 上 PSFL(R) 达 76.5%（RISE 76.0%）；在图数据集 GOOD-Twitch 上 PSFL(C) 达到 60.5%±1.2%（对比 ERM 57.8%、CORAL 56.1%，配对检验 p=0.025）。

## 贡献与局限
本文从因果建模与泛化理论层面拓展了域泛化的特征学习边界，提供了可即插即用增强现有不变表示方法的反向元学习策略，并验证了其跨视觉与图模态的有效性。局限在于双层反向元学习带来了高于 ERM 的训练计算开销，且当源域偏移纯粹来源于非语义背景变化、不存在部分语义差异时，学习 PSFs 的增益有限甚至可能产生轻微负面影响。

---
DOI: 10.1109/tpami.2026.3733429
