# Improving greenhouse fruit-production control by integrating reinforcement learning into short-horizon model predictive control 总结

## 基本信息
- **标题**: Improving greenhouse fruit-production control by integrating reinforcement learning into short-horizon model predictive control
- **作者**: B. van Laatum、S. Msaad、E.J. van Henten 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112501
- **发表**: 2026-10-07
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112501 | 📄 [COMPAG_2026_improving-greenhouse-fruit-production-control-by_112501.pdf](papers/COMPAG_2026_improving-greenhouse-fruit-production-control-by_112501.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
研究把强化学习轨迹引入短时域MPC，改善温室番茄生产的经济控制。

## 问题与动机
当前投入与果实收益存在时间延迟，一小时预测窗口容易使控制短视。延长非线性MPC时域计算昂贵，而强化学习面对未见天气又可能产生约束违反。

## 方法
由强化学习滚动轨迹构造终端区域与终端代价，供一小时MPC优化。再比较学习轨迹与优化轨迹的目标值，执行较优者的首个动作，在GreenLight模型中进行天气留出评估和消融。

## 实验与结果
在25条训练未见天气轨迹上，闭环累计目标较独立强化学习提高52.2%，较同窗口MPC提高79.9%。相较强化学习，果实收入相当，同时降低供暖和照明成本及湿度惩罚。

## 贡献与局限
轨迹选择让短期优化利用学习获得的较长期经济信息。结果仍基于单日模拟、完整状态与完美天气信息，完整生产周期和实际温室中的稳健性尚未验证。

---
DOI: 10.1016/j.compag.2026.112501 | 📄 [COMPAG_2026_improving-greenhouse-fruit-production-control-by_112501.pdf](papers/COMPAG_2026_improving-greenhouse-fruit-production-control-by_112501.pdf)
