# RGB-D perception for selective harvesting of field-grown green asparagus with dual-path detection and point-cloud-free measurement 总结

## 基本信息
- **标题**: RGB-D perception for selective harvesting of field-grown green asparagus with dual-path detection and point-cloud-free measurement
- **作者**: Dongyu Liu、Yuzhen Lu
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112652
- **发表**: 2026-11-20
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112652 | 📄 [LOCAL_10.1016_j.compag.2026.112652.pdf](papers/LOCAL_10.1016_j.compag.2026.112652.pdf)
## 一句话概括
提出双路 RGB-D 检测与免点云几何测量的绿芦笋感知流程，mAP50 达80.68%，并在正确检出样本上获得86.5%的采收资格分类准确率。

## 问题与动机
露地绿芦笋选择性采收既要发现笋茎，也要判断长度、直径并定位基部；杂草遮挡、光照和细长形态使这些环节都较困难。既有方案常先独立执行 RGB 检测，再生成点云测量，深度几何未帮助前端检测，后端又增加计算量，因此需要贯通检测、尺寸与采收点估计的高效流程。

## 方法
用 Azure Kinect ToF 相机采集对齐 RGB-D 图像，以预训练 YOLOv12s 处理 RGB，并增加轻量 Depth Encoder，通过 ConcatFusion 在 C3、C4 尺度注入深度特征。测量端直接在深度 ROI 中自适应分割前景、骨架化并过滤地面延伸伪影，再定位笋尖和基点，以中心线弧长积分估长、垂直截面扫描估径，最后联合长度、直径和定位条件判断可采性，全程不构建完整点云。

## 实验与结果
2024和2025年5月至6月初在美国密歇根州 Holt 与 Hart 两个 Michigan State University 研究站采集露地图像，分别296幅和1,624幅；对应实测数据包括2024年158图的1,003根笋，以及2025年906图的2,725根笋。双路模型 mAP50 为80.68%，较 RGB 基线提高4.9个百分点。正确检出样本上长度 MAE 为2.64厘米、直径 MAE 为2.82毫米、基点平均定位误差2.20厘米；联合可采性准确率86.5%，可采笋召回率89.9%。检测耗时8.7毫秒/图、测量9.5毫秒/笋，后者约为既有点云流程的三分之一，测量覆盖率由60.4%提高至99.7%。

## 贡献与局限
贡献是将深度参与的检测和免点云尺寸测量统一，并把直径加入采收判据，为末端执行器设计提供误差与速度依据。尺寸和可采性指标以正确检出为条件，不能代表包含漏检的端到端收获率；研究也未集成执行器或进行闭环采收。强遮挡尤其影响直径，地理和品种覆盖有限，平台移动时仍需跨帧身份跟踪，多地点多季节及实际采收回收率还需验证。

---
DOI: 10.1016/j.compag.2026.112652 | 📄 [LOCAL_10.1016_j.compag.2026.112652.pdf](papers/LOCAL_10.1016_j.compag.2026.112652.pdf)
