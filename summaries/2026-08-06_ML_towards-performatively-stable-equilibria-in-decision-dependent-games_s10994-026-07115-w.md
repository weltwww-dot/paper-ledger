# Towards Performatively Stable Equilibria in Decision-Dependent Games for Arbitrary Data Distribution Maps 总结

## 基本信息
- **标题**: Towards Performatively Stable Equilibria in Decision-Dependent Games for Arbitrary Data Distribution Maps
- **作者**: Guangzheng Zhong、Yang Liu、Jiming Liu
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-06
- **日期来源**: Published online: 6 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07115-w | 📄 [ML_2026_public_s10994-026-07115-w.pdf](papers/ML_2026_public_s10994-026-07115-w.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
用对梯度的分布敏感度度量决策反馈,并在条件满足时证明重复再训练趋向博弈稳定点。

## 问题与动机
多个参与者的联合决策会改变数据分布。已有收敛分析常依赖难以从未知分布映射核定的平滑常数。

## 方法
定义从损失梯度出发的敏感度指标,在强单调性条件下分析多方更新。将该度量纳入再训练的损失调整,并给出有限样本收敛结果。

## 实验与结果
在相应敏感度、样本条件和强单调性成立时,证明以依赖样本复杂度的概率取得线性收敛,并用不同决策依赖映射的案例展示更新行为。

## 贡献与局限
把分析从须预先约束具体分布映射扩展到可按敏感度表述的情形。理论结论仍依赖足够数据和单调性,实际博弈中估计与维护这些条件可能有成本。

---
DOI: 10.1007/s10994-026-07115-w | 📄 [ML_2026_public_s10994-026-07115-w.pdf](papers/ML_2026_public_s10994-026-07115-w.pdf)
