## 基本信息
- **标题**: WFCT-Mamba: a wavelet frequency-domain enhanced mamba with cross-temporal interaction for remote sensing change detection
- **作者**: Weizhi Wang, Jianfei Zhang
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-12-04
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109978
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109978.pdf](papers/LOCAL_10.1016_j.neunet.2026.109978.pdf)

## 一句话概括
提出结合小波频域调制 Mamba、跨时相协同门控与全局语义原型监督的遥感变化检测网络 WFCT-Mamba。

## 问题与动机
高分辨率遥感变化检测中，CNN 受局部感受野限制难以建模长程依赖，Transformer 则受二次注意力复杂度制约；近期基于状态空间模型的视觉 Mamba 虽以线性复杂度实现全局建模，但在连续序列扫描中易平滑丢失高频边缘细节，且双时相直接融合易受光照与季节伪变化干扰。

## 方法
WFCT-Mamba 以共享权重的 MobileNetV2-FPN 提取双时相多尺度特征，并集成四项核心模块：跨时相协同门控（CTCG）通过双时相互导门控与差分/相加双支路实现特征对齐与伪变化抑制；深度语义提示（DSP）将高层语义权重投射至浅层特征图；小波频域调制 Mamba（WFM-Mamba）在状态空间扫描前利用离散小波变换解耦高低频子带，并结合门控与残差分支显式保留边界高频细节；全局语义原型监督（GSPS）利用预测正确像素构建纯净全局原型，结合边界监督损失与边界原型对比损失强化边缘像素判别。

## 实验与结果
在 LEVIR-CD 与 WHU-CD 两个高分辨率遥感变化检测基准上与 11 种主流 CNN（SNUNet、Mobile-CDNet、A2Net、DDPM-CD）、Transformer（BIT、ChangeFormer、IDET、ELGC-Net）和 Mamba（ChangeMamba、CDMamba、LGMM-Net）方法对比。WFCT-Mamba 在 LEVIR-CD 上 F1 达 92.29%、IoU 达 85.67%、Recall 91.34%、Precision 93.26%（均列第一，F1 较 LGMM-Net 提升 0.55%）；在 WHU-CD 上 F1 达 94.68%、IoU 达 89.90%、Recall 93.97%；边界指标方面 LEVIR-CD/WHU-CD 的 bF1 达 81.56%/84.92%、HD95 降至 3.82/3.12 像素，同时模型仅 4.21 M 参数与 20.45 G FLOPs（推理时延 23.46 ms，显存 215 MB）。

## 贡献与局限
该工作将小波频域解耦深度耦合进状态空间模型门控路径，并在轻量化参数与计算开销下兼顾了变化区域整体一致性、边缘拟合精度与伪变化抑制。局限在于模型仍完全依赖有监督数据驱动范式，尚未显式嵌入物理机理或几何拓扑约束，也未探索弱监督/自监督设定以降低对高成本像素级标注的依赖。

---
DOI: 10.1016/j.neunet.2026.109978
