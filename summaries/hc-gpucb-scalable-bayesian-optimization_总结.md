## 基本信息
- **标题**: HC-GPUCB: Hybrid Concentration-Aware Gaussian Process Upper Confidence Bound for Bayesian Optimization With Tight Regret Guarantees
- **作者**: Baobing Zhang, Wanxin Sui
- **期刊 / 会议**: IEEE Transactions on Artificial Intelligence 2026
- **发表**: 2026-09-16
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tai.2026.3734017
- **PDF**: [LOCAL_10.1109_tai.2026.3734017.pdf](papers/LOCAL_10.1109_tai.2026.3734017.pdf)
- **代码**: https://github.com/baobingzhang/HC-GPUCB

## 一句话概括
将GP-UCB查询点自动向全局最优点聚集的理论特性转化为主动算法设计，提出保持近最优Õ(√T)遗憾界并显著提速的HC-GPUCB与检查点混合贝叶斯优化框架。

## 问题与动机
高斯过程上置信界（GP-UCB）算法在贝叶斯优化中被Iwazaki（NeurIPS 2025）证明具有近最优的Õ(√T)贝叶斯累积遗憾，但每步需执行O(t^3)的Cholesky分解，总计算复杂度高达O(T^4)，在T≥10^3的大预算场景下耗时难以接受。现有的局部优化或稀疏GP启发式方法虽能提速，却往往破坏紧致的遗憾理论保证。因此，亟需一种兼具严格Õ(√T)遗憾界与实际大预算可扩展性的贝叶斯优化算法。

## 方法
论文提出两阶段混合浓度感知算法HC-GPUCB：第一阶段运行约O(√T)步全局标准GP-UCB（亦提供基于在线聚集度检测的自适应切换版本）；在切换时刻T0以当前最优观测点为中心构造理论保证包含全局最优点x*的局部球域Xloc；第二阶段仅在Xloc及其内部观测子集上执行局部GP-UCB。作者基于局部化引理证明了HC-GPUCB在固定已知核假设下完整保留Õ(√T)累积遗憾，且第一阶段总开销仅为O(T^2)。进一步地，论文提出即插即用的Checkpoint GP-UCB，将超参数边际似然重拟合推迟至对数检查点（t∈{2, 4, 8, ...}）并结合增量后验条件化将单步均摊开销降至O(t^2)，两者结合构成HC-checkpoint-GPUCB。

## 实验与结果
在Branin（d=2）、Hartmann-3（d=3）、Ackley-5（d=5）与Hartmann-6（d=6）四个标准测试函数（T≤3000，10个随机种子）及OpenML八个分类数据集神经网络超参数调优任务上，与Random、标准GP-UCB、EI、Thompson Sampling与Sparse GP-UCB进行对比。在T=500时，Checkpoint GP-UCB实现3.5–7.1倍吞吐/运行提速（在OpenML HPO上提速4.78倍），并在Hartmann-3独占单节点受控测试中随预算增长从T=200的6.6倍、T=500的10.3倍单调提升至T=1000的16.3倍（289秒对比4678秒）。HC-GPUCB在较难的Hartmann-6和Ackley-5基准上与标准GP-UCB遗憾无显著差异（Wilcoxon检验p=0.846与0.770），而HC-checkpoint-GPUCB是唯一在所有基准上都能在6小时限制内顺利扩展至T=3000的方案（标准GP-UCB在Hartmann-3的T=2000单种子即耗时5.8小时）。

## 贡献与局限
首次将GP-UCB的输入聚集现象从被动分析工具升格为主动局部化算法，并在固定已知核条件下严格证明遗憾不退化，同时给出面向大预算的检查点增量推理工程实现。局限在于：理论遗憾界继承了已知高斯过程先验及核函数条件（平方指数核或满足2ν+d≤ν^2的Matérn核），且无须已知样本路径常数的局部半径自适应设定规则仍是开放问题，在高维真实问题上的大规模验证也有待拓展。

---
DOI: 10.1109/tai.2026.3734017
