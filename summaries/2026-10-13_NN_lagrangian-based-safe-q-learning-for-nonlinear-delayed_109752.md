# Lagrangian-based safe Q-learning for nonlinear delayed stochastic systems 总结

## 基本信息
- **标题**: Lagrangian-based safe Q-learning for nonlinear delayed stochastic systems
- **作者**: Kaidi Xing、Zhongyang Ming、Jiayue Sun
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-13
- **日期来源**: Available online 13 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109752 | 📄 [LOCAL_10.1016_j.neunet.2026.109752.pdf](papers/LOCAL_10.1016_j.neunet.2026.109752.pdf)
## 一句话概括
基于 Lagrangian 的安全 Q-learning 在未知动力学、状态延迟与随机扰动下学习约束最优控制。

## 问题与动机
延迟和噪声使边界保持与价值学习相互牵制,固定强度安全干预又可能过于保守。

## 方法
以障碍 Lyapunov 函数和鞍点形式表达约束,自适应估计与状态/延迟相关的安全乘子;结构化 Q 近似配合无模型积分学习,避免在线辨识。

## 实验与结果
理论给出期望障碍函数界、概率紧子集保证以及均方最终有界性;两个数值算例比较安全状态轨迹和累计成本。

## 贡献与局限
将自适应安全干预扩展到随机延迟系统;安全结论具有概率和假设条件,不能写成任意噪声下绝对不越界,多智能体及非对称约束仍待扩展。

---
DOI: 10.1016/j.neunet.2026.109752 | 📄 [LOCAL_10.1016_j.neunet.2026.109752.pdf](papers/LOCAL_10.1016_j.neunet.2026.109752.pdf)
