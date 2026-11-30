# Accelerating training speed of tiny recursive models with curriculum guided adaptive recursion 总结

## 基本信息
- **标题**: Accelerating training speed of tiny recursive models with curriculum guided adaptive recursion
- **作者**: Kaleem Ullah Qasim, Jiashu Zhang, Razan Alharith 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-08
- **日期来源**: Available online 8 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109720 | 📄 [LOCAL_10.1016_j.neunet.2026.109720.pdf](papers/LOCAL_10.1016_j.neunet.2026.109720.pdf)
## 一句话概括
CGAR 把递归深度本身作为课程,从浅到深训练微型递归推理模型,以小幅精度代价减少训练计算。

## 问题与动机
递归模型参数少,却在训练初期就运行完整深度,并对所有监督步骤等权处理。后期步骤的梯度贡献减弱,造成不必要计算和潜在过拟合,因此参数量小并不等于训练便宜。

## 方法
Progressive Depth Curriculum 逐阶段提升递归深度,Hierarchical Supervision Weighting 为后续监督赋指数递减权重。方法保留原递归网络和迭代求解框架,把有效计算深度和监督强度安排为训练日程。

## 实验与结果
Sudoku-Extreme 的423,168道独立测试题上,训练从10.93降至6.38小时,加速1.71倍;准确率由86.65%变为86.02%,下降0.63个百分点。另在 Maze-Hard、ARC-AGI-1上复现加速,跨三任务约1.25—1.71倍;仅用深度课程的版本加速2.26倍。

## 贡献与局限
贡献是通过深度日程改善小模型训练效率,并报告速度—精度权衡。主要是三类结构化推理任务,课程阈值及监督衰减仍需验证;当前结果不能直接推广到开放语言推理或所有递归架构。

---
DOI: 10.1016/j.neunet.2026.109720 | 📄 [LOCAL_10.1016_j.neunet.2026.109720.pdf](papers/LOCAL_10.1016_j.neunet.2026.109720.pdf)
