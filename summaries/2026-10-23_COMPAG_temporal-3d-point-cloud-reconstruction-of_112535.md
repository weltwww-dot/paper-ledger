# Temporal 3D point cloud reconstruction of tomato seedlings using L-SuperPoint-LightGlue 总结

## 基本信息
- **标题**: Temporal 3D point cloud reconstruction of tomato seedlings using L-SuperPoint-LightGlue
- **作者**: Luxu Tian、Xiangyuan Gao、Hanghang Li 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112535
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112535 | 📄 [LOCAL_10.1016_j.compag.2026.112535.pdf](papers/LOCAL_10.1016_j.compag.2026.112535.pdf)
## 一句话概括
研究构建番茄幼苗连续三维表型平台，用改进的特征匹配重建日尺度点云并提取生长性状。

## 问题与动机
人工量测效率有限且可能伤苗，二维图像难以完整描述空间形态。幼苗叶片纹理弱、结构相似，也使多视图重建容易错配。

## 方法
平台集成环境调控、自动灌溉和多视角拍摄，对两个品种各12株连续观测14天。在SuperPoint中加入关键点先验注意力，结合LightGlue、SfM和多视图立体重建，再去噪、对齐和标定尺度。

## 实验与结果
两个品种的平均重投影误差分别降至0.79和0.86像素，比SuperPoint-LightGlue降低11.2%和11.3%。点云株高与人工测量比较得到R²为0.994、RMSE为0.148 cm，重建耗时增加不足3%。

## 贡献与局限
工作提供了连续点云与非破坏性表型测量的整合方案。平台主要适用于受控环境下低于30 cm的植株，预设拍摄轨迹缺少自适应反馈，器官级性状与通量仍待扩展。

---
DOI: 10.1016/j.compag.2026.112535 | 📄 [LOCAL_10.1016_j.compag.2026.112535.pdf](papers/LOCAL_10.1016_j.compag.2026.112535.pdf)
