# Autonomous in situ soil sensing with location and penetration depth control 总结

## 基本信息
- **标题**: Autonomous in situ soil sensing with location and penetration depth control
- **作者**: Yetong Yao、Youchun Ding、Yiwei Tian 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号 112744
- **发表**: 2026-11-27
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112744 | 📄 [LOCAL_10.1016_j.compag.2026.112744.pdf](papers/LOCAL_10.1016_j.compag.2026.112744.pdf)
## 一句话概括
研究将移动机器人定点停车与机械臂定深贯入联动，使田间多点土壤原位检测具有一致的空间测量条件。

## 问题与动机
目标点之间路线曲率不同，连续跟踪难以兼顾准确停车。土壤阻力变化又使探针入土深度不一，而深度本身会改变水分和电学参数读数。

## 方法
系统集成北斗RTK平台、协作机械臂与多参数探针。距离—曲率自适应MPC协调行驶和停车，机械臂利用内部关节力矩估算轴向力、结合末端位姿调节贯入速度与终止深度。

## 实验与结果
田间曲线段横向RMSE为3.71 cm，平均最大停车偏移为5.31 cm。50个检测点的自适应贯入终深误差MAE为0.207 cm，优于两种恒速策略，估计峰值轴向力均未超过设定载荷限制。

## 贡献与局限
贡献在于同时控制测量位置与深度，减少土壤多点测量条件差异。验证限于一处稻油轮作田，力估计主要经静态载荷标定，动态贯入校准与直接养分估计仍待开展。

---
DOI: 10.1016/j.compag.2026.112744 | 📄 [LOCAL_10.1016_j.compag.2026.112744.pdf](papers/LOCAL_10.1016_j.compag.2026.112744.pdf)
