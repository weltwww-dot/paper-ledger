## 基本信息
- **标题**: Reinforcement Learning-Based Discriminative Feature Selection for Multivariate Time Series Classification
- **作者**: Jidong Yuan, Muhang Li, Jia Guo et al.
- **期刊 / 会议**: IEEE Transactions on Neural Networks and Learning Systems 2026
- **发表**: 2026-09-01
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tnnls.2026.3704100
- **PDF**: [LOCAL_10.1109_tnnls.2026.3704100.pdf](papers/LOCAL_10.1109_tnnls.2026.3704100.pdf)
- **代码**: https://anonymous.4open.science/r/RLDFS-DE6E

## 一句话概括
提出融合多域随机区间集成提取与深度强化学习动态特征选择的RLDFS框架，在多变量时间序列分类中兼顾领先精度与物理区间级可解释性。

## 问题与动机
多变量时间序列分类（MTSC）中，传统机器学习方法虽具可解释性，但从高维序列提取的海量候选特征包含大量非判别冗余项，易拉低精度；深度神经网络虽能自动表征复杂时序关系，却受限于“黑盒”特性难以解释；而现有强化学习方法（如RLPAM）高度受制于单一聚类候选模式的质量与多样性，泛化稳定性不足。

## 方法
RLDFS采用Bagging集成策略构建Z个（默认40个）基于深度强化学习的弱分类器并通过多数投票输出最终预测。每个弱分类器先将原始多变量时间序列转化为原始序列、一阶差分序列与傅里叶频域序列三种表征，再按自适应数量随机采样时间区间并结合Catch22等统计量提取多样化候选特征集；随后引入深度强化学习模块（默认采用连续动作经阈值离散化的DDPG，亦兼容A2C与PPO）动态筛选最具判别力的特征子集并协同训练分类器；此外论文定义了基于集成选中频次与性能贡献的特征重要性评分，可直观定位关键维度与物理时间区间。

## 实验与结果
在30个UEA多变量时间序列基准数据集及MIMIC-III、PTB-XL两个真实临床心电数据集上，与18种主流方法（含ED、DTWI/D、WEASEL+MUSE、ROCKET、MiniRocket、DrCIF、HIVE-COTE v2.0等传统/集成法，MLSTM-FCN、TapNet、ShapeNet、SVP-T、ConvTran等深度法，TS2Vec、InfoTS、TimesURL、AutoTCL、FreRA对比学习法及RLPAM）全面评测。在30个UEA数据集上，RLDFS取得0.806的最高平均准确率与最低平均排名（在10个数据集排名第一），较最强集成基线HIVE-COTE v2.0（0.764）提升5.5%，较RL基线RLPAM（0.760）提升6.1%，在FingerMovements等脑电任务上提升超过22.7%；替换A2C/PPO后达0.815/0.809，在MIMIC-III与PTB-XL上分别达约0.94和0.518。消融实验证实引入RL特征选择使平均准确率提高6.1%（由0.760升至0.806），且在合成数据与BasicMotions、ERing案例中精准锁定了物理可解释的判别区间（如BasicMotions第4维[32, 55]角速度区间）。

## 贡献与局限
将多视图随机区间特征提取、Bagging方差缩减与强化学习动态特征选择有机融合，在30个UEA基准与两项临床数据集上取得领先分类性能的同时提供了直观的时间区间可解释性。局限在于：多弱学习器集成与RL策略优化导致训练过程较为耗时（运行时间随估计器数Z与样本量近似线性增长），且当前随机区间采样尚未显式建模多变量通道之间的跨维度交互相关性。

---
DOI: 10.1109/tnnls.2026.3704100
