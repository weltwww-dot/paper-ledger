## 基本信息
- **标题**: WEDepth: Parameter-efficient adaptation of vision foundation models for monocular depth estimation
- **作者**: Gongshu Wang, Zhirui Wang, Kan Yang
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-27
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109976
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109976.pdf](papers/LOCAL_10.1016_j.neunet.2026.109976.pdf)
- **代码**: https://github.com/book-book24/WEDepth

## 一句话概括
提出参数高效视觉基础模型适配框架 WEDepth，利用冻结的 DINOv2 作为多级特征增强器并通过划分—增强—注入（PEI）模块与分层深度预测支路双向交互，实现高精度单目深度估计与强零样本迁移。

## 问题与动机
单目深度估计因尺度模糊本质上是病态问题，近年研究通过全参数微调（FPFT）视觉基础模型（VFM）引入通用视觉先验，但在有限标注数据下全参数微调易过拟合且可能破坏预训练通用先验；同时，纯 ViT 骨干缺乏空间归纳偏置且输出单尺度低分辨率特征，难以直接满足稠密深度预测对多尺度几何细节的需求。

## 方法
WEDepth 采用双分支架构，在完全冻结 DINOv2-Large 预训练权重与结构的前提下，并行引入具空间归纳偏置的分层编码器—解码器（ResNet 或 Swin-Transformer 搭配可变形注意力解码器 MSDA），并将 DINOv2 的 24 层划分为 4 个连续阶段与编码器 4 个尺度对齐。核心模块 PEI 在各尺度按三阶段执行：（1）模式划分（Partition）通过可学习查询与交叉/自注意力将空间分布的多尺度特征压缩为 N=50 个任务条件模式 Token；（2）特征增强（Enhance）将模式 Token 与图像 Token 拼接送入冻结 VFM 块，并施加密闭注意力掩码禁止模式 Token 间互交互以防同质化，实现模式吸收全局上下文与图像 Token 受深度任务条件化的双向增强；（3）知识注入（Inject）通过交叉注意力将增强模式 Token 还原并连同末层图像 Token 注入对应编码器尺度。

## 实验与结果
在室内 NYU-Depth v2 与室外 KITTI 监督基准，以及 SUN-RGBD、iBims-1、Argoverse 和 DDAD 四个零样本跨域基准上进行评测，并在统一 DINOv2-Large + DPT 协议下与全量微调、Head-only、Prompt、Adapter、LoRA、Side Network 和 ViT-Adapter 等适配策略受控对比。WEDepth 仅更新 20.92%–26.24% 的参数，基于 Swin-Base 在 NYU-Depth v2 上取得 0.066 AbsRel、0.237 RMSE 和 0.976 δ1，在 KITTI 上取得 0.048 AbsRel、1.936 RMSE 和 0.982 δ1；在统一受控适配对比中，WEDepth 的 AbsRel（0.066）与 RMSE（0.237）均优于全量微调（0.071/0.239）、LoRA（0.070/0.241）和 ViT-Adapter（0.070/0.252）；消融实验表明基线 AbsRel 为 0.110，加入 DINO 融合后降至 0.075，完整 PEI 进一步降至 0.066，且在 55% 训练数据下仅出现轻微退化并支持测试时分辨率自适应提升。

## 贡献与局限
主要贡献是提出在不改动冻结 VFM 内部参数的条件下通过 PEI 双向多尺度信息通路适配单目深度估计的新范式，兼顾了参数效率、数据效率与跨域零样本泛化，并开源代码。局限性在于其“高效”仅指可训练参数占比而非最低总推理耗时或显存（480×640 分辨率下需 668.55–695.33 GFLOPs，延迟接近 ViT-Adapter）；在密集堆叠小物体或细长薄结构（如远景车辆、电线杆、栅栏）处深度边界易模糊，且当前仅适配单一 VFM（DINOv2），尚未探索多异构基础模型先验融合。

---
DOI: 10.1016/j.neunet.2026.109976
