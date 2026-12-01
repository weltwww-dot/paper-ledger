## 基本信息
- **标题**: Rising rested bandits: Lower bounds and efficient algorithms
- **作者**: Marco Fiandri, Alberto Maria Metelli, Francesco Trovò
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-10-06
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104638
- **PDF**: [OA_10.1016_j.artint.2026.104638.pdf](papers/OA_10.1016_j.artint.2026.104638.pdf)
- **代码**: https://github.com/albertometelli/stochastic-rising-bandits

## 一句话概括
研究奖励随拉取次数非递减且凹的 rising rested bandits，建立遗憾下界并提出 R-ed-UCB，为持续训练中的资源分配提供具有实例相关保证的选择策略。

## 问题与动机
在在线模型选择中，只有被选中的模型才继续训练，因此各选项的收益演化由学习者自己的行动触发。标准平稳或随时间变化的 bandit 方法可能过早放弃初始较弱但成长更快的选项，而单调性与凹性本身也不足以保证普遍的次线性遗憾。

## 方法
利用奖励增量递减的结构，以历史滑动窗口估计当前收益及增长趋势，再构造乐观外推值和置信项来选择臂。理论将遗憾分解并联系到奖励曲线的增长复杂度，给出确定性和随机环境的下界及 R-ed-UCB 的实例相关上界，在附加条件下达到忽略对数项的 O(T^(2/3))。

## 实验与结果
实验对比 Rexp3、KL-UCB、Ser4、SW-UCB、SW-KL-UCB 和 SW-TS，包含 15 臂、200000 轮的合成环境及两臂难例；15 臂设置中 SW-TS 最终最好，R-ed-UCB 为次优，体现初始探索的代价。在含 50000 条评论的 IMDB 在线分类任务中，以两种 Logistic Regression 和五种神经网络构成 7 个臂，R-ed-UCB 在窗口系数 1/32 时优于受测基线。

## 贡献与局限
贡献是揭示 rising rested 问题不能仅凭单调与凹性获得统一无遗憾保证，并提出利用学习曲线增长结构的高效乐观算法。其性能依赖实例增长形态和窗口选择，真实模型的单次学习曲线也未必严格单调、凹，因此理论条件与实际训练噪声之间仍有距离。

---
DOI: 10.1016/j.artint.2026.104638
