## 基本信息
- **标题**: One-shot federated conformal prediction: Marginal and training-conditional guarantees
- **作者**: Pierre Humbert, Batiste Le Bars, Aurélien Bellet et al.
- **期刊 / 会议**: Journal of Machine Learning Research 2026
- **发表**: 2026-10
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: jmlr:v27/25-2713
- **PDF**: [OA_jmlr_v27_25-2713.pdf](papers/OA_jmlr_v27_25-2713.pdf)
- **代码**: https://github.com/pierreHmbt/One-shot-FCP

## 一句话概括
本文针对单轮通信联邦学习场景下的 conformal prediction 问题，基于 quantile-of-quantiles 估计器族与 Beta-Beta 分布理论，提出四种计算高效且分布无关的算法，分别实现边际覆盖与训练条件覆盖保证，并证明其覆盖上界与集中式 split CP 同阶。

## 问题与动机
联邦学习中，conformal prediction 的核心步骤需要对非一致性分数排序，这在仅允许单轮通信的 FL 设置下无法直接实现。已有方法中，Lu and Kalpathy-Cramer (2021) 通过平均各 agent 本地分位数构造预测集，但缺乏有效性理论保证；Humbert et al. (2023) 提出的 quantile-of-quantiles 框架虽可推广 split CP 至 FL，但选择分位数阶的计算代价高，且训练条件保证过于保守导致预测集过大。此外，现有方法均未给出覆盖上界的阶分析，无法量化单轮 FL 相对于集中式场景的理论损失。

## 方法
研究基于 quantile-of-quantiles (QQ) 估计器：每个 agent 本地计算其分数的第 ℓ 阶顺序统计量并发送至服务器，服务器对 m 个本地分位数取第 k 阶得到 S^(ℓ,k)，据此构造预测集 Ĉ_{ℓ,k}。针对边际保证，Theorem 5 证明覆盖概率下界 M_{ℓ,k} 等于 Beta-Beta 分布的期望，并给出闭式表达（Algorithm 1: QQM）；Proposition 8 进一步给出 M_{ℓ,k} 的紧上下界，由标准 Beta 分布分位数函数快速计算（Algorithm 2: QQM-Fast，复杂度 O(n)）。针对训练条件保证，Theorem 10 证明 1−α_{ℓ,k}(D) 随机支配 Beta-Beta 分布，其分位数可快速计算（Algorithm 3: QQC）；Proposition 13 给出 Beta-Beta CDF 的紧下界，直接确定 k 值（Algorithm 4: QQC-Fast，复杂度 O(n)）。Section 5 将结果推广至各 agent 数据量不等的情形（Algorithms 5–6），利用 Poisson-Binomial 分布刻画训练条件保证。所有算法均为分布无关，仅依赖 m 和 n。

## 实验与结果
实验设置 α=0.1、β=0.2。在等 n_j 场景下，对 (m,n) 在 {⌊10^{i/3}⌋: i∈[9]}² 网格上评估：QQM 的期望覆盖偏差 ΔE 以 m^{-1}n^{-1} 速率收敛至零，与集中式 CentralM 仅差常数因子约 2；QQM-Fast 的 ΔE 以 m^{-1}n^{-1/2} 速率收敛，验证了 Theorem 16 的上界紧性。条件有效算法的 (1−β)-分位数偏差 Δq_{1−β} 均以 O(m^{-1/2}n^{-1/2}) 速率收敛，与集中式 CentralC 同阶，常数因子在 2 倍以内。在五个公开回归数据集（bio、bike、community、star、concrete）上使用 CQR 方法，经 50 次随机划分，QQM 和 QQC 的预测集覆盖率与长度均接近集中式 split CP，而 Avg 方法在多数数据集上过于保守且在部分场景下不满足训练条件有效性。不等 n_j 场景下（N=4000，m∈{4,25}），QQM-n_j 的期望覆盖偏差低于 0.005，性能仅略逊于等 n_j 情形。

## 贡献与局限
本文核心贡献包括：(1) 揭示了 quantile-of-quantiles 预测集覆盖率与 Beta-Beta 分布的精确联系，推导出改进的闭式期望表达；(2) 首次为单轮 FL 提供分布无关的训练条件覆盖保证算法；(3) 证明训练条件覆盖上界为 1−α+O((mn)^{-1/2})，与集中式 split CP 同阶，表明单轮 FL 在渐近阶上无损失；(4) 将理论推广至不等数据量场景。局限在于：所有结果依赖各 agent 数据同分布假设（Assumption 1），未覆盖联邦学习中常见的数据异构情形；边际覆盖的精确上界猜想 M_{ℓ*,k*}≤1−α+O(1/mn) 尚未证明；方法仅适用于 split-based conformal prediction，未扩展至 full 或 nested CP。

---
DOI: jmlr:v27/25-2713
