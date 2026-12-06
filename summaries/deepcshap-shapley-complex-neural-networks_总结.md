## 基本信息
- **标题**: DeepCSHAP: Utilizing Shapley Values to Explain Deep Complex-Valued Neural Networks
- **作者**: Florian Eilers, Xiaoyi Jiang
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-09
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3732508
- **PDF**: [LOCAL_10.1109_tpami.2026.3732508.pdf](papers/LOCAL_10.1109_tpami.2026.3732508.pdf)
- **代码**: https://zivgitlab.uni-muenster.de/ag-pria/deepcshap

## 一句话概括
提出首个面向复值神经网络的 Shapley 值归因框架 DeepCSHAP，借助 Wirtinger 乘子链式法则与复值最大池化分解实现高效单次反向传播解释。

## 问题与动机
复值神经网络（CVNNs）在雷达极化成像、磁共振重建与通信信号处理等含相位信息的科学领域日益重要，但实值深度网络的可解释方法（如 DeepSHAP）无法直接迁移，原因在于典型复值激活函数与模值池化层并非复全纯函数，导致标准梯度与乘子传播法则失效。

## 方法
DeepCSHAP 首先将 Shapley 值的局部准确性与缺失性公理严格推广至复数域（将复值输出拆分为实部与虚部贡献），定义实/虚偏贡献及受 Wirtinger 导数启发的复值乘子，并从理论上证明复值乘子满足链式法则，从而允许在单次反向传播中逐层近似特征归因。针对基于幅值的复值最大池化，设计了每窗口复杂度为 O(n²) 的专用算子 Max C SHAP 以避免指数级组合爆炸；同时利用 Wirtinger 导数将 Gradient、Gradient×Input、Integrated Gradients 及 Guided z-/C-Backpropagation 四类梯度解释器一并推广至复值网络作为对比基准。

## 实验与结果
在复值版 MNIST、FastMRI 前列腺癌磁共振数据、极化合成孔径雷达 PolSAR（S1SLC_CVDL）以及 Flowers102 四个数据集上进行了系统评测。DeepCSHAP 在全部 4 个数据集上均取得最高的忠实度（AOPC）与最低的不忠实度（INFD），并在 MNIST 与 PolSAR 上噪声敏感度最低；理论公理验证显示其 Missingness 误差严格为 0%，Local Accuracy 绝对误差介于 2.7×10⁻⁶ 至 7.5×10⁻⁴（相对误差 1.8×10⁻⁷ 至 4.5×10⁻³）；在 RTX 3060Ti 上前三个数据集单样本耗时低于 0.5 秒、FastMRI 为 1.3 秒，在 H200 上解释 1024×1024 大图需 2.5 秒（主要开销在 Max C SHAP）。

## 贡献与局限
本文填补了复值深度学习 Shapley 可解释性的理论与算法空白，提供了兼具数学公理保证与较高计算效率的开源解释工具箱。局限在于一致性（Consistency）公理因 O(2ⁿ) 复杂度未能实证检验，高分辨率输入下 Max C SHAP 仍是速度瓶颈，且实验仍属四个精选数据集上的概念验证，归因结果对条件期望参考基线的选取存在一定依赖。

---
DOI: 10.1109/tpami.2026.3732508
