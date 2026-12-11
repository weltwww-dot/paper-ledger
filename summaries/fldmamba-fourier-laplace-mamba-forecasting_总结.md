## 基本信息
- **标题**: FLDmamba: Integrating Fourier and Laplace Transform Decomposition with Mamba for Enhanced Time Series Prediction
- **作者**: Qianru Zhang, Chenglei Yu, Haixin Wang et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-12-08
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.110029
- **PDF**: [OA_10.1016_j.neunet.2026.110029.pdf](papers/OA_10.1016_j.neunet.2026.110029.pdf)
- **代码**: https://github.com/AI4Science-WestlakeU/FLDmamba

## 一句话概括
提出融合傅里叶投影选择性扫描与有限指数—振荡预测头的长时序预测模型 FLDmamba，通过并联 FMamba 与标准 Mamba 分支以及受逆拉普拉斯重构启发的基函数解码头提升多变量长周期预测精度。

## 问题与动机
真实世界长期时间序列普遍具有非平稳性、多尺度周期性、局部瞬态变化与观测噪声。Transformer 类预测架构在长序列下受限于二次复杂度，而近期兴起的 Mamba 等状态空间模型（如 S-Mamba）虽具备线性时间扫描优势，但在捕获多尺度周期与局部瞬态波动以及抵抗噪声干扰方面仍存在预测残差，促使研究者探索将频域投影与更灵活的时域基函数重构融入选择性状态空间骨干。

## 方法
FLDmamba 采用变量倒置词元化（S = V，隐藏维度 d）并顺序包含三个核心部分：（1）固定 RBF 导出特征缩放层（对 d×d 高斯核矩阵对角求和并除以 √d，实现等价于确定性常数 √d 缩放）；（2）堆叠 E 层（默认 E=2）FMamba-Mamba（FMM）模块，将傅里叶增强分支 FMamba 与标准 Mamba 分支并联并与残差平均融合 Z^{(l+1)}=(FMamba(Z^{(l)})+Mamba(Z^{(l)})+Z^{(l)})/3——其中 FMamba 对选择性步长张量 Δ 沿扩展通道维 d_in=2d 执行一维 FFT，将实部与虚部送入全局共享的 Linear(2→1) 仿射映射后再经 IFFT 取实部得到投影步长 Δ_F 用于 SSM 离散化；（3）受逆拉普拉斯变换启发的有限指数—振荡预测头，采用 M=96 个基项 Σ A·exp(α·τ_t)·cos(ω·τ_t+φ) 重构未来 T 步预测，由四个三层 SiLU MLP 分别从 Z 及 FFT_d(Z) 的实/虚部预测幅值 A、指数包络 α=-ELU(-α_raw)（可正可负以同时刻画局部增长与衰减）、频率 ω 与相位 φ。论文还给出了与代码实现严格对齐的 FLOPs 分解公式。

## 实验与结果
在 ETTm1、ETTm2、ETTh1、ETTh2、Electricity、Exchange、Solar-Energy、PEMS04 和 PEMS08 共 9 个公开基准上（默认回看长度 L=96，预测步长 T∈{96,192,336,720} 或 PEMS 的 {12,24,48,96}），与重跑的 RecMamba 以及文献报道的 S-Mamba、SST、Bi-Mamba+、iTransformer、PatchTST、RLinear、DLinear、TimesNet、TiDE、Crossformer、FEDformer 和 Autoformer 共 13 种基线对比。FLDmamba 在 72 项数据集—步长—指标（MSE/MAE）组合中取得或并列取得 58 项最优（80.6%），如平均 MSE/MAE 在 ETTm2 达 0.279/0.314、ETTh1 达 0.434/0.430、ETTh2 达 0.372/0.396、Exchange 达 0.351/0.400、PEMS04 达 0.099/0.209。在超长回看设置（L=1500、T=96）下，FLDmamba 在 ETTh1（0.664/0.570）和 ETTh2（0.517/0.504）上均优于 PatchTST（0.712/0.598；0.541/0.518）、S-Mamba（0.715/0.603；0.539/0.522）和 iTransformer（0.787/0.634；0.549/0.528）。此外还验证了 Pearson 相关系数、ETTm1 注入 10%/15% 合成噪声时的鲁棒性优势、五项组件消融（移除指数—振荡预测头 w/o ILT 带来的误差增幅最大）、交通数据扩展性（全量训练约 20–25 s，远快于 PatchTST 的 >350 s）及单轮耗时与显存开销。

## 贡献与局限
主要贡献是设计了将通道维傅里叶步长投影（FMamba）与标准 Mamba 并联的 FMM 编码块及有限指数—振荡预测头，给出了诚实对齐代码实现的复杂度核算并在 9 个公开基准上验证了综合精度与长回看竞争力，同时公开源码。局限性包括：主对比表为单次点估计且多数基线沿用原论文汇报数值而非同管线统一重跑（TimeMachine 未纳入表格对比）；所实现的 RBF 模块数学上退化为常数 √d 缩放而非时域低通滤波，且沿扩展隐维 d_in 的 FFT 投影与时域案例可视化均不能直接证明模型恢复了特定物理频率或保留高频能量；指数—振荡预测头在 M=96 时存在不可忽视的 O(BSdTM) 投影计算开销，频域可解释性仍有待进一步分析。

---
DOI: 10.1016/j.neunet.2026.110029
