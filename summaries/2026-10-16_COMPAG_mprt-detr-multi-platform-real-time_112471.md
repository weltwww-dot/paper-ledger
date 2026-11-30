# MPRT-DETR: multi-platform real-time rice panicle detection and counting based on the transformer method and complex field imagery 总结

## 基本信息
- **标题**: MPRT-DETR: multi-platform real-time rice panicle detection and counting based on the transformer method and complex field imagery
- **作者**: Jianshuang Wu、Lei Zhang、Xiaolei Qiu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112471
- **发表**: 2026-10-16
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112471 | 📄 [LOCAL_10.1016_j.compag.2026.112471.pdf](papers/LOCAL_10.1016_j.compag.2026.112471.pdf)
## 一句话概括
研究面向近地与无人机田间影像构建MPRT-DETR，通过光照特征增强、多尺度融合和查询容量分配实现稻穗检测计数。

## 问题与动机
抽穗至成熟期间稻穗形态、遮挡和背景对比不断变化，近地与空中影像又存在尺度差异，通用检测器难以稳定处理这些田间条件。

## 方法
整合江苏两地多品种、多生育期影像，将9630张有效图像划分训练验证测试集，并以另3450张独立地块和飞行任务影像补充评估。在RT-DETR上组合FEM、FasterANet、轻量双向融合和数量感知查询分配，与YOLO及DETR基线比较。

## 实验与结果
主测试集964张影像上，mAP50为89.06%、mAP50—95为61.29%。相对RT-DETR分别提高11.52和16.43个百分点，参数量减少22.30%。图像级计数决定系数0.9453、均方根误差16.2穗，RTX 4090上单图推理11.3毫秒。

## 贡献与局限
扩展了多平台、多生育期稻穗检测的评测覆盖，但主随机划分可能保留邻近裁块相关性，属于分布内基准。极端遮挡与异常穗型仍困难，部分严格定位指标未优于YOLO，边缘设备速度及地块产量关联尚未验证。

---
DOI: 10.1016/j.compag.2026.112471 | 📄 [LOCAL_10.1016_j.compag.2026.112471.pdf](papers/LOCAL_10.1016_j.compag.2026.112471.pdf)
