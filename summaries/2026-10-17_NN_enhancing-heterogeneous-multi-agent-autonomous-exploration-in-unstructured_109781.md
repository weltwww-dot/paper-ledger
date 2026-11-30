# Enhancing heterogeneous multi-agent autonomous exploration in unstructured terrains via dual-layer collaborative control 总结

## 基本信息
- **标题**: Enhancing heterogeneous multi-agent autonomous exploration in unstructured terrains via dual-layer collaborative control
- **作者**: Kexiang Zhao、Bingyu Hu、Yingying Pan 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-17
- **日期来源**: Available online 17 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109781 | 📄 [LOCAL_10.1016_j.neunet.2026.109781.pdf](papers/LOCAL_10.1016_j.neunet.2026.109781.pdf)
## 一句话概括
RL-MAE 用感知补偿及分层协作控制,让异构机器人在非结构化地形中互补探索。

## 问题与动机
同构系统统一的感知与行动策略难以发挥不同平台能力,复杂地形中的运动畸变和协作分配也会拖累探索。

## 方法
LEP 修正异构平台的感知和姿态偏差;HDA 将全局分配/路径、TD3 局部跟踪及满足降成本条件的轨迹调整组成反馈回路。

## 实验与结果
改变智能体数量并开展消融,对比同构系统的探索效率、运动成本和地形鲁棒性,支持感知修正及协同控制的作用。

## 贡献与局限
把异构感知与任务执行闭环连接;目标分配对实时场景拓扑和优先级的自适应仍有改进空间,结论应限定在所测平台与场景。

---
DOI: 10.1016/j.neunet.2026.109781 | 📄 [LOCAL_10.1016_j.neunet.2026.109781.pdf](papers/LOCAL_10.1016_j.neunet.2026.109781.pdf)
