# Fair lotteries for collective choice 总结

## 基本信息
- **标题**: Fair lotteries for collective choice
- **作者**: Haris Aziz、Xinhang Lu、Mashbat Suzuki 等
- **期刊 / 会议**: Artificial Intelligence 2026
- **卷期 / 文章号**: 362，文章号104661
- **发表**: 2026-11-18
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104661 | 📄 [AIJ_2026_fair-lotteries-collective-choice-budgeting_104661.pdf](papers/AIJ_2026_fair-lotteries-collective-choice-budgeting_104661.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
本文首次将随机化抽签与“事前+事后双重最优（best-of-both-worlds）”公平视角系统引入参与式预算与委员会投票等集体决策问题，提出异质成本下的近似预算平衡实现技术、事前公平份额公理体系，并刻画五类决策场景下事前与事后公平的兼容边界。

## 问题与动机
在委员会投票和参与式预算（PB）等集体决策中，传统确定性公平公理（如 JR、EJR、FJR）仅保护偏好高度一致的凝聚群体，往往使少数群体或个体完全缺乏代表性。引入对离散结果的随机抽签虽能改善事前期望代表性，但在参与式预算中，项目成本互不相同导致事前分数解无法严格等预算分解为事后离散方案，同时如何在事前公平与事后比例代表性之间兼得尚缺乏系统理论框架。

## 方法
针对实现难题，作者提出“相差至多一个项目的预算平衡（BB1）”公理，并通过改进成对相依随机舍入算法保持每步总期望成本不变，在多项式时间内将任意满预算分数解转化为满足事后 BB1 的抽签采样。随后，文章构建涵盖个体公平份额（IFS）、一致群体公平份额（UFS）及其强版本、群体公平份额（GFS）以及推广至成本效用 PB 的群体资源比例性（GRP）的事前公平公理层次，并结合最大流网络刻画、贪心凝聚规则（GCR）与均等份额法（MES）设计一系列随机化算法（包括 Algorithm 1、BW-GCR-PB 与 BW-MES-PB）及反例证明，逐一判定事前与事后公平的兼容性。

## 实验与结果
本研究为纯理论与算法分析，通过严格数学定理与反例给出五类场景的完整图谱（Fig. 2）：（1）在批准制委员会投票（ABC）中，Algorithm 1 证明事前 cake EJR、事前 GRP 与事后 EJR 可共存（Theorem 5.2）；（2）在成本效用 PB 中，基于可负担结果的流网络补全（Theorem 5.4）证明事前 GRP 与事后 BB1、FJR 兼容（Corollary 5.1，指数时间），并用 MES 给出事前 GRP 与事后 BB1、EJR-x 的多项式时间采样算法（Corollary 5.2）；（3）在二元效用 PB 中，证明事前 GFS 与事后 JR 不可兼得（Theorem 6.1），但 BW-GCR-PB 可实现事前 Strong UFS + 事后 BB1 + FJR（Theorem 6.2），BW-MES-PB 可在多项式时间内实现事前 Strong UFS + 事后 BB1 + EJR（Theorem 6.3）；（4）在一般基数效用乃至单位成本 PB 中，证明最弱组合事前 IFS 与事后 JR 亦不兼容（Theorem 7.1，且对任意 α<2 的 IFS 近似均不成立），但放宽至事前 positive share 时可与事后 BB1 + FJR（Proposition 7.1）或多项式时间 EJR-1 共存。

## 贡献与局限
主要贡献在于：（1）开创参与式预算随机抽签实现理论，提出并多项式时间实现 BB1 预算界（同时证明更强的 BFx 不可总被满足）；（2）建立统一的事前公平份额公理体系，完整绘制从 ABC 投票到一般 PB 五大模型的最佳双重公平兼容/不可能边界。局限在于：实现事后 FJR 的算法依赖指数时间子程序（如 GCR），多项式时间方案需适度放宽事后保证；BB1 允许事后预算偏离最多单个最贵项目的成本，且抽签支撑集规模在最坏情况下可能呈指数级；在一般基数效用 PB 中精确事前公平份额与事后比例代表无法兼得，常数因子近似及与经济效率的双重权衡仍有待探索。

---
DOI: 10.1016/j.artint.2026.104661 | 📄 [AIJ_2026_fair-lotteries-collective-choice-budgeting_104661.pdf](papers/AIJ_2026_fair-lotteries-collective-choice-budgeting_104661.pdf)
