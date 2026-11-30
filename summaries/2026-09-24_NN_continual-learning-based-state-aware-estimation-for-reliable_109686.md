# Continual learning based state-aware estimation for reliable industrial legged robots 总结

## 基本信息
- **标题**: Continual learning based state-aware estimation for reliable industrial legged robots
- **作者**: Xuekang Yang, Haoyang Li, Jialing Zhu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-24
- **日期来源**: Available online 24 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109686 | 📄 [LOCAL_10.1016_j.neunet.2026.109686.pdf](papers/LOCAL_10.1016_j.neunet.2026.109686.pdf)
## 一句话概括
SENSE 将显式多状态估计、任务相关状态选择与持续学习结合,提高足式机器人在非平稳训练下的控制可靠性。

## 问题与动机
强化学习策略持续更新会改变估计器遇到的数据分布,网络可能逐渐失去适应性。只估计少量特权状态或使用隐式潜变量,也难以兼顾状态覆盖、计算开销和不同地形的任务需求。

## 方法
稀疏 MoE 状态估计模块从本体感知历史预测多种物理状态,StateSelector 把任务相关估计送入策略。CBP(COMP) 以竞争式参数继承替代随机神经元重置,改善更新集中在少数神经元上的问题,并保留学习可塑性。

## 实验与结果
仿真总奖励较 DreamWaQ、RMA 分别提高17.7%、17.2%,移除 StateSelector 后下降9.6%。20千克 MiniHexV2 六足机器人全机载50 Hz运行;每种条件5次测试中,20厘米台阶成功率100%,DreamWaQ为40%;15厘米间隙分别为80%和20%。

## 贡献与局限
贡献是将可解释状态估计与持续适应统一,并提供重置分布、动态载荷和实机证据。实机单项仅5次试验,不能充分刻画低概率失败;竞争对称性分析使用简化假设,落脚点与路径规划尚未纳入当前框架。

---
DOI: 10.1016/j.neunet.2026.109686 | 📄 [LOCAL_10.1016_j.neunet.2026.109686.pdf](papers/LOCAL_10.1016_j.neunet.2026.109686.pdf)
