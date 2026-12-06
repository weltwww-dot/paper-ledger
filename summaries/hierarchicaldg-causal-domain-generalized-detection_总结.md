## 基本信息
- **标题**: Cross-Modality Causal-Aware Hierarchical Representation Learning for Domain Generalized Object Detection
- **作者**: Yajing Liu, Zhiyuan Liu, Xiyao Liu et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-15
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3733780
- **PDF**: [LOCAL_10.1109_tpami.2026.3733780.pdf](papers/LOCAL_10.1109_tpami.2026.3733780.pdf)

## 一句话概括
提出跨模态因果感知层级表征学习框架 HierarchicalDG，在训练期蒸馏视觉-语言与分割先验并在测试期实现零模态鸿沟的域泛化目标检测。

## 问题与动机
基于视觉-语言模型（VLM）的域泛化目标检测（DGOD）虽能借助跨模态先验缓解域偏移，但现有相关性驱动的对齐范式存在两大缺陷：一是测试期直接比对视觉区域特征与文本原型会引入显著的跨模态鸿沟；二是单文本类别嵌入对多姿态、多风格的视觉实例存在多对一表征偏差，易将背景风格等伪相关混入检测特征。

## 方法
HierarchicalDG 构建跨模态因果感知层级表征图，包含三大模块：首先，通用知识迁移（GKT）在场景级（借助离线 SAM 物体掩码执行多尺度 Dice 注意力蒸馏）与目标级（按文本相似度重加权的多视角 MSE 蒸馏）双重精炼冻结 CLIP 视觉特征；其次，因果原型学习（CPL）将 80 组文本模板的平均嵌入作为因果干预 do(P^C = T^C)，驱动每类优化 K=10 个带共享视觉锚点与可学习偏置的视觉子原型，联合表征、类间 Wasserstein 距离及类内多样性损失抑制伪相关；最后，原型交叉注意力（PCA）分类器在推理期完全脱离文本分支与 VLM/SAM 编码器，实现无模态鸿沟的高速检测。

## 实验与结果
在 5 大 DGOD 基准（覆盖 12 个目标域）上与 SECoT、OA-DG、MAD、SRCD 等 17 种基线对比。在 Diverse Weather 基准四个天气目标域上取得 47.2%/41.4%/25.8%/42.3% mAP50（分别超越 SECoT 5.2/2.2/1.3/1.7 个百分点）；在 Real-to-Artistic 的 Clipart/Comic/Watercolor 上达到 41.8%/36.7%/58.9%（超 SECoT 1.6/1.5/3.5%）；在 Cityscapes-C 腐败基准达 23.9% mPC 与 56.4% rPC（超 OA-DG 2.1%/6.2%）；在 Cross-Camera BDD100K 达 33.1% mAP50（超 MAD 5.1%）；在 Sim-to-Real 的 Cityscapes/BDD100K/KITTI 上达 51.1%/38.8%/64.9% AP50（超 SRCD 8.1/7.2/4.5%）；较 Faster R-CNN 基线平均提升 13.6% mAP50，域分类准确率由 83.6% 降至 38.9%，且推理速度达 44.6 FPS（接近基线 46.5 FPS）。

## 贡献与局限
本文通过因果干预视觉子原型与层级蒸馏，在几乎不增加推理延迟的条件下消除了 VLM 辅助域泛化检测中的模态鸿沟与风格伪相关，在多类跨域检测基准上全面刷新最优表现。局限在于训练阶段需运行冻结 VLM 前向计算（516.23 GFLOPs）并预先生成离线 SAM 物体掩码（耗时 134.7 秒），训练准备成本相对较高。

---
DOI: 10.1109/tpami.2026.3733780
