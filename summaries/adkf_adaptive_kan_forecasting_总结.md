## 基本信息
- **标题**: ADKF: Adaptive decomposition and KAN-based fusion for long-term time series forecasting
- **作者**: Yiguo Zhu, Xinyang Yuan, Cong Han et al.
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-09-16
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104624
- **PDF**: [LOCAL_10.1016_j.artint.2026.104624.pdf](papers/LOCAL_10.1016_j.artint.2026.104624.pdf)
- **代码**: https://github.com/YGzhu11/ADKF.git

## 一句话概括
提出 ADKF，通过自适应趋势—季节分解与 KAN 启发的非线性融合，提高长期时间序列预测对多尺度动态的建模能力。

## 问题与动机
固定移动平均窗口或预设频域分解难以适应变化的趋势和周期，而直接线性相加又不足以表达分量之间的非线性关系。自注意力虽灵活，却会增加长序列计算开销，并可能过度拟合噪声，因此需要更有效率的自适应分解与融合机制。

## 方法
自适应分解模块对多个移动平均窗口的输出学习加权，从不同时间尺度提取趋势并分离季节波动。KAL 层把 B-spline 插值和线性变换结合，在趋势与季节分量之间建立非线性交互，同时避免注意力对序列长度的二次依赖。

## 实验与结果
在 ETT 四个子集、Weather、Electricity 和 Traffic 共 7 个数据集上，以 96 步输入预测 96、192、336、720 步，并对比 TimeMixer、PatchTST、iTransformer、DLinear 等模型。固定单层融合的消融中，Electricity 的四预测跨度平均 MSE 在 AD+KAL 下为 0.183，换成线性融合后为 0.222，增加 21.31%；作者还修正 drop_last 配置并重跑受影响实验，收益随数据集和预测跨度而变化。

## 贡献与局限
贡献是可学习的多窗口分解，以及兼顾非线性交互与计算效率的 KAL 融合结构。其优势在趋势与周期结构较清晰的数据上更突出，不能视为所有序列上的普遍领先；进一步扩展到分布感知预测、多模态输入和可插拔预测模块是论文提出的方向。

---
DOI: 10.1016/j.artint.2026.104624
