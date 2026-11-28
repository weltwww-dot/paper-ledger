# Non-linear kernel methods for genomic prediction of soybean yield and quality in multi-environment trials 总结

## 基本信息
- **标题**: Non-linear kernel methods for genomic prediction of soybean yield and quality in multi-environment trials
- **作者**: Wanessa Alves Lima Paiva、Weverton Gomes da Costa、Leandro Pacheco Machado 等
- **期刊 / 会议**: Theoretical and Applied Genetics 2026
- **卷期 / 文章号**: 139，文章号277
- **发表**: 2026-09-23
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s00122-026-05387-3 | 📄 [TAG_2026_non-linear-kernel-methods-genomic_s00122-026-05387-3.pdf](papers/TAG_2026_non-linear-kernel-methods-genomic_s00122-026-05387-3.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://wwanessa13.github.io/nlkernel-soybean/

## 一句话概括
在大豆多环境试验中比较四类非线性核与 GBLUP、随机森林，发现非线性核通常达到或超过线性模型，同时保留方差组分推断能力，但不存在跨环境一致最优的核。

## 问题与动机
大豆产量及蛋白、油分等性状受到非加性遗传作用与基因型—环境互作共同影响，常规线性 GBLUP 难以充分表达复杂关系。纯预测型机器学习又不便于直接开展数量遗传参数推断，因此需要比较能够嵌入混合模型的不同非线性核，并区分新基因型、缺测组合和新环境三类育种应用。

## 方法
将 Laplacian、Gaussian、Bessel 和 Polynomial 核分别用于仅主效应及主效应加基因型—环境互作的基因组混合模型，调节核参数并与 GBLUP、Random Forest 比较。验证采用 CV1 预测已观测环境中的未测试基因型、CV2 预测已测试基因型的缺测表现，以及 CV0 预测未观测环境；同时估计方差组分和遗传力，并使用含上位性作用的模拟性状数据补充比较。

## 实验与结果
实证数据为 SoyNAM 子集的1,379个大豆基因型，来自 Iowa 2012、Illinois 2011及2012、Indiana 2012、Nebraska 2011及2012六个地点—年份环境，每性状共8,274条表型记录。CV1 下产量预测相关系数在仅主效应时约为0.20–0.55，加入互作后约为0.35–0.70；油分 CV2 的相关系数由约0.68–0.79提高至0.73–0.85。非线性核优势在油分及 CV0 中更明显，而产量 CV0 中显式加入互作的收益有限；模拟试验中 Laplacian 核表现较稳定。

## 贡献与局限
贡献在于展示非线性核可以兼顾复杂遗传关系的预测灵活性和混合模型的数量遗传解释，并提示较少使用的 Laplacian 核具有应用潜力。性能明显依赖性状与环境，不能把某个核视为通用最优；产量对环境更敏感，未观测环境下互作信息的可利用程度受限，核选择与参数仍需针对目标数据评估。

---
DOI: 10.1007/s00122-026-05387-3 | 📄 [TAG_2026_non-linear-kernel-methods-genomic_s00122-026-05387-3.pdf](papers/TAG_2026_non-linear-kernel-methods-genomic_s00122-026-05387-3.pdf)
