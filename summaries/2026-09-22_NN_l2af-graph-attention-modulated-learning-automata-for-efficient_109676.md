# L2AF: Graph-attention modulated learning automata for efficient multi-agent cooperation 总结

## 基本信息
- **标题**: L2AF: Graph-attention modulated learning automata for efficient multi-agent cooperation
- **作者**: Jun Wang, Wenjie Ke, Lu Liu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-22
- **日期来源**: Available online 22 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109676 | 📄 [LOCAL_10.1016_j.neunet.2026.109676.pdf](papers/LOCAL_10.1016_j.neunet.2026.109676.pdf)
## 一句话概括
L2AF 用图注意力调节学习自动机的连续奖励更新,以较低开销改善多智能体协作。

## 问题与动机
联合动作随智能体数量组合爆炸,共享奖励又难以反映个体之间的依赖。传统学习自动机结构简单,但二值反馈丢失奖励强弱,容易出现收敛慢和协作不稳定。

## 方法
GAMFE 把紧凑 MLP 表示与图注意力结合,利用智能体相似性构造连续 S-model 反馈,调节 Linear Reward-Inaction 更新步长。作者通过常微分方程和 Lyapunov 分析,在严格最优联合动作等条件下给出局部渐近稳定与指数收敛保证。

## 实验与结果
在协作博弈中与 LA-OCA、EMAQ 等比较:2×2 博弈可在 500 轮内收敛,随机 3×4 博弈 AUC 为 0.77±0.11。消融报告注意力和连续反馈分别带来 6.9% 与 11.6% 的性能增益,组合使学习方差下降 15%。

## 贡献与局限
贡献是把轻量自动机与关系反馈结合,并为特定协作设定给出收敛分析。理论保证依赖最优动作条件,当前证据以规模有限的博弈为主;部分可观测、异质智能体和大规模控制尚属后续方向。

---
DOI: 10.1016/j.neunet.2026.109676 | 📄 [LOCAL_10.1016_j.neunet.2026.109676.pdf](papers/LOCAL_10.1016_j.neunet.2026.109676.pdf)
