# LKMANet: A multi-scale large-kernel convolutional network with semantic gap reduction for medical image segmentation 总结

## 基本信息
- **标题**: LKMANet: A multi-scale large-kernel convolutional network with semantic gap reduction for medical image segmentation
- **作者**: Yakun Yang、Yuantian Xia、Longhe Wang 等
- **期刊 / 会议**: Neural Networks 2026
- **卷期 / 文章号**: 207，文章号109930
- **发表**: 2026-11-18
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109930

## 一句话概括
针对医学图像分割中自注意力破坏局部空间连续性、跳跃连接语义鸿沟及解码器判别力不足的问题，本文提出纯卷积架构 LKMANet，通过多尺度大核注意力编码、相邻双轴跳跃连接与概率加权解码器，在三个多类别医学影像基准上取得了领先的 2D 分割精度与良好的复杂度平衡。

## 问题与动机
基于 Transformer 的医学图像分割方法虽能捕获长程依赖，但 patch tokenization 易破坏局部解剖空间连续性并引入二次计算复杂度；现有大核卷积网络又多局限于单尺度感受野，难以适配形态与尺度多变的器官及病灶。此外，传统 U-Net 的普通跳跃连接易因编解码语义差异引发特征错配，而在解码端叠加复杂注意或交互模块则会显著增加计算负担。

## 方法
LKMANet 采用全卷积编码器-解码器框架，核心包含三类模块：首先，编码器前 4 阶段以常规 CBR 块提取局部纹理，第 5 阶段嵌入多尺度大核注意力（MSLKA）模块，利用核尺寸为 {5, 9, 13} 的三分支 Inception 式结构并将各 k×k 深度卷积分解为 1×k 与 k×1 条带卷积，在保持空间连续性的前提下低成本建模多尺度长程上下文；其次，设计相邻双轴跳跃连接，仅聚合相邻编码阶段的分辨率对齐特征以利用更强的局部语义一致性，并结合水平与垂直解耦的 1D 池化及轻量 3×1/1×3 卷积构成双轴注意力（DAA）以突出前景区域；最后，构建概率加权解码器，利用后 4 个解码阶段的辅助 Dice 监督生成中间类别概率图，通过掩码滤波增强（MFE）头对提纯后的类别特征做 Hadamard 加权并以残差方式融合，在不引入沉重解码块的情况下提升前景-背景判别力。

## 实验与结果
在 ACDC（心脏 MRI，3 类前景）、ACT-1K（腹部 CT，4 类器官）和 MMWHS（全心 CT，7 类结构）的 2D 轴向切片（1.0×1.0×1.0 mm³ 重采样、224×224 输入、全部模型从零训练且取 3 次随机种子均值）上，与 20 余种 CNN、Transformer、混合及 Mamba 模型对比，LKMANet 在三项基准均取得最高 mIoU 与 mDice：ACDC 达 88.93% mIoU 与 94.05% mDice（Table 1），ACT-1K 达 77.98% mIoU 与 86.03% mDice（Table 2），MMWHS 达 78.59% mIoU 与 87.60% mDice（Table 3），并在 ACDC 验证集 100 张抽样切片的 Wilcoxon 符号秩检验中显著优于所有对比基线（均值 0.8572，全部 p < 0.001，Table 4）。计算效率方面，LKMANet 为 37.84 GFLOPs，推理速度达 6.48 Img/s（快于 H2Former 的 5.10 Img/s），其中 DAA 在 512×14×14 特征图下仅耗 258.048K FLOPs（Table 8）；ACT-1K 消融（Table 5）表明，相较 UNet 基线（73.05% mIoU / 82.35% mDice），单独加入 MSLKA、相邻双轴跳连和 MFE 分别将 mIoU 提至 75.11%、76.01% 与 74.84%，全模块融合达 77.98%。与自适应预处理框架 nnU-NetV2 对比时，LKMANet 在 ACDC 的 mDice 略高（94.05% vs. 93.86%），而在 ACT-1K（86.03% vs. 91.96%）和 MMWHS（87.60% vs. 92.35%）上低于后者。

## 贡献与局限
本文提出了融合多尺度条带分解大核注意力（MSLKA）、相邻阶段双轴注意力跳连（DAA）与辅助概率引导残差增强解码头（MFE）的纯卷积医学图像分割网络 LKMANet，并通过跨器官/心脏多基准对比、统计显著性检验与多维度消融验证了各组件的互补价值。主要局限在于：框架仅面向 2D 轴向切片，尚未显式利用 3D 层间上下文；面对切片中占比极小、类别极度不平衡且与周围组织灰度接近的目标（如胰腺等）仍会出现欠分割；计算开销仍有轻量化与重参数化优化空间，且与 nnU-NetV2 的差距表明尚未控制和结合自适应预处理策略。

---
DOI: 10.1016/j.neunet.2026.109930
