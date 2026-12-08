## 基本信息
- **标题**: WheatScoper: A lightweight organ-based framework for multi-view wheat phenotyping using time-series RGB images
- **作者**: Haotian Deng, Xiaomiao Tian, Yufeng Zhang et al.
- **期刊 / 会议**: ISPRS Journal of Photogrammetry and Remote Sensing 2026
- **发表**: 2026-09-10
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.isprsjprs.2026.08.039
- **PDF**: [OA_10.1016_j.isprsjprs.2026.08.039.pdf](papers/OA_10.1016_j.isprsjprs.2026.08.039.pdf)
- **代码**: https://github.com/anthpot/WheatScoper

## 一句话概括
构建涵盖半自动标注 SAGA、轻量混合状态空间分割网络 WheatScopeNet 与 41 项多视角时序表型指标的田间小麦全流程表型平台 WheatScoper。

## 问题与动机
大田小麦生育期动态表型解析需要从海量固定相机高分辨率 RGB 影像中精准分离麦穗与叶片，但密集交叠冠层的人工像素级标注极其耗时，现有重型分割网络难以兼顾细粒度边缘精度与高通量推理效率，且缺乏将多视角时序图像性状与最终产量及籽粒性状系统关联的端到端工具。

## 方法
作者在河北鸡泽布设 97 台固定相机采集 44 个小麦品种的 46,564 张逐小时 RGB 影像，提出三阶段 WheatScoper 框架：首先设计基于 DINOv3 块特征、PCA+KMeans 聚类、冠层垂直几何先验及可选 ISAT-SAM 精修的半自动标注流程 SAGA；其次设计仅 4.321M 参数与 51.93G FLOPs 的 WheatScopeNet，通过并行混合空间模块（PHS：3×3/5×5 深度卷积 + 四方向 SS2D 状态空间模型 + SimpleFusionGate）与 SCAB/LightCSF/SE 跨尺度桥接提取多尺度穗叶特征；最后提取纹理、结构、持绿衰黄与源库关系 4 大类共 41 项图像性状（I-traits）并封装为 Docker 化 Web 平台。

## 实验与结果
SAGA 将单图人工标注耗时缩短 7.6 倍（由 32.5±8.7 min 降至 4.3±1.7 min，仅 8.5% 需 ISAT-SAM 精修），分割一致性达 mIoU=0.857（手工标注为 0.849）。在按小区严格分组的 2048×2048 测试集（2,011/574/289 划分）上，WheatScopeNet 达到 mIoU=0.869（背景 0.855、麦穗 0.902、叶片 0.851）、mDice=0.930、PA=0.932 及 12.00 FPS，超越 DeepLabV3（mIoU 0.854、65.74M 参数、4317G FLOPs）、MaskFormer、UPerNet、UNet-FCN、SegFormer 与 MobileNetV3-LRASPP。品种级留一交叉验证岭回归预测 8 项农艺性状的 R² 介于 0.477–0.697（粒宽 0.697、粒面积 0.650、千粒重 0.632、产量 0.514，多数 rRMSE≤4.0%），且上侧视角绿叶-穗面积比（GPAR）与产量显著相关而顶视角较弱。

## 贡献与局限
贡献在于将基础模型辅助降本标注、轻量混合卷积-Mamba 高分辨率分割与多视角动态表型-产量建模整合为开源可部署系统，证明侧视成像在小麦产量表型解析中的关键价值。局限在于试验仅覆盖单一地点（河北鸡泽）与单个 2025 生长季，模型针对小麦定制需重新训练才能迁移至其他作物，且 Web 平台的异步 GPU 锁机制在高并发场景下存在吞吐瓶颈。

---
DOI: 10.1016/j.isprsjprs.2026.08.039
