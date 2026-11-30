# GNN-Bézier-RP: A joint path-planning method integrating graph neural networks and Bézier-curve obstacle avoidance for safflower picking with a parallel manipulator 总结

## 基本信息
- **标题**: GNN-Bézier-RP: A joint path-planning method integrating graph neural networks and Bézier-curve obstacle avoidance for safflower picking with a parallel manipulator
- **作者**: Menghao Li、Xiaorong Wang、Zihe Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112521
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112521 | 📄 [LOCAL_10.1016_j.compag.2026.112521.pdf](papers/LOCAL_10.1016_j.compag.2026.112521.pdf)
## 一句话概括
研究将图神经网络的采摘顺序规划与Bézier局部避障结合，为红花采摘并联机械臂生成可执行轨迹。

## 问题与动机
红花目标分布不规则，未成熟花球、枝叶及禁入区会干扰机械臂转移。仅优化访问顺序无法保证局部安全，直接连接目标也容易出现运动不连续。

## 方法
GNN编码目标与障碍的空间关系，LSTM指针解码器生成访问次序。对冲突轨迹优化三次Bézier控制点，并采用最小加加速度平滑，在仿真及20、30、40目标的实验室场景验证。

## 实验与结果
20目标场景中，优化后路径由751.60增至784.23 cm，执行时间却从38.40降至30.24 s。三种目标规模的无碰撞轨迹执行成功率分别为91.67%、88.89%和87.50%，体现绕行成本与执行效率的权衡。

## 贡献与局限
工作把全局访问顺序、局部绕障与轨迹平滑接成联合规划流程。成功率衡量轨迹访问完成情况。结果来自仿真和实验室，风扰、感知误差及田间形态变化尚待验证。

---
DOI: 10.1016/j.compag.2026.112521 | 📄 [LOCAL_10.1016_j.compag.2026.112521.pdf](papers/LOCAL_10.1016_j.compag.2026.112521.pdf)
