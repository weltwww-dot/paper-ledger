# Optimal control for second-order multi-agent systems based on switching-formation strategy 总结

## 基本信息
- **标题**: Optimal control for second-order multi-agent systems based on switching-formation strategy
- **作者**: Zhiheng Dong、Shuang Shi、Bo Wei
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-25
- **日期来源**: Available online 25 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109965 | 📄 [LOCAL_10.1016_j.neunet.2026.109965.pdf](papers/LOCAL_10.1016_j.neunet.2026.109965.pdf)
## 一句话概括
以分布式强化学习联合选择编队和控制输入,使二阶非线性多智能体按任务切换队形。

## 问题与动机
固定队形或人工指定切换次序难以适应任务变化;队形切换同时改变通信拓扑和动力学,稳定性与控制成本必须一起考虑。

## 方法
构建任务驱动的切换编队策略及切换 HJB 方程,用简化强化学习近似值函数梯度;通过多 Lyapunov 函数分析闭环误差的半全局一致最终有界性。

## 实验与结果
三维仿真包含一名领导者、三名跟随者和三种编队模式,展示队形切换、轨迹跟踪、神经网络补偿及代价函数演化。

## 贡献与局限
将离散编队选择与连续输入优化纳入同一框架;证据限于小规模数值仿真,尚未展示真实机器人或大规模异步通信场景。

---
DOI: 10.1016/j.neunet.2026.109965 | 📄 [LOCAL_10.1016_j.neunet.2026.109965.pdf](papers/LOCAL_10.1016_j.neunet.2026.109965.pdf)
