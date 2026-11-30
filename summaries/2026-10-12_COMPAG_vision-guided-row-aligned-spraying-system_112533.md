# Vision-guided row-aligned spraying system for soybean seedlings using an improved YOLO11s-seg model 总结

## 基本信息
- **标题**: Vision-guided row-aligned spraying system for soybean seedlings using an improved YOLO11s-seg model
- **作者**: Zishang Yang、Lele Wang、Jiawei Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112533
- **发表**: 2026-10-12
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112533
- **PDF**: [COMPAG_2026_public_j.compag.2026.112533.pdf](papers/COMPAG_2026_public_j.compag.2026.112533.pdf)

## 一句话概括
改进的 YOLO11s-seg 识别大豆苗行，识别结果实时驱动喷带横向调节，使喷带在田间对准冠层。

## 问题与动机
苗期大豆行在复杂背景下容易被误分，车辆行进中的侧向偏移也会使带状喷施离开目标。研究把苗行感知与执行机构连接起来，检验在线对行是否稳定。

## 方法
作者改进实例分割的多尺度特征、注意力和损失函数。再对掩膜采样、做逆透视变换并聚类拟合苗行，将估计的横向位置送入有位移反馈的闭环控制器。

## 实验与结果
跨年份自建数据上，掩膜 mAP50 为 92.61%，较 YOLO11s-seg 高 5.20 个百分点。动态清水试验中，车速为 2–5 km/h 时平均横向偏差为 8.93–23.75 mm。

## 贡献与局限
论文验证了从视觉到喷带执行器的闭环对行。试验用清水检验几何对准，实际药剂沉积、药效和按株变量用量仍需专项测试。

---
DOI: 10.1016/j.compag.2026.112533 | 📄 [COMPAG_2026_public_j.compag.2026.112533.pdf](papers/COMPAG_2026_public_j.compag.2026.112533.pdf)
