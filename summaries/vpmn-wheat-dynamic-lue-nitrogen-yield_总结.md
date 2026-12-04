## 基本信息
- **标题**: Improving wheat productivity estimation using a vegetation photosynthesis model incorporating dynamic light use efficiency and nitrogen constraints
- **作者**: Yuejiao Zhao, Jiaoyang He, Zihao Zhang et al.
- **期刊 / 会议**: Agricultural and Forest Meteorology 2026
- **发表**: 2026-11-28
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.agrformet.2026.111652
- **PDF**: [LOCAL_10.1016_j.agrformet.2026.111652.pdf](papers/LOCAL_10.1016_j.agrformet.2026.111652.pdf)

## 一句话概括
提出改进植被光合作用模型 VPMN，以生育期动态温度阈值、动态最大光能利用率和遥感氮素约束，提高小麦地上生物量与产量估计精度。

## 问题与动机
传统 VPM 将温度响应阈值和最大光能利用率设为常量，且通常忽略作物氮营养状态，难以反映栽培管理下的生理变化。直接使用复杂作物模型又需要大量参数和输入，因此需要保留简洁结构、同时增强作物适应性的遥感估算方法。

## 方法
用 Bayesian MCMC 按生育阶段标定最大光能利用率，并依据氮稀释规律构建以 NDNI 为代理的氮素约束；最终将水分与氮素约束中的较小值与温度约束相乘。每日 GPP 累积后通过碳利用和生物量分配系数估计 AGB，再结合开花后与全生育期 NDVI 比值驱动的动态 harvest index 估计籽粒产量。

## 实验与结果
以如皋 2022—2025 年不同品种及氮钾处理试验开发和独立验证模型，并用张家港 2023—2024 年的 9 个品种、10 个地块检验跨站表现，基线为原始 VPM 及逐步加入改进的模型。在相同动态参数下，加入氮约束使低氮与高氮 AGB RMSE 分别从 1.63 降至 1.25、从 1.61 降至 1.43 t/ha；主站产量 RMSE 从原始 VPM 的 2.33 降至 0.79 t/ha。跨站 AGB RMSE 从 4.55 降至 1.79 t/ha，产量 RMSE 从 3.05 降至 0.66 t/ha。

## 贡献与局限
研究将生育阶段参数动态化与遥感氮素信息耦合到简洁的 LUE 框架，并通过逐项对照区分动态 LUEmax 和氮约束的贡献。跨站验证仍限于相近农业气候，产量改进主要来自系统偏差校正，氮光谱代理的生理解释与 harvest index 误差传播仍限制其对样本间产量差异的刻画。

---
DOI: 10.1016/j.agrformet.2026.111652
