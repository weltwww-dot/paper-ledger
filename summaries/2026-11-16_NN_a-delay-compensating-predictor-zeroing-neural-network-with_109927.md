# A delay-compensating predictor zeroing neural network with predefined-time convergence for chaotic system synchronization with communication delay 总结

## 基本信息
- **标题**: A delay-compensating predictor zeroing neural network with predefined-time convergence for chaotic system synchronization with communication delay
- **作者**: Saiming Liu、Bolin Liao、Yun Huang
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-16
- **日期来源**: Available online 16 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109927 | 📄 [LOCAL_10.1016_j.neunet.2026.109927.pdf](papers/LOCAL_10.1016_j.neunet.2026.109927.pdf)
## 一句话概括
DCP-ZNN 预测延迟后的当前状态,使混沌系统在通信延迟与噪声下实现预定义时间同步。

## 问题与动机
收到的主系统状态已滞后,直接反馈会降低同步精度,而噪声进一步破坏收敛性能。

## 方法
以高阶 Runge–Kutta 构造延迟补偿预测器,配合预定义时间激活函数及收敛因子;用 Lyapunov 与数值分析给出有界延迟下的收敛论证。

## 实验与结果
在 Lü 系统和复值 Chen 系统上设置有无延迟及有无噪声场景,与 CZNN、SEZNN 等比较,展示更快收敛与较小同步误差。

## 贡献与局限
将状态预测与预定义时间神经动力学结合;模型针对固定且上界已知的通信延迟,时间变化延迟尚未解决,结果限于仿真。

---
DOI: 10.1016/j.neunet.2026.109927 | 📄 [LOCAL_10.1016_j.neunet.2026.109927.pdf](papers/LOCAL_10.1016_j.neunet.2026.109927.pdf)
