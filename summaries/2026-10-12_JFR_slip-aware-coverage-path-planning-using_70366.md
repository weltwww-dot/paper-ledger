# Slip‐Aware Coverage Path Planning Using a Turning Feasibility Table for an Orchard Robot Sprayer 总结

## 基本信息
- **标题**: Slip‐Aware Coverage Path Planning Using a Turning Feasibility Table for an Orchard Robot Sprayer
- **作者**: Yoshitomo Yamasaki、Noboru Noguchi
- **期刊 / 会议**: Journal of Field Robotics 2026
- **发表**: 2026-10-12
- **日期来源**: Crossref published-online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1002/rob.70366 | 📄 [LOCAL_10.1002_rob.70366.pdf](papers/LOCAL_10.1002_rob.70366.pdf)
## 一句话概括
研究用考虑轮胎侧滑的转向可行性表为果园拖挂喷雾车规划覆盖路线，将转向失败后的恢复时间纳入路线优化。

## 问题与动机
果园地头狭窄，牵引式喷雾车通常需要向前转向。地面侧滑会使理论可行的路线在现场卡住，轻载和满载的转向表现也可能不同。

## 方法
作者从实测转弯数据估计前轮侧滑，用运动学模型和控制仿真评估连接两条作业行的可行性。用转向表生成可完成的访问顺序，再用模拟退火和 2-opt 优化空驶与转向失败后的恢复时间。

## 实验与结果
300 kg 和 700 kg 拖挂条件下，考虑侧滑的模型对最大偏差的估计误差较基线最多下降 65% 和 51%。规划实验中可行初始解比例由 4% 升至 13%，纳入恢复时间的评价下，总损失时间在论文对照方案中减少 19%。

## 贡献与局限
研究把现场转向约束与全局覆盖路线连接起来，并对侧滑模型开展了果园走行验证。路径收益来自论文所设规划工况，更陡或更湿滑地面上的适用性及实际连续喷施效果仍需核验。

---
DOI: 10.1002/rob.70366 | 📄 [LOCAL_10.1002_rob.70366.pdf](papers/LOCAL_10.1002_rob.70366.pdf)
