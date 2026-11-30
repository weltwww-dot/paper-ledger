# SADR-VSS: A Scene-Adaptive Dynamic Routing Visual State Space Block for lightweight agricultural object detection 总结

## 基本信息
- **标题**: SADR-VSS: A Scene-Adaptive Dynamic Routing Visual State Space Block for lightweight agricultural object detection
- **作者**: Yushuo Hu、Qiang Wang
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112493
- **发表**: 2026-10-12
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112493 | 📄 [LOCAL_10.1016_j.compag.2026.112493.pdf](papers/LOCAL_10.1016_j.compag.2026.112493.pdf)
## 一句话概括
研究提出场景自适应的卷积与状态空间融合模块，改善轻量农业目标检测。

## 问题与动机
田间光照变化、遮挡与尺度差异使轻量检测器容易漏失目标。固定特征融合难以同时兼顾局部纹理与远距离上下文。

## 方法
在YOLO11较深层引入SADR-VSS，以全局变化、局部变化、边缘和对比度生成空间权重。软路由融合深度卷积与视觉状态空间分支，并用四类作物的6920幅图像开展比较与消融。

## 实验与结果
报告的mAP50–95为0.8076，计算量为6.39 GFLOPs。Jetson Orin NX经TensorRT FP16优化后达到77.27帧/秒，原生推理吞吐则低于部分卷积检测器。

## 贡献与局限
该模块提供了按区域协调局部与全局表示的方案，并验证边缘部署可行性。类别样本不均衡、手工场景描述及有限场景覆盖仍限制泛化。

---
DOI: 10.1016/j.compag.2026.112493 | 📄 [LOCAL_10.1016_j.compag.2026.112493.pdf](papers/LOCAL_10.1016_j.compag.2026.112493.pdf)
