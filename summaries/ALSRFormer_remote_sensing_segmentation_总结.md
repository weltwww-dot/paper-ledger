## 基本信息
- **标题**: ALSRFormer: An adaptive transformer with dynamic window attention and multi-scale deformable feed-forward network for remote sensing image segmentation
- **作者**: Ziqi Jia, Jiawei Zhang, Dongen Guo et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-21
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109651
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109651.pdf](papers/LOCAL_10.1016_j.neunet.2026.109651.pdf)
- **代码**: https://github.com/SmallBambooCode/ConvALSR-Net

## 一句话概括
提出自适应长短程 Transformer 模块 ALSRFormer，并构建 ConvALSR-Net，使遥感语义分割能够根据图像内容调整局部注意力与结构建模方式。

## 问题与动机
高分辨率遥感图像同时包含大范围地物、细小目标和不规则边界，需要兼顾全局依赖与局部细节。现有 CNN–Transformer 混合模型仍受固定窗口、静态特征融合和固定形状卷积核限制，难以适应复杂纹理与显著的尺度变化。

## 方法
模型以 ConvNeXt 为骨干，在编码和解码阶段嵌入 ALSRFormer，并以 IDConv 丰富输入的多尺度特征。DynamicWMSA 根据窗口内 token 特征的通道标准差分配注意力半径，AdaptiveFusion 通过通道重标定整合全局与局部信息。MSDD-FFN 使用具有受限偏移的水平、垂直条带可变形卷积，增强细长地物和复杂边界的表示能力。

## 实验与结果
在 LoveDA、ISPRS Vaihingen 和 Potsdam 上，与 ConvLSR-Net、UNetFormer、DOCNet 等方法比较，ConvALSR-Net 的 mIoU 分别为 55.20%、85.91% 和 87.44%。对应 ConvLSR-Net 的结果为 54.64%、84.87% 和 86.85%，但 Potsdam 上仍低于 DOCNet 的 87.52%。模型参数量为 65.15M、FLOPs 为 70.30G，均低于 ConvLSR-Net 的 68.08M 和 71.05G。

## 贡献与局限
工作将内容自适应注意力与多尺度方向性可变形建模结合，改善了遥感分割中的局部结构与长程信息交互。消融实验支持四个模块的互补性，但参数和 FLOPs 的下降并未带来更高实测速率：完整模型为 11.9 FPS，ConvLSR-Net 为 13.0 FPS。超高分辨率处理的开销以及跨场景、跨传感器泛化仍是后续问题。

---
DOI: 10.1016/j.neunet.2026.109651
