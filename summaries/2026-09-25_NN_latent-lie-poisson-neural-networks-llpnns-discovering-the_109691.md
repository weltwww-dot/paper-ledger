# Latent Lie-Poisson Neural Networks (LLPNNs): Discovering the motion of Lie-Poisson systems through observable data and latent dynamics 总结

## 基本信息
- **标题**: Latent Lie-Poisson Neural Networks (LLPNNs): Discovering the motion of Lie-Poisson systems through observable data and latent dynamics
- **作者**: Vakhtang Putkaradze
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-25
- **日期来源**: Available online 25 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109691 | 📄 [LOCAL_10.1016_j.neunet.2026.109691.pdf](papers/LOCAL_10.1016_j.neunet.2026.109691.pdf)
## 一句话概括
LLPNN 仅利用可观测构型与速度学习潜在 Lie–Poisson 动力学,并在长期预测中保持余伴随轨道结构。

## 问题与动机
不少机械和最优控制系统的动量或协态无法直接观测;退化 Hamiltonian 甚至不存在通常的 Lagrangian 对偶,使常见编码—解码方法失效。普通黑箱预测器又可能逐渐偏离守恒流形。

## 方法
在活动变量上学习 Hamiltonian 解码器或伪 Lagrangian 编码器,利用对称性产生的 Noether 不变量重建潜在动量轨迹。Lie–Poisson 流配合 Magnus 李群更新恢复观测与潜在状态,把轨道和 Casimir 守恒嵌入模型。

## 实验与结果
在SO(3)广义刚体、SE(3) Kirchhoff 水下航行器和SE(2)^N 多航行器最优控制三类合成系统上比较 LPNet、Neural ODE、DeepONet 等。刚体测试对50条随机初始轨迹评估,Hamiltonian LLPNN 的长期误差最低;Lie–Poisson 类方法将 Casimir 保持到机器精度,LLPNN 同时改善能量与轨迹预测。

## 贡献与局限
贡献是从观测量恢复隐藏几何动力学,并处理退化 Hamiltonian。方法需要预先知道李群对称性及足够可观测的构型、速度,不能直接推广至一般 Poisson 流形;部分观测、耗散和对称性破缺仍需扩展。

---
DOI: 10.1016/j.neunet.2026.109691 | 📄 [LOCAL_10.1016_j.neunet.2026.109691.pdf](papers/LOCAL_10.1016_j.neunet.2026.109691.pdf)
