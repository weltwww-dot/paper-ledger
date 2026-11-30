# Semantic-spatial synergy feature pyramid network for dense tiny object detection from UAV images 总结

## 基本信息
- **标题**: Semantic-spatial synergy feature pyramid network for dense tiny object detection from UAV images
- **作者**: Zeyuan Liu、He Huang、Kaibing Zhang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-13
- **日期来源**: Available online 13 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109743 | 📄 [LOCAL_10.1016_j.neunet.2026.109743.pdf](papers/LOCAL_10.1016_j.neunet.2026.109743.pdf)
## 一句话概括
S3-FPN 以分离的语义/空间增强路径改善无人机密集微小目标检测。

## 问题与动机
微小目标像素少、分布密集,常规特征金字塔在深层融合时会削弱定位所需的空间细节。

## 方法
通道交互压缩减少成本,自顶向下语义分支与自底向上空间分支互补,分层卷积核交互聚合多尺度信息,再按层融合分类与定位。

## 实验与结果
在 TinyPerson、VisDrone、DOTA-v1.0 和 HIT-UAV 上比较特征金字塔模型,检验 S3-FPN 及轻量版本的检测与效率表现。

## 贡献与局限
针对空间细节损失重构金字塔;极密集区域的个体特征仍难区分,作者提出后续探索对比学习和知识蒸馏。

---
DOI: 10.1016/j.neunet.2026.109743 | 📄 [LOCAL_10.1016_j.neunet.2026.109743.pdf](papers/LOCAL_10.1016_j.neunet.2026.109743.pdf)
