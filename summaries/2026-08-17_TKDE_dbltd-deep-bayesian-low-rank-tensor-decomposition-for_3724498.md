# DBLTD: Deep Bayesian Low-Rank Tensor Decomposition for Multivariate Data Analysis 总结

## 基本信息
- **标题**: DBLTD: Deep Bayesian Low-Rank Tensor Decomposition for Multivariate Data Analysis
- **作者**: Yunbo Tang、Yuanlong Yu、Dan Chen 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-17
- **日期来源**: IEEE 正式 PDF 首页 Date of publication
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3724498 | 📄 [LOCAL_10.1109_tkde.2026.3724498.pdf](papers/LOCAL_10.1109_tkde.2026.3724498.pdf)
## 一句话概括
DBLTD 把深度生成网络与贝叶斯低秩张量分解结合,学习非线性表示并缓解噪声和秩设定问题。

## 问题与动机
传统张量方法表达非线性关系有限,强噪声和错误初始秩会使分解效果下降。

## 方法
因子与噪声使用 Gaussian–Gamma 稀疏先验,卷积生成网络输出深层因子分布,以具有收敛分析的深度变分贝叶斯算法优化重建与稀疏约束。

## 实验与结果
多类数据实验显示可自适应学习张量秩并抑制噪声,在盲 EEG 去噪、结构特征构建和 MRI 修复中有优势。

## 贡献与局限
实验主要为三阶张量,高阶扩展会增加网络参数与优化负担;通用卷积生成器没有充分区分各模态特性,结构适应性与可解释性仍受限。

---
DOI: 10.1109/tkde.2026.3724498 | 📄 [LOCAL_10.1109_tkde.2026.3724498.pdf](papers/LOCAL_10.1109_tkde.2026.3724498.pdf)
