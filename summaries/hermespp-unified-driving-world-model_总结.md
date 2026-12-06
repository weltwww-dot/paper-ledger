## 基本信息
- **标题**: Hermes++: Toward a Unified Driving World Model for 3D Scene Understanding and Generation
- **作者**: Xin Zhou, Dingkang Liang, Xiwu Chen et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-18
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3735606
- **PDF**: [LOCAL_10.1109_tpami.2026.3735606.pdf](papers/LOCAL_10.1109_tpami.2026.3735606.pdf)
- **代码**: https://github.com/H-EmbodVis/HERMESV2

## 一句话概括
提出统一自动驾驶世界模型 HERMES++，通过文本与自车运动调制的当前-未来连接及联合几何优化协同提升 3D 场景理解、3 秒点云预测与规划性能。

## 问题与动机
自动驾驶系统既需要高层语义级 3D 场景理解与推理，又需要面向未来的物理世界演变预测，但现有工作大多将多模态大语言模型（用于场景问答/规划）与世界模型（用于未来点云或占用预测）割裂建模，导致语义推理与几何演进无法相互增益。

## 方法
作为 ICCV 2025 工作 HERMES 的扩展，HERMES++ 采用 OpenCLIP ConvNeXt-L 与 BEVFormer 构建 180×180 鸟瞰图（BEV）特征，经 4 倍下采样映射为 InternVL2 语言模型 token，并配合可微有向距离场（SDF）BEV-to-Point 渲染器统一输出文本回答与未来点云。核心创新包括：受自车运动条件驱动的 LLM 增强世界查询（World Queries）、引入文本注入与自车调制的改进版当前-未来连接（Current-to-Future Link），以及训练期“联合几何优化”——将显式 L1 射线深度渲染损失与针对冻结自监督 3D 点云编码器的隐式潜空间正则（余弦相似度加三轴 Gram 损失）结合，且推理阶段零额外开销。

## 实验与结果
在 NuScenes、OmniDrive-nuScenes、NuScenes-QA 与 DriveLM（辅以 NuInteract 对齐数据）上全面评测。在 3 秒未来点云生成上，HERMES++ 较 ViDAR 降低 41.6% Chamfer 距离（CD），较 DriveX 降低 8.2%（-0.09 CD），较会议版 HERMES 降低 13.7%；当 LLM 扩展至 3.8B 时 3 秒 CD 达 0.97、CIDEr 达 0.772（3 秒误差较 0.8B 降低 12.5%）。在场景理解与规划方面，无需辅助检测或地图监督即在 OmniDrive-nuScenes 上 CIDEr 超越 Omni-Q 9.2%、Omni-L 2.3% 与 OmniDrive-2D 11.6%；在 NuScenes-QA 上以 61.3% Top-1 准确率超越 Omni-Q 2.1% 并胜过 LiDAR 专用模型 CenterPoint+MCAN（59.5%）；在 DriveLM 上取得 0.59 Final Score / 0.83 预测准确率 / 0.43 Match；开环运动规划取得 0.37 m 平均 L2 误差与 0.29% 碰撞率（较 ORION 降低 0.08%）。

## 贡献与局限
本文成功验证了在统一架构中融合多模态语义推理与 3D 几何未来生成的双向互促效应，借助零推理开销的隐式几何正则在场景理解、点云预测与规划多项基准上取得领先。局限在于更长时域（如 10 秒）预测因自车驶出当前可观测范围而存在强不确定性，且如何进一步利用预训练 MLLM 语义先验增强 BEV 输入以及将生成模态拓展至未来图像与 3D 语义占用仍有待探索。

---
DOI: 10.1109/tpami.2026.3735606
