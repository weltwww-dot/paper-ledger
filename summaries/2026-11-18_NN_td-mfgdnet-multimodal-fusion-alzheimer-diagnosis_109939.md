# TD-MFGDNet: A task-driven framework for multimodal image fusion and semantic granule diagnosis of Alzheimer’s disease 总结

## 基本信息
- **标题**: TD-MFGDNet: A task-driven framework for multimodal image fusion and semantic granule diagnosis of Alzheimer’s disease
- **作者**: Shirui Liao、Qinghua Zhang、Yunlong Cheng 等
- **期刊 / 会议**: Neural Networks 2026
- **卷期 / 文章号**: 206，文章号109939
- **发表**: 2026-11-18
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109939

## 一句话概括
本文提出面向阿尔茨海默病诊断的任务驱动多模态医学图像融合与语义粒诊断框架 TD-MFGDNet，通过双频带小波融合、基于 Mamba 的语义粒跨切片建模以及诊断引导的融合损失重加权闭环，在严格受试者级划分下同时提升了 MRI-PET 融合质量与多阶段诊断精度。

## 问题与动机
结构 MRI 与功能 FDG-PET 在阿尔茨海默病（AD）早期识别中具有高度互补性，但现有多模态融合方法大多以通用视觉质量指标为导向或采用融合与分类解耦的两阶段流水线，导致融合目标与诊断目标失配，难以保留细微病理线索。此外，多视角多切片神经影像诊断中切片间存在显著长程关联与冗余噪声，而基于 Transformer 的全局序列建模受限于二次计算复杂度，不利于长切片序列的稳定聚合。

## 方法
TD-MFGDNet 采用两阶段训练策略（阶段一任务无关融合预训练 50 轮，阶段二联合优化 100 轮）并整合三大模块：首先，深度双频带小波融合网络 DDWF-Net 通过 Haar-DWT 分解 MRI 与 PET 的低频与高频子带，分别对 MRI 高频施加空间注意力残差块、对 PET 低频施加通道注意力残差块，经双路径跨模态交互与可学习门控重建融合图像 F；其次，诊断分支将三视角共 30 张配对切片拼接为 [M, P, F] 输入 ResNet18，对第 3 层特征实施软聚类形成每视角 G=16 个可学习语义粒（辅以中心多样性正则项 L_div）并预测各粒的模态偏好分数，随后由双扫描语义粒 Mamba（SG-Mamba，融合切片优先与跨切片同粒优先两条扫描路径）以线性复杂度聚合全局与局部诊断证据；最后，诊断引导反馈路径将 SG-Mamba 注意力得出的语义粒重要性、Top-5 软分配权重与模态偏好分数反投影回像素空间并截断梯度，构造平滑在 [0.25, 0.75] 内的模态偏好图 W，动态重加权阶段二的融合强度与多尺度 Sobel 梯度损失。

## 实验与结果
在 ADNI 数据集（899 名唯一受试者、2,948 次配对 MRI-PET 扫描，严格按受试者级划分为训练 2,081 / 验证 417 / 测试 450 次扫描，杜绝切片泄露）上进行系统评估。图像融合方面（对比 U2Fusion、IFCNN、SeAFusion、ReFusion、TDFusion、MLFuse、MMIF-INet 等 9 种基线），TD-MFGDNet 取得最优 MS_SSIM（0.8989）、PSNR（70.6821）、最低 MSE（0.0057）与最高 CC（0.9675）。诊断性能方面，对比 CGANC、IT、SaDE-RVFL、Inception-ResNet 与 TDFusion 五类代表性多模态管线，TD-MFGDNet 在三分类（CN/MCI/AD）取得最高 ACC 0.660、Macro-F1 0.652、AUC 0.809，在 AD vs CN 取得最高 ACC 0.872、F1 0.871、AUC 0.936，在 MCI vs CN 取得最高 F1 0.681 与 AUC 0.708（ACC 0.688 次于 IT 的 0.693），在 MCI vs AD 取得最高 ACC 0.829 与 F1 0.828（AUC 0.875）。消融实验验证去除诊断反馈（3 分类 ACC 降至 0.640）、L_div（0.627）、语义粒化（0.632）或 SG-Mamba（0.620）均会导致性能下降；在单张 A100 GPU 上每名受试者（30 切片）推理耗时 10.296 s（625.805 G FLOPs、22.495 M 参数），快于 IT（16.920 s）、Inception-ResNet（22.297 s）与 TDFusion（35.397 s）。

## 贡献与局限
主要贡献在于构建了显式图像融合与下游 AD 诊断之间的语义粒级闭环优化机制，将 Haar 小波双频跨模态融合、信息粒化表示与线性复杂度 SG-Mamba 跨切片聚合结合，在严格无泄露受试者级评测中兼顾了临床可视融合质量、可解释区域响应与综合诊断精度。其局限在于：MCI 与 CN 的早期细微鉴别性能仍有待提高，且尚未拓展至进展预测任务（如 pMCI/sMCI 区分）；固定的语义粒数量（G=16）在个体解剖差异显著或弥漫性病变下可能影响模态偏好图稳定性；此外，计算量与参数量高于部分轻量基线，且目前仅在单一 ADNI 队列上验证，缺乏独立多中心跨数据集泛化评估。

---
DOI: 10.1016/j.neunet.2026.109939
