# Study on through-type operation path planning and navigation for male-parent rice transplanter based on low-altitude remote sensing 总结

## 基本信息
- **标题**: Study on through-type operation path planning and navigation for male-parent rice transplanter based on low-altitude remote sensing
- **作者**: Lipengcheng Wan、Yulei Pan、Yuhua Wu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号 112729
- **发表**: 2026-11-24
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112729 | 📄 [LOCAL_10.1016_j.compag.2026.112729.pdf](papers/LOCAL_10.1016_j.compag.2026.112729.pdf)
## 一句话概括
研究利用无人机田块制图与受约束路径优化，为母本先栽条件下的杂交稻父本贯通式插秧规划路线。

## 问题与动机
父本需插入既有母本间的预留行，转弯还必须兼顾行端补栽和连续性。传统地头掉头会留下待补区域，增加无效行程。

## 方法
改进SAM分割水田并生成地理地图，以两段Reeds–Shepp曲线连接直线补栽段形成DRS转向。遗传算法优化作物行访问顺序，再用北斗定位与纯追踪控制执行路线。

## 实验与结果
143张田块地图上，计划种植效率为4.97株/m，较Dubins转弯配默认顺序提高9.23%，该指标由路径和预设株距计算。独立单点实车试验的整体平均横向偏差为7.21 cm，DRS转弯段平均偏差为9.8 cm。

## 贡献与局限
贡献是将连续补栽约束显式融入转向与全局行序优化。当前适用较低父母本行比，未量测母本损伤，也未检测母本实际偏行，转弯误差与跨场景可靠性仍需验证。

---
DOI: 10.1016/j.compag.2026.112729 | 📄 [LOCAL_10.1016_j.compag.2026.112729.pdf](papers/LOCAL_10.1016_j.compag.2026.112729.pdf)
