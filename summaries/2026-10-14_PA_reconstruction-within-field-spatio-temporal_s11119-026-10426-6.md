# Reconstruction of within-field spatio-temporal variability from fixed and on-board proximal sensors: application to simulated leaf area data in viticulture 总结

## 基本信息
- **标题**: Reconstruction of within-field spatio-temporal variability from fixed and on-board proximal sensors: application to simulated leaf area data in viticulture
- **作者**: Vu Hoang Ha Pham、Florian Rançon、Jean-Pierre Da Costa
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号162
- **发表**: 2026-10-14
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10426-6 | 📄 [LOCAL_10.1007_s11119-026-10426-6.pdf](papers/LOCAL_10.1007_s11119-026-10426-6.pdf)
## 一句话概括
本文用虚拟葡萄园比较固定传感器时间序列与车载传感器空间图的融合重建，发现时空克里金和广义加性模型较能恢复田内结构，复杂物候异质性下 GAM 更灵活。

## 问题与动机
固定相机能持续观察少数葡萄植株，移动相机能覆盖全田却难以高频采集，两类设备各自留下时间或空间缺口。研究关注怎样用有限采样联合恢复叶面积的时空变化，以及增加固定传感器还是增加空间扫描更有价值，从而为精准葡萄园监测配置提供依据。

## 方法
构建包含物候进程、环境空间变异、植株差异及测量误差的逐日叶面积数据立方体，模拟固定 Vinelapse 与移动 Proxicam 的采集方式。设置物候一致和分区物候不同的两类地块，比较时空反距离加权 STIDW、时空克里金 STK 和广义加性模型 GAM，并改变固定点数量、位置及空间图获取次数，以 RMSPE 和重建地图检查效果。

## 实验与结果
虚拟葡萄园含 100 行、每行 73 株，共 7300 株，生成 4—10 月逐日数据，主要重建评价集中于变化较大的 4—7 月。异质地块设置四种物候区域，其中一个区域延迟 7 天。STK 和 GAM 能恢复空间结构，GAM 在复杂地块更有优势；增加空间图通常比增加固定点更能改善重建。正文给出的实用配置示例为 4—7 月每月一次扫描，并按地块复杂程度配置约每公顷 3 或 9 个固定传感器。

## 贡献与局限
本文把传感器配置与时空融合放进可重复的模拟框架，说明稀疏连续观测与低频全田观测具有互补性。结论来自合成数据，未完整包含缺株、修剪、病虫害、极端天气或设备故障；RMSPE 也不足以表征管理分区的农学价值。作者计划用真实葡萄园数据及空间评价指标验证，正文与摘要对复杂地块传感器密度的表述略有差异，因此采样配置应视为模拟条件下的示例。

---
DOI: 10.1007/s11119-026-10426-6 | 📄 [LOCAL_10.1007_s11119-026-10426-6.pdf](papers/LOCAL_10.1007_s11119-026-10426-6.pdf)
