## 基本信息
- **标题**: Phase Consistency Prior Driven RGB-D Salient Object Detection
- **作者**: Jingyi Xu, Xin Deng, Minglang Qiao et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-01
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3729831
- **PDF**: [LOCAL_10.1109_tpami.2026.3729831.pdf](papers/LOCAL_10.1109_tpami.2026.3729831.pdf)
- **代码**: https://github.com/JingyiXu404/PUTNet

## 一句话概括
发现RGB-D输入与显著图之间的频域相位差服从拉普拉斯分布先验，构建物理可解释的相位一致性模型与深度展开网络PUTNet刷新RGB-D显著目标检测精度。

## 问题与动机
现有基于深度学习的RGB-D显著目标检测（SOD）主要依赖堆叠复杂黑盒特征提取与空间域融合模块，缺乏对输入RGB/深度模态与输出显著域之间内在跨模态统计规律的显式建模，既削弱了网络可解释性，也在低质量深度图和复杂背景下限制了检测性能与鲁棒性。

## 方法
作者通过频域统计分析发现，RGB及深度图像与显著图在傅里叶相位分量上的差异可由拉普拉斯分布良好近似，据此建立RGB-D-显著性相位一致性优化模型，并通过算法展开设计相位更新与变换网络（PUTNet）。网络由初始化模块（INM）、J=2个显著性相位更新模块（SPU，严格对应迭代求解步骤逐步更新显著相位）和相位到图像变换模块（PIT）组成；PIT采用三支路多尺度Swin Transformer骨干、带31×31大核卷积的LKC模块及掩码注意力机制，模拟全局相位到空间域显著图的重建并补偿缺失幅值信息。

## 实验与结果
在DUT-RGBD、LFSD、NJU2K、NLPR、ReDWeb、SIP、SSD、STERE、STEREO共9个基准上与VST、SwinNet、HIDANet、CATNet、RMFDNet、CPNet等10种SOTA方法对比。PUTNet在DUT-RGBD、LFSD、SIP、STERE和STEREO五个数据集的全部五项指标排名第一，其余四个数据集亦在3–4项指标夺冠；尤其在小目标与复杂背景突出的LFSD上达到Fβ=0.896、Fw=0.878、Eξ=0.927、Sm=0.899、MAE=0.047，MAE较次优CPNet（0.057）降低17.5%，替换Depth Anything V2和MiDaS伪深度时MAE降幅扩大至18.6%和23.0%；RTX 4090下单对图像推理耗时76.05 ms，在高斯与椒盐深度噪声下全程优于RGB单模态基线。

## 贡献与局限
揭示并利用了RGB-D与显著图间的拉普拉斯相位一致性先验，将频域统计建模与深度算法展开结合，构建了结构可解释且对深度噪声和单目伪深度强鲁棒的PUTNet架构。局限在于平衡RGB与深度贡献的正则系数采用全局固定优化，当深度图几乎完全失效或显著目标被前景遮挡（如树木遮挡建筑）时易出现细节缺失或不完整检测，且尚未覆盖未配对/未对齐RGB-D及极低光照场景。

---
DOI: 10.1109/tpami.2026.3729831
