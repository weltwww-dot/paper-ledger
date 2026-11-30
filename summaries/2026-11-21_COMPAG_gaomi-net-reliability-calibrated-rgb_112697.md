# GAOMI-Net: Reliability-calibrated RGB-D instance segmentation with drivable-region structural diagnosis for agricultural unmanned platforms 总结

## 基本信息
- **标题**: GAOMI-Net: Reliability-calibrated RGB-D instance segmentation with drivable-region structural diagnosis for agricultural unmanned platforms
- **作者**: Delin Qu、Jing Jin、Yi Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112697
- **发表**: 2026-11-21
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112697 | 📄 [LOCAL_10.1016_j.compag.2026.112697.pdf](papers/LOCAL_10.1016_j.compag.2026.112697.pdf)
## 一句话概括
GAOMI-Net 以可靠性校准的 RGB-D 交互提升农业平台实例分割，并用参考标注驱动的可行驶区结构分数诊断走廊质量；增强模型在固定测试集达到0.513掩膜 mAP，并在 Jetson AGX Orin 达到31.28 FPS感知吞吐。

## 问题与动机
农田遮挡、光照变化和局部深度无效会使直接 RGB-D 融合传播不可靠几何信息，土壤与可行驶区的弱边界又增加分割难度。仅用区域重叠指标还可能漏掉走廊偏移、断裂与侵入作物等结构错误，因此需要同时控制模态可靠性并诊断行驶区域结构。

## 方法
GAOMI-Net 将非对称 RGB-D 结构融合（ARSF）、模态可靠性引导（MRG）、深度自适应空间先验（DAW-SP）及训练阶段边界一致性损失（BCA-Loss）串联，保留 RGB 主承载并调节深度信息进入。推理后以 NPSdrv 对聚合可行驶掩膜的面积、边界方向、逐行走廊一致性、连通性和加权侵入作参考式结构诊断，另做模态退化、错位、缺失与边缘部署评估。

## 实验与结果
AUP-RGBD-IS 包含玉米和大豆场景的5000对对齐 RGB-D 图像，按3500/500/1000划分训练、验证、测试，标注作物、土壤、可行驶和不可达四类。增强模型掩膜 mAP@0.50:0.95=0.513，比容量匹配直接融合 F3-CM 高0.032，NPSdrv=0.806。独立500样本困难集与优化数据无序列、田块和日期重叠，结果为0.462 mAP和0.764 NPSdrv。模型4.73 M参数，在 Jetson AGX Orin TensorRT FP16 上感知模块吞吐31.28 FPS。

## 贡献与局限
贡献是将局部深度可靠性、边界训练与行驶结构诊断统一，并结合独立困难样本和嵌入式测试提供证据。主协议仍为帧级划分，跨地区、季节、作物和传感器迁移尚未验证；困难集采用配额抽样，不代表自然部署分布。NPSdrv 需要参考标注、受透视影响，不能作为在线安全保证；吞吐只覆盖预处理、推理、NMS及掩膜重建，尚缺导航闭环和整机端到端验证，完整数据与部分源码访问也受机构限制。

---
DOI: 10.1016/j.compag.2026.112697 | 📄 [LOCAL_10.1016_j.compag.2026.112697.pdf](papers/LOCAL_10.1016_j.compag.2026.112697.pdf)
