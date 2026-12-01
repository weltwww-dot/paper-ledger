## 基本信息
- **标题**: Adaptive large language model reasoning for autonomous driving decision-making
- **作者**: Haicheng Liao, Chengyue Wang, Hanlin Kong et al.
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-10-07
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104640
- **PDF**: [LOCAL_10.1016_j.artint.2026.104640.pdf](papers/LOCAL_10.1016_j.artint.2026.104640.pdf)

## 一句话概括
提出 LLM-TP2，以不确定性驱动的分层语义推理联合完成自动驾驶轨迹预测与规划，让高容量 LLM 只在复杂场景中介入。

## 问题与动机
纯数据驱动或模仿学习方法容易依赖局部运动相关性，在分布变化和强交互场景下积累闭环误差。LLM 能提供语义与因果先验，但持续调用的开销以及离散语言输出与连续轨迹之间的差异，限制了它在实时驾驶中的应用。

## 方法
Hierarchical Contextual Encoder 根据场景的语义惊异度和认知不确定性分配推理资源，常规场景使用轻量 LM，复杂场景才触发更大的 LLM。通过 CoT latent distillation 对齐教师与 0.5B 学生的隐藏表示，再由 Cross-modal Decoder 把语义意图与向量化几何特征融合，联合优化邻车多模态预测与自车规划。

## 实验与结果
在 NGSIM、HighD、nuScenes 上评价轨迹预测，并在 nuPlan 上对比 GameFormer、PlanTF 等进行闭环规划；NGSIM 的 5 秒预测 RMSE 为 2.63 m，HiT 为 2.87 m，HighD 对应为 0.48 m 和 0.61 m。nuScenes 上 minADE10 为 0.95 m、FDE 为 6.85 m；失败案例中各模型仍可能碰撞，本文模型的路线进展分数为 86.51，高于 GameFormer 的 52.18 和 PlanTF 的 76.00。

## 贡献与局限
贡献是按场景需求自适应调用语言推理，以及通过潜在推理蒸馏和跨模态解码连接语义意图与几何规划。语义增强仍不能保证极端受限交互场景的安全，如何校准快速行为变化下的不确定性，并把形式化安全约束引入解码过程，仍是重要开放问题。

---
DOI: 10.1016/j.artint.2026.104640
