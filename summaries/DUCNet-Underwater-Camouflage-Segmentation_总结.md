## 基本信息
- **标题**: Dual-Domain Edge Disentanglement and Structural Rectification for Underwater Camouflaged Object Segmentation
- **作者**: Ruixue Wang, Zhiying Jiang, Xinyu Zhao et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-26
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109966
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109966.pdf](papers/LOCAL_10.1016_j.neunet.2026.109966.pdf)

## 一句话概括
提出 DUCNet，以结构校正和空间频率双域边缘解耦改善水下伪装目标分割，兼顾目标完整性与清晰轮廓。

## 问题与动机
遮挡破坏语义连续性，前景与背景的高度相似性模糊边界，极端尺度变化又分别造成小目标漏检和大目标局部过激活。纯空间融合难以抵御水下散射干扰，孤立增强高频信息也可能丢失整体语义。

## 方法
用 Haar wavelet downsampling 保留低频与水平、垂直、对角高频信息，并通过 CSR 融合相邻层特征，将高层语义向低层传递以补偿遮挡造成的信息缺失。RFA 及其中的 SED 联合局部细节、大感受野结构和频谱响应进行边缘解耦与聚合，减少尺度变化和背景干扰引发的轮廓断裂。

## 实验与结果
在 MAS3K、RMAS、UFO120 等水下分割数据上，与 SENet、SAENet、SDRNet、MCRNet 等比较，并开展独立 UCS 数据集的跨域评测。三公开数据集联合训练后不在 UCS 微调，DUCNet 取得 mIoU 0.743、加权 Fβ 0.818、MAE 0.028，但 MCRNet 的 Sα 略好，说明优势主要体现于区域重合、加权前景质量与像素误差。

## 贡献与局限
将保留频带信息的下采样、上下文结构校正和空间频率边缘聚合结合，针对遮挡、同质背景和尺度退化提供互补处理机制。极低对比度及高浑浊水域仍有分割失败，现有数据覆盖有限，多分支与频域运算也带来额外计算成本。

---
DOI: 10.1016/j.neunet.2026.109966
