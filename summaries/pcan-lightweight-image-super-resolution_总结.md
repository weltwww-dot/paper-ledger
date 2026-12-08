## 基本信息
- **标题**: PCAN: A Partial Cross-Aggregation Network for Lightweight Image Super-Resolution
- **作者**: Yizhi Cong, Ying Zhao, Haoran Zhu et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-12-03
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109991
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109991.pdf](papers/LOCAL_10.1016_j.neunet.2026.109991.pdf)
- **代码**: https://github.com/sxdyyds/PCAN

## 一句话概括
提出用于轻量级单图像超分辨率的部分交叉聚合网络 PCAN，通过前置跨对称聚合模块增强输入高频纹理，并基于“部分计算+原始旁路保留”思想设计轻量级注意力与正交前馈块，实现极低复杂度下的高精度重建。

## 问题与动机
基于 Vision Transformer 的超分辨率方法虽擅长建模长程依赖，但在轻量化部署时普遍面临两大瓶颈：一是浅层特征未经局部高频增强直接输入 ViT 块，易在自注意力传播中发生高频纹理衰减，仅靠块内补救难以从源头消除；二是现有轻量级 ViT 多通过粗暴缩减通道数或块数压缩复杂度，未充分挖掘自注意力与前馈网络内部的通道特征冗余。

## 方法
PCAN 以部分交叉聚合块（PCAB）为核心基本单元，由三个轻量化模块串联而成：（1）跨对称聚合模块（CSA）作为即插即用的前置增强组件置于 ViT 块之前，通过双支路对称深度可分离卷积提取局部纹理并经交叉注意力融合，从输入端强化高频特征；（2）部分多头交叉注意力（PMCA）将通道按 1:1 拆分，仅对一半通道执行多头交叉注意力计算，另一半原始通道直接旁路保留，既削减冗余开销又防止平滑效应破坏精细空间细节；（3）部分正交前馈网络（POFN）同样按 1:1 拆分通道，仅对半数通道施加 1×15 与 15×1 分解的正交条带深度卷积扩展感受野。网络采用 MAE 与 FFT 频域损失（权重 λ=0.1）联合优化，并提供 PCAN-S、PCAN-B、PCAN-L 三档规模变体。

## 实验与结果
在 DIV2K 与 DF2K 上训练并在 Set5、Set14、BSD100、Urban100 和 Manga109 五大基准的 ×2/×3/×4 超分任务上，与 SwinIR-light、SRFormer-light、CRAFT、SMFANet、CAMixerSR、MambaIRv2-light 和 MaIR-Tiny 等主流轻量模型对比。在 ×4 SR 上，PCAN-S（197K 参数、11 GFLOPs）相比 SRConvNet 减少 48% 参数和 50% FLOPs 并在 Manga109 上 PSNR 高出 0.41 dB（30.76 vs. 30.35 dB）；PCAN-L（733K 参数、41.2 GFLOPs，DF2K 训练）在 Set5/Urban100/Manga109 上达到 32.69/26.83/31.58 dB，较 CRAFT（753K、43.1 GFLOPs）在 Urban100 与 Manga109 上分别提升 0.27 dB 和 0.40 dB（DIV2K 下为 +0.24/+0.32 dB）。效率测试显示 PCAN-L 在 320×180 LR 输入上平均耗时 55.24 ms、峰值显存 208.77 MB，推理速度达到 SwinIR-light（800.99 ms）的 14 倍以上；跨模型插拔验证显示将 CSA 插入 SwinIR-light、SRFormer-light、CAMixerSR 和 CRAFT 均稳定带来 0.10–0.13 dB 的 Urban100/Manga109 PSNR 增益。

## 贡献与局限
主要贡献是提出了源头抑制 ViT 高频衰减的即插即用前置增强模块 CSA，以及遵循“部分计算+旁路保真”原则的 PMCA 与 POFN 轻量级 ViT 结构，在精度—复杂度权衡与实际推理速度上均建立新基准并开源代码。局限性在于 PCAN 的有效感受野（ERF）主要依赖 POFN 中的 15×15 正交条带卷积，呈正交十字形态且整体覆盖范围仍小于部分复杂窗口/多尺度 SOTA 模型，如何在极低开销下进一步扩展有效感受野仍待探索。

---
DOI: 10.1016/j.neunet.2026.109991
