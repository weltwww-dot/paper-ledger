# Transfer learning-based safe Q-learning for discrete-time nonlinear systems with asymmetric state constraints 总结

## 基本信息
- **标题**: Transfer learning-based safe Q-learning for discrete-time nonlinear systems with asymmetric state constraints
- **作者**: Jiaoyuan Chen, Minglei Zhu, Shijie Song 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-25
- **日期来源**: Available online 25 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109685 | 📄 [LOCAL_10.1016_j.neunet.2026.109685.pdf](papers/LOCAL_10.1016_j.neunet.2026.109685.pdf)
## 一句话概括
TL-SQL 把无约束系统中学到的控制策略迁移到具有非对称状态约束的离散时间系统,约束变化时无需重新训练策略。

## 问题与动机
安全边界常常不对称且随任务改变。把约束直接嵌入奖励或训练过程会增加逼近难度;传统状态变换在边界附近也可能扭曲控制最优性,带来过激输入。

## 方法
推导离散时间 revived transformation,将源系统策略映射为目标系统安全策略,使策略优化和约束处理解耦。ADP 框架下用神经网络实现模型、价值和策略近似,并分析迁移策略的稳定性与安全性。

## 实验与结果
在三维非线性系统和四轮转向车辆模型中验证。前者200条靠近边界的初始轨迹保持安全;车辆450步测试每150步改变侧偏角边界,同一策略未重训,最小安全裕度0.5°。在给定车辆初态下,调节因子从15增至25,控制能量从6.488降至5.653,安全裕度也从0.495°缩至0.2114°。

## 贡献与局限
贡献是离散时间安全迁移构造及动态边界适配证据,结果同时展示安全裕度与控制成本的权衡。验证限于数值和简化车辆模型,不能直接视作实车安全保证;状态和输入双重约束及迁移后最优性的进一步改善尚待研究。

---
DOI: 10.1016/j.neunet.2026.109685 | 📄 [LOCAL_10.1016_j.neunet.2026.109685.pdf](papers/LOCAL_10.1016_j.neunet.2026.109685.pdf)
