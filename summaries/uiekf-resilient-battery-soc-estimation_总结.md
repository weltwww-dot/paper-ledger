## 基本信息
- **标题**: Robust anomaly detection and resilient estimation under sensor attacks in battery-powered Cyber–Physical Systems
- **作者**: Qizhi He, Lishuang Fan, Ran Duan et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-15
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105205
- **PDF**: [LOCAL_10.1016_j.cose.2026.105205.pdf](papers/LOCAL_10.1016_j.cose.2026.105205.pdf)

## 一句话概括
提出 UIEKF，在不增加状态维度的情况下重构并补偿电压传感器攻击，维持电池供电信息物理系统的荷电状态估计。

## 问题与动机
微小电压偏置可能显著扭曲 SOC，导致电池管理作出不安全决策。将攻击作为额外状态的 ASEKF 在所研究模型中存在可观测性秩亏，而仅降低异常测量权重又不能显式恢复攻击信号。

## 方法
在一阶 Thevenin 电池模型的 EKF 校正中嵌入基于 innovation 的 Unknown Input Observer，先估计攻击，再从 innovation 中减去攻击影响。利用 Lyapunov 分析给出联合误差一致最终有界的充分增益条件，并将重构攻击幅值阈值作为辅助异常告警。

## 实验与结果
在 Panasonic 18650PF 数据上注入斜坡、正弦与阶跃电压攻击，对比 EKF 和 Adaptive Fading EKF；稳态 SOC MAPE 分别为 0.052%、0.033%、0.110%，普通 EKF 对应为 42.34%、9.69%、58.42%。阈值 0.05 V 时，0.1 V 阶跃检测率为 99.3%、误报率为 1.5%，但同幅值隐蔽攻击检测率仅为 5.9%。

## 贡献与局限
工作将攻击显式重构与连续补偿结合，并分析状态增广的结构限制及联合估计误差。其主要收益是韧性估计，不能由此推断对所有攻击都能可靠告警。增益下界只是保守充分条件，低于下界不等于必然失稳，结论也依赖所用电池模型与传感器攻击假设。

---
DOI: 10.1016/j.cose.2026.105205
