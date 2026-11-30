# Adaptive pinning security synchronization for multi-layer networks under asynchronous link attacks 总结

## 基本信息
- **标题**: Adaptive pinning security synchronization for multi-layer networks under asynchronous link attacks
- **作者**: Yunxiao Cao, Chuan Zhang, Xiwei Liu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-24
- **日期来源**: Available online 24 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.neunet.2026.109688 | 📄 [LOCAL_10.1016_j.neunet.2026.109688.pdf](papers/LOCAL_10.1016_j.neunet.2026.109688.pdf)
## 一句话概括
针对多层网络中层内与层间连接异步受损的情况,提出自适应牵制控制,分别保障两类安全同步。

## 问题与动机
多层耦合系统的连接可能独立失效,变化时刻也并不一致,理想通信或单一同步故障假设难以描述这一情形。对全部节点施加控制成本较高,因此需要利用有限受控节点补偿耦合退化。

## 方法
将两类连接扰动表示为独立切换过程,允许未知界限、异步时刻及有界持续时间。受控节点根据在线状态调整控制增益;利用 Lyapunov 方法分别推导层内与层间同步的充分标量条件,显式体现不利连接状态的持续时间影响。

## 实验与结果
给出两组数值仿真,分别使用 Chua 电路和 Hopfield 神经网络节点;均为4层、每层5个节点。无控制时不能实现目标同步,自适应牵制控制后误差收敛,控制增益趋于常数;文中未提供真实系统数据或跨方法统计效果量。

## 贡献与局限
贡献在于统一异步连接扰动建模、有限节点控制与同步条件分析。结论依赖相同节点动力学、耦合结构和持续时间等假设,证据限于20节点的数值网络;检测与主动防御的联合设计仍是后续工作。

---
DOI: 10.1016/j.neunet.2026.109688 | 📄 [LOCAL_10.1016_j.neunet.2026.109688.pdf](papers/LOCAL_10.1016_j.neunet.2026.109688.pdf)
