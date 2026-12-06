## 基本信息
- **标题**: GAPrompt++: Multi-Granular Geometry-Aware Point Cloud Prompt for 3D Vision Model
- **作者**: Zixiang Ai, Zhenyu Cui, Yufei Guo et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-02
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3729984
- **PDF**: [LOCAL_10.1109_tpami.2026.3729984.pdf](papers/LOCAL_10.1109_tpami.2026.3729984.pdf)
- **代码**: https://github.com/PKU-OV3-LAB/GAPromptPlus

## 一句话概括
提出面向三维视觉模型的参数高效多粒度几何感知提示框架GAPrompt++，以不足2%可训练参数超越全量微调并支持跨模态迁移，同时构建GSModel60与uCO3D80新基准。

## 问题与动机
大型预训练三维点云模型全量微调计算与存储开销巨大，而现有三维参数高效微调（PEFT）及提示学习方法多局限于单尺度编码Token，忽视点云固有的不规则空间结构与从细粒度局部几何到粗粒度整体拓扑的多尺度语义，难以在特征层级中充分传播几何先验；同时ModelNet40、ScanObjectNN等传统基准已趋近饱和。

## 方法
作为前期会议版的拓展，GAPrompt++设计三大核心组件：点偏移提示器（Point Shift Prompter）从原始点云中提取多尺度（如(8,4,1)粒度表）几何特征以实现实例自适应几何微调；关键点提示器（Keypoint Prompter）自适应生成点级显式提示，突出局部几何显著性与表面细节；提示传播机制（Prompt Propagation）通过瓶颈非线性映射将多粒度几何线索注入浅至中层网络（1→6层），防止过平滑并结合最优传输视角解析其插值机制。此外，作者从3D高斯泼溅与多视图立体（SfM-MVS）重建中分别构建了更具真实伪影挑战的新基准GSModel60（1.4万样本、60类）与uCO3D80（80类）。

## 实验与结果
在ScanObjectNN、ModelNet40、GSModel60、uCO3D80分类、ShapeNetPart部件分割、S3DIS/ScanNet/NuScenes大场景语义分割及NuScenes室外3D目标检测上，基于PointGPT、Point-FEMAE、Point-PQAE、ReCon、Concerto、Utonia以及跨模态CLIP文本/DINOv3图像编码器开展评测。分类任务中GAPrompt++仅用1.9M（<2%）骨干微调参数在OBJ_BG、ModelNet40、GSModel60、uCO3D80上分别达99.31%、97.1%、92.55%和78.06%，超越Point-PQAE全量微调1.07%（PB_T50_RS）和0.99%（uCO3D80）；跨模态冻结CLIP文本分支在uCO3D80达77.54%（领先全量微调9.04%）；大场景分割仅约1.0M参数较PEFT基线提升0.2%–1.2% mIoU，NuScenes检测达66.8 mAP和70.6 NDS（超越GAPrompt +1.9 mAP/+2.4 NDS）。

## 贡献与局限
系统证明了显式多粒度几何提示可作为高效三维及跨模态适配接口，以极低参数量在物体级任务全面媲美或超越全量微调，并通过GSModel60和uCO3D80有效缓解了三维分类基准饱和问题。局限在于面对含10万级稠密点云的大规模室内外场景语义分割与3D检测任务，当前PEFT方法整体适配上限仍难以完全超越全量微调，有待进一步缩小大场景密集预测的性能差距。

---
DOI: 10.1109/tpami.2026.3729984
