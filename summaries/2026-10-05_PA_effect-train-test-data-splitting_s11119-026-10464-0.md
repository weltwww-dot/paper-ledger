# The effect of train-test data splitting ratio on yield prediction from multispectral UAV imagery: effective reduction of training ratio with algorithm selection for single- and multi-date models 总结

## 基本信息
- **标题**: The effect of train-test data splitting ratio on yield prediction from multispectral UAV imagery: effective reduction of training ratio with algorithm selection for single- and multi-date models
- **作者**: Lukas Prey、Patrick Ole Noack
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号156
- **发表**: 2026-10-05
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10464-0 | 📄 [PA_2026_effect-train-test-data-splitting_s11119-026-10464-0.pdf](papers/PA_2026_effect-train-test-data-splitting_s11119-026-10464-0.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
德国冬小麦育种试验显示，无人机NDRE估产在训练比例降至约30%时通常仍保持稳定；适当选择算法可减少地面参考采样，而过高训练比例会放大重复划分间的评价波动。

## 问题与动机
光谱估产的地面收获参考数据昂贵，常规将多数样本用于训练的惯例可能增加采样成本。训练比例的影响又可能与算法复杂度及单日期、多日期特征有关。研究希望确定在较大育种试验数据中，降低训练比例是否会损害精度，以及如何平衡数据成本、预测水平和评价稳定性。

## 方法
从无人机多光谱影像提取小区NDRE的5%、25%、50%、75%和95%分位数，分别构建单日期和多日期输入模型。比较6种机器学习算法，在5%—95%之间设置11个训练—测试比例，每个设置进行60次随机划分；结合R²均值和标准差评估精度与稳定性，分析支持向量机、随机森林、偏最小二乘和岭回归等算法对训练比例的响应。

## 实验与结果
数据来自德国Herzogenaurach和Morgenrot两地2019/20—2022/23冬小麦育种试验，排除Morgenrot最后一季传感器频繁故障数据后，共7个地点—年份组合，各含1785—4423个小区。结果表明训练比例降至约0.30时估产仍相对稳定，许多算法超过0.50后R²改善有限；多日期模型比单日期模型更受益于增加训练数据。低训练比例下偏最小二乘和岭回归较优，高比例与多日期条件下支持向量机和随机森林较有优势；R²划分波动在约0.30时最小，超过0.70后显著增大。

## 贡献与局限
贡献是将训练比例作为参考数据采集设计变量，揭示其与算法和日期融合方式的相互作用，为减少破坏性采样提供依据。原文强调结论依赖这里的数据类型和数据量，30%并非普适最小样本要求，仍需检验绝对样本数及增加重复次数。研究采用随机划分，高比例时测试集变小易发生分布偶然偏差，实际跨地区、跨年份应用还需与目标一致的验证设计。

---
DOI: 10.1007/s11119-026-10464-0 | 📄 [PA_2026_effect-train-test-data-splitting_s11119-026-10464-0.pdf](papers/PA_2026_effect-train-test-data-splitting_s11119-026-10464-0.pdf)
