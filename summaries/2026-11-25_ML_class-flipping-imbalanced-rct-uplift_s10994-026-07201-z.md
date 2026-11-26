# Class Flipping for Uplift Modeling and Heterogeneous Treatment Effect Estimation on Imbalanced RCT Data 总结

## 基本信息
- **标题**: Class Flipping for Uplift Modeling and Heterogeneous Treatment Effect Estimation on Imbalanced RCT Data
- **作者**: Krzysztof Rudaś、Szymon Jaroszewicz
- **期刊 / 会议**: Machine Learning 2026
- **卷期 / 文章号**: 115，文章号264
- **发表**: 2026-11-25
- **日期来源**: Springer 出版社 citation_online_date，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07201-z | 📄 [ML_2026_class-flipping-imbalanced-rct-uplift_s10994-026-07201-z.pdf](papers/ML_2026_class-flipping-imbalanced-rct-uplift_s10994-026-07201-z.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://github.com/RudasKAP/uplift_imbalance

## 一句话概括
本文针对随机对照实验（RCT）数据中的类别不平衡问题，提出无需概率校准即可保持因果可识别性的“类别翻转（Class Flipping）”方法及其确定性加权版本，并为极易受不平衡影响的类别变量变换（CVT）增益模型设计了消除目标与处理变量伪相关性的专用翻转方案。

## 问题与动机
在在线广告、精准营销与临床试验等增益建模（Uplift Modeling）/异质处理效应（HTE）估计场景中，正响应样本往往极其稀少。传统的多数类欠采样或过采样会以依赖未知条件概率的非线性方式扭曲类别概率，从而破坏条件平均处理效应（CATE）的因果可识别性，且已有基于校准或交叉验证选择欠采样率的方法既难以保证无偏预测，又在大规模数据上计算昂贵。

## 方法
作者提出不删减样本、而是以保留系数 k 将多数类样本标签翻转至少数类的类别翻转法：理论上翻转后多数类概率按因子 k 线性缩放，使处理组与控制组采用相同翻转系数时，任意增益模型预测的 CATE 仅整体缩放 k 倍，乘以 1/k 即可精确还原真实 CATE 且无需后验校准。为消除随机采样波动，文中进一步导出等价的确定性实现——将每条多数类记录拆分为保留原标签（权重 k）与翻转标签（权重 1−k）两条加权记录，并给出无需交叉验证的解析系数选取公式（按两组多数类平均概率平衡）。针对对类别不平衡最敏感的 CVT 元模型，作者结合处理组规模重加权与确定性类别翻转提出 FlippedCVT，在样本层面同时实现类别平衡与变换后目标变量和处理指示变量的严格统计独立，彻底抑制分类器拟合组间随机差异的伪相关。

## 实验与结果
实证评估涵盖两类任务。在 33 个标准不平衡分类数据集（5 折分层交叉验证重复 100 次，按 AUROC 比较）上，类别翻转在逻辑回归下胜出次数最多（14 胜，优于欠采样 12 胜与无处理 9 胜），在决策树下因破坏纯多数类叶节点而不及欠采样（8 胜 vs. 24 胜），而在梯度提升树（HistGradientBoosting）上无校正方案占优（早停/非早停分别 29/27 胜）。在 7 个公开 RCT 增益基准数据集（Criteo-visit/conversion 约 1,398 万条、Hillstrom-visit/conversion 42,693 条、Starbucks 84,534 条、MarketingAB 588,101 条、GUSTO-I 40,830 条，以 mAUUC 评估并重复 100 次切分、Criteo 重复 20 次）上：对 T-learner 的 28 个数据集×基学习器组合，采用解析系数的 Flipped T-learner 取得 11 胜（Flipped CV 10 胜、Stratified CV 9 胜、原始 T-learner 9 胜、解析 Stratified 仅 1 胜）；对基于 KL 准则的增益树，翻转在 3/7 个数据集上获胜并大幅提升 Criteo 表现（Criteo-conversion 由 0.1708 升至 0.4543，Criteo-visit 由 3.642 升至 4.1394），而分层欠采样 0 胜；在 CVT 对比（28 组）中，Flipped CVT 以 16 胜显著领先 T-learner（10 胜）、Stratified CVT（2 胜）与原始 CVT（0 胜），在所有组合上均优于原始 CVT（如逻辑回归在 Criteo-conversion 上由 −0.2732 升至 0.5088），且在决策树基学习器下同样取得明显增益。

## 贡献与局限
本文从理论上建立了面向不平衡 RCT 数据的无偏、免校准类别翻转框架及其确定性加权实现，并证明 E 准则增益树对类别翻转保持不变、而 FlippedCVT 能够将原本因类别不平衡失效的 CVT 模型提升至足以抗衡甚至超越主流 T-learner 的水平，同时公开了复现代码库。局限在于：方法建立在完全随机分配（RCT）假设之上；在标准分类任务中，类别翻转会消除纯多数类叶节点从而削弱现行决策树算法的表现；附录 A 亦证明当处理组与控制组的多数类不同时无法实现变换目标与处理变量的独立，故不应在 CVT 中使用类别翻转；此外，与增益公平性指标的结合及决策树行为机理仍待后续研究。

---
DOI: 10.1007/s10994-026-07201-z | 📄 [ML_2026_class-flipping-imbalanced-rct-uplift_s10994-026-07201-z.pdf](papers/ML_2026_class-flipping-imbalanced-rct-uplift_s10994-026-07201-z.pdf)
