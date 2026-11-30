# YOLOv8-MST: a lightweight and efficient real-time detection and counting deep learning algorithm for double-grain peanut seeding 总结

## 基本信息
- **标题**: YOLOv8-MST: a lightweight and efficient real-time detection and counting deep learning algorithm for double-grain peanut seeding
- **作者**: Baogang Li、Enxi Liu、Yijia Chen 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112481
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112481 | 📄 [LOCAL_10.1016_j.compag.2026.112481.pdf](papers/LOCAL_10.1016_j.compag.2026.112481.pdf)
## 一句话概括
研究提出YOLOv8-MST，将轻量视觉检测与跨帧跟踪结合，在线识别花生双粒穴播的粒数、损伤及播种状态。

## 问题与动机
封闭高速排种器难以人工连续检查，光电传感器也难区分每穴粒数和种子损伤。常规视觉模型计算量较大，限制低成本边缘设备上的实时监测。

## 方法
以MobileNetV3替换YOLOv8s骨干，加入无参数SimAM注意力与Focal_GIoU回归损失。再用卡尔曼滤波和匈牙利匹配关联跨帧目标，减少重复计数。11130张排种图像按视频场次划分。

## 实验与结果
测试集召回率为95.4%，F1为88.9%，分别高于基线的90.4%和84.2%。模型参数量为3.88M，在树莓派5上达到15.7 FPS，支持双粒穴播质量在线监测。

## 贡献与局限
方案兼顾种子粒数、损伤识别与低成本部署，拓展了播种质量监测维度。高速运动模糊与严重重叠仍会降低性能，单一品种、排种器及单次训练限制了泛化证据。

---
DOI: 10.1016/j.compag.2026.112481 | 📄 [LOCAL_10.1016_j.compag.2026.112481.pdf](papers/LOCAL_10.1016_j.compag.2026.112481.pdf)
