# A compact mechanism-based vertical structural representation for UAV LiDAR detection of dead trees in citrus orchards 总结

## 基本信息
- **标题**: A compact mechanism-based vertical structural representation for UAV LiDAR detection of dead trees in citrus orchards
- **作者**: Wenhao Liu、Yiannis Ampatzidis、Benjamin Wilkinson
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112427
- **发表**: 2026-09-22
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112427 | 📄 [LOCAL_10.1016_j.compag.2026.112427.pdf](papers/LOCAL_10.1016_j.compag.2026.112427.pdf)
## 一句话概括
研究从无人机激光雷达回波的垂直分布识别柑橘枯死树，以少量结构特征保留可解释的判别信息。

## 问题与动机
果园补植与管理需要可靠的单树死亡监测。已有方法偏重光谱信号，对枯死后冠层三维结构的变化刻画不足。

## 方法
在三个柑橘地块、六种飞行高度下采集507株树的点云。将相对树高划为20层，提取回波重心、上下冠层分配和垂直再分布等六个特征，并以逻辑回归、随机森林及留一地块验证评估。

## 实验与结果
枯死树回波整体向下转移，四个核心单特征AUC为0.987—0.996。紧凑特征集交叉验证AUC约0.997，留一地块各表示的AUC为0.993—1.000。

## 贡献与局限
说明低维结构表示能够接近完整垂直剖面的分类表现，为单树监测提供依据。标签来自外观判定，不能诊断具体病原。早期衰退和跨地区适用性仍需验证。

---
DOI: 10.1016/j.compag.2026.112427 | 📄 [LOCAL_10.1016_j.compag.2026.112427.pdf](papers/LOCAL_10.1016_j.compag.2026.112427.pdf)
