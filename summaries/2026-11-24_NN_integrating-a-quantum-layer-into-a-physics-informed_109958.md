# Integrating a quantum layer into a physics-informed neural network for solving forward and inverse problems involving differential equations 总结

## 基本信息
- **标题**: Integrating a quantum layer into a physics-informed neural network for solving forward and inverse problems involving differential equations
- **作者**: Zheng-Wei Chen、En-Ze Rui、Jia-Hao Lu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-24
- **日期来源**: Available online 24 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109958 | 📄 [LOCAL_10.1016_j.neunet.2026.109958.pdf](papers/LOCAL_10.1016_j.neunet.2026.109958.pdf)
## 一句话概括
在 PINN 的经典网络之间插入带数据重上传的量子电路,研究微分方程正反问题的精度与代价。

## 问题与动机
量子电路的高维表示可能改善物理求解,但是否优于合理的经典 PINN,以及模拟开销多大,都需要具体比较。

## 方法
PIHCQNN 由经典编码、可变量子层和经典读出组成,以方程残差及边界条件训练;同时比较匹配宽度 PINN、现代变体与传统数值解法。

## 实验与结果
Poisson 问题相对误差为 5.82%,两种 tanh PINN 为 17.09% 和 9.02%;弹性杆参数识别平均误差 0.067%,精确边界处理下正问题误差 0.12%。

## 贡献与局限
量子层改善了若干算例,但部分现代经典模型更准;经典模拟训练慢约 21–90 倍,不能据此宣称量子加速或普遍优势。

---
DOI: 10.1016/j.neunet.2026.109958 | 📄 [LOCAL_10.1016_j.neunet.2026.109958.pdf](papers/LOCAL_10.1016_j.neunet.2026.109958.pdf)
