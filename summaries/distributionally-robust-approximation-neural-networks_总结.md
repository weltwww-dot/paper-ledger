## 基本信息
- **标题**: Distributionally Robust Approximation Property of Neural Networks
- **作者**: Mihriban Ceylan, David J. Prömel
- **期刊 / 会议**: Journal of Machine Learning Research 2026
- **发表**: 2026-10
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: jmlr:v27/25-2564
- **PDF**: [OA_jmlr_v27_25-2564.pdf](papers/OA_jmlr_v27_25-2564.pdf)

## 一句话概括
本文证明了前馈神经网络、ReLU 深窄网络及泛函输入神经网络在 Orlicz 空间中关于 Luxemburg 范数的稠密性，并由此推导出这些网络关于弱紧测度族的分布鲁棒通用逼近性质，将经典通用逼近定理从传统 Lp 空间推广至 Orlicz 空间框架。

## 问题与动机
经典通用逼近定理（UAT）通常在 Lp(μ) 空间中针对单一固定测度 μ 表述，然而实际应用中数据分布往往存在不确定性或模糊性（distributional uncertainty），即真实分布未知或存在偏移。这一挑战在决策论中被称为 Knightian 不确定性，在统计学和优化领域则通过鲁棒统计或分布鲁棒优化框架加以研究，通常以弱紧概率测度集或 Wasserstein 邻域来刻画。因此，需要建立关于一族测度一致成立的鲁棒逼近理论，而非仅针对单一分布的经典逼近结果。此外，交叉熵损失和 KL 散度等损失函数对应指数型 Orlicz 空间，偏微分方程中非标准增长条件也自然在 Orlicz 空间中表述，因此将 UAT 推广至 Orlicz 空间具有独立的理论价值。

## 方法
本文的核心方法是在 Orlicz 空间框架下建立通用逼近定理，进而推导分布鲁棒逼近性质。首先，作者定义了 Orlicz 心（Orlicz heart）Mφ(μ) 及其 Luxemburg 范数 Nφ,μ，并证明多类神经网络关于该范数在 Mφ(μ) 中稠密。具体而言：(1) 对有界非恒定激活函数的前馈网络（NN^ϱ_{N0,NL,L,∞}），利用 Hahn–Banach 定理和 Orlicz 空间对偶表示定理，通过构造向量测度并利用判别性（discriminatory）性质导出矛盾；(2) 对 ReLU 激活函数的深窄网络（NN^ϱ_{N0,NL,∞,N0+NL+1}），基于 Kidger and Lyons (2020) 的构造性方法，通过增强神经元（enhanced neuron）技术构造截断网络 G，使其在紧集上逼近目标函数、在外部为零，并利用 φ 的单调性控制 Orlicz 范数；(3) 对非多项式连续激活函数，利用经典 UAT 在紧集上的一致逼近结合测度的有限性完成证明；(4) 对泛函输入神经网络（FNN），基于加权空间 Bψ 和可加族（additive family）H，利用 Lusin 定理和 Tietze 延拓定理将逼近问题归约至加权范数下的逼近。在获得 Orlicz 空间 UAT 后，作者利用弱紧测度族的性质——所有测度关于公共有限控制测度 μM 绝对连续且 Radon–Nikodym 密度一致可积——结合 De la Vallée Poussin 定理和广义 Hölder 不等式，将 Orlicz 范数逼近转化为关于弱紧族的一致 L1 逼近。论文还将结果扩展至 Polish 空间上的无限维输入输出设置。

## 实验与结果
本文为纯理论工作，未涉及数值实验。主要理论结果包括：Theorem 2 建立了四类神经网络在 Orlicz 心 Mφ(μ) 中关于 Luxemburg 范数的稠密性，其中 Proposition 3 覆盖有界非恒定激活函数对任意有限 Borel 测度的情形，Proposition 5 覆盖 ReLU 激活函数对任意局部有限 Borel 测度的情形（网络宽度为 N0+NL+1、深度任意），Proposition 7 覆盖非多项式激活函数对紧支有限测度的情形，Proposition 9 覆盖泛函输入神经网络。Theorem 12 建立了分布鲁棒 UAT：对弱紧测度族 M 及其关联 Young 对 (φM, ψM)，所有上述网络类均满足 sup_{ν∈M} ∥f−η∥_{L1(ν)} < ε。Remark 4 和 Remark 6 指出，取 φ(x)=|x|^p 即恢复经典 Lp 空间 UAT，从而将 Cybenko (1989)、Hornik (1991)、Leshno et al. (1993) 及 Kidger and Lyons (2020) 的结果推广至 Orlicz 空间。Example 2 给出了两类弱紧测度族的具体实例：基于 Orlicz 范数约束的测度族（适用于建模漂移不确定性）和基于相对熵约束的测度族（对应分布鲁棒优化中的 KL 散度模糊集）。Remark 11 通过 Dirac 测度族的反例说明，Prokhorov 紧性或 C0-弱*拓扑紧性不足以保证定理成立，必须使用集合拓扑（setwise topology）下的弱紧性。Section 4 将泛函输入神经网络的 UAT 扩展至 Polish 空间上的 Banach 值 Orlicz 空间。

## 贡献与局限
本文的核心贡献有二：一是在 Orlicz 空间中建立了多类广泛使用的神经网络架构（有界激活前馈网络、ReLU 深窄网络、非多项式激活网络、泛函输入神经网络）的通用逼近定理，将经典 Lp 空间 UAT 严格推广至更一般的 Orlicz 空间框架；二是基于 Orlicz 空间 UAT 和弱紧测度族的结构性质，建立了分布鲁棒通用逼近定理，为分布鲁棒学习和统计学习中对抗分布偏移的理论基础提供了严格数学支撑。局限在于：本文仅处理有限维输入输出空间（Section 4 对泛函输入神经网络扩展至无限维，但其他网络类的无限维扩展需大幅修改框架）；弱紧性要求基于集合拓扑而非更常用的窄拓扑，排除了 Dirac 测度族等实际中可能遇到的非控制测度族；逼近目标函数需属于 Orlicz 心 Mφ 而非整个 Orlicz 空间 Lφ，且定理为存在性结果，未给出网络构造的显式算法或收敛速率。

---
DOI: jmlr:v27/25-2564
