# Harvesting sequence optimization for clustered strawberries using a fruit-level harvesting difficulty score 总结

## 基本信息
- **标题**: Harvesting sequence optimization for clustered strawberries using a fruit-level harvesting difficulty score
- **作者**: Lin Yang、Shimin Hu、Meili Sun 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112449
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112449 | 📄 [LOCAL_10.1016_j.compag.2026.112449.pdf](papers/LOCAL_10.1016_j.compag.2026.112449.pdf)
## 一句话概括
研究将单果采摘难度动态纳入草莓簇的采摘顺序优化，使机器人优先处理更容易接近的目标。

## 问题与动机
仅缩短机械臂移动距离，未必能解决果簇中的遮挡和拥挤。摘除一个果实又会改变其余果实的可达性，因此需要随采摘过程更新难度。

## 方法
以密度、遮挡、成熟度、果柄与位置构建难度评分，利用分割模型和卷积回归网络预测。每次虚拟移除果实后更新剩余目标评分，以遗传算法或模拟退火求解距离与难度的加权目标。

## 实验与结果
九个室内仿真果簇场景中，遗传算法平均难度为0.197，低于TSP的0.235，校正后差异显著。其失败率为19.11%，TSP为26.67%，但各方法失败概率的总体差异未达统计显著。

## 贡献与局限
贡献是同时考虑动态视觉可采性和机械臂移动代价，优化采摘顺序。机器人验证使用人工草莓，且计算耗时增加。自然植株形变及真实温室效果仍需检验。

---
DOI: 10.1016/j.compag.2026.112449 | 📄 [LOCAL_10.1016_j.compag.2026.112449.pdf](papers/LOCAL_10.1016_j.compag.2026.112449.pdf)
