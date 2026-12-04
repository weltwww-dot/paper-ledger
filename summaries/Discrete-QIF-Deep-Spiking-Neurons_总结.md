## 基本信息
- **标题**: Discretized Quadratic Integrate-and-Fire Neuron Model for Deep Spiking Neural Networks
- **作者**: Eric Jahns, Davi Moreno, Milan Stojkov et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-26
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109952
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109952.pdf](papers/LOCAL_10.1016_j.neunet.2026.109952.pdf)
- **代码**: https://github.com/EricJahns/QIF

## 一句话概括
提出面向深层 SNN 的离散 QIF 神经元及参数驱动的 surrogate gradient 设计，以较小额外成本引入比 LIF 更丰富的非线性动力学。

## 问题与动机
常用 LIF 神经元计算简单，但线性泄漏限制了时序表达能力。QIF 的二次膜电位动力学更丰富，却会改变电位分布并造成替代梯度失配，阻碍稳定训练深层网络。

## 方法
通过 Euler 离散化及代数重写得到仅含乘加操作的 QIF 更新，并分析固定点、阈值与参数约束以控制不稳定动力学。结合 threshold-dependent batch normalization，依据神经元参数推导膜电位分布的近似均值和方差，用其构造匹配的替代梯度窗口，保留阈下振荡与输入变化敏感性并改善梯度传播。

## 实验与结果
在 CIFAR-10、CIFAR-100、CIFAR10-DVS 和 ImageNet 上与直接训练的 LIF 方法比较，ResNet-19 分别取得前三者 96.86%、80.62%、80.70% 准确率，ResNet-34 在 ImageNet 上为 70.52%。相对论文所列 LIF 卷积模型最佳结果，前三项分别高 0.04、0.42、0.86 个百分点；补充 SHD 语音实验中 QIF 为 93.17%±0.07%，LIF 为 92.42%±0.05%。

## 贡献与局限
给出可嵌入深层 SNN 的 QIF 离散化、动力学分析和解析替代梯度窗口，并验证其在视觉、事件和语音任务上的适用性。梯度推导依赖电位分布近似，参数与阈值仍需约束，固定神经元规则的硬件也需单独评估；ImageNet 结果仅体现竞争力，不能概括为全面领先。

---
DOI: 10.1016/j.neunet.2026.109952
