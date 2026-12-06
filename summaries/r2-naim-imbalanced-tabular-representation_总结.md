## 基本信息
- **标题**: R2-NAIM: Robust Representation Learning for Imbalanced Tabular Data
- **作者**: Haoxuan Liu, Tianhan Gao, Qingwei Mi
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-12-04
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07180-1
- **PDF**: [LOCAL_10.1007_s10994-026-07180-1.pdf](papers/LOCAL_10.1007_s10994-026-07180-1.pdf)
- **代码**: https://github.com/JessieeeLiu/R2-NAIM

## 一句话概括
将不平衡表格数据中的少数类稀疏性类比为隐式特征缺失，提出融合不平衡感知掩码正则化与类别感知加权损失的 R2-NAIM 模型。

## 问题与动机
基于 Transformer 的表格深度学习模型虽擅长捕获复杂特征交互，但在真实世界严重类别不平衡场景下面临“优化层梯度主导”与“特征层表征饥渴”双重瓶颈。少数类样本极度稀缺导致高容量深度网络容易死记少数类孤立坐标，形成脆弱的决策边界，现有重采样或代价敏感方法未能从表征层面缓解这一几何脆弱性。

## 方法
作者借助原生面向缺失值建模的 Non-symmetric Attentive Imputation Model（NAIM）骨干，提出 R2-NAIM 双层协同框架。在表征层，设计不平衡感知掩码正则化（IAM-Reg），基于课程学习进度对多数类施加逐步增强的特征掩码以抑制捷径记忆，同时对少数类施加较保守的掩码以保留稀缺关键信息并适度扩展流形覆盖；在优化层，引入基于类别样本反比权重的类别感知交叉熵损失，平衡两类梯度幅值并与掩码正则化形成解耦协同。

## 实验与结果
在 5 个公开不平衡基准（Bank Marketing、Seismic Bumps、Webpage、Mammography、Ozone Level）及 1 个临床私有队列（AMD1，IR 为 12.8:1）上与 XGBoost、AdaBoost、TabNet、TabTransformer、FT-Transformer、ModernNCA、TabR、TabPFN 和原版 NAIM 对比。六个数据集上 R2-NAIM 的平均 G-Mean 从原版 NAIM 的 52.19% 提升至 79.64%，平均平衡准确率（BAcc）达 80.59%，平均 AUC 保持 88.28%；其中在 AMD1 上 G-Mean 达 65.61%、BAcc 达 67.65%（原版 NAIM 仅 8.38% 与 50.77%，XGBoost 仅 19.98% 与 51.74%），在 Seismic Bumps 上 G-Mean 达 69.90%（次优 TabR 为 36.28%），消融实验证实类别感知损失与 IAM-Reg 共同带来显著增益。

## 贡献与局限
该研究建立了表格类别不平衡与隐式部分观测之间的概念联系，并通过课程式非对称掩码与代价敏感优化的结合显著提升了少数类识别的 G-Mean 与平衡准确率。局限在于当前评测主要针对二分类不平衡任务、尚未在多分类及更大规模真实工业表格上验证，且在部分数据集上 Macro-F1 存在轻微权衡，同时也未系统考察类别不平衡与分布偏移或概念漂移的耦合影响。

---
DOI: 10.1007/s10994-026-07180-1
