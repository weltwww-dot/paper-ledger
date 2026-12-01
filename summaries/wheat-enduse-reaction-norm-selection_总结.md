## 基本信息
- **标题**: Evaluating reaction norm and fixed effect models for genomic selection of end-use quality in wheat
- **作者**: Jared Lile, Jennifer Lachowiec, Jason D. Fiedler et al.
- **期刊 / 会议**: Theoretical and Applied Genetics 2026
- **发表**: 2026-10-05
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s00122-026-05394-4
- **PDF**: [LOCAL_10.1007_s00122-026-05394-4.pdf](papers/LOCAL_10.1007_s00122-026-05394-4.pdf)
- **代码**: https://github.com/Jslile/Evaluating-Reaction-Norm-and-Fixed-Effect-Models-for-Genomic-Selection-of-End-Use-Quality-in-Wheat

## 一句话概括
利用长期春小麦品质记录比较两步基因组选择、位点固定效应和单步 reaction norm 模型，评估提前预测加工与烘焙品质的可行性。

## 问题与动机
制粉、面团和烘焙品质测试耗时、昂贵且需要较多籽粒，通常只能在育种后期开展，限制了早代选择强度。已知品质位点和基因型环境交互可能改善预测，但必须排除在完整数据上先做 GWAS 再交叉验证造成的信息泄漏。

## 方法
两步方案先跨环境估计品系 BLUE，再以 RR-BLUP、Bayesian 回归或 Gaussian RKHS 预测育种值，并比较将训练折内 GWAS 位点或已知种子蛋白相关标记设为固定效应的方案。单步 reaction norm 则直接使用原始表型和标记环境交互预测特定环境的表现，采用五折及留一年验证，分别考察材料预测和时间外推。

## 实验与结果
数据来自 MSU 春小麦育种项目 2010—2022 年的 842 个品系、12 项终端品质性状及过滤插补后的 21,958 个 SNP。传统模型五折预测相关约为 0.4—0.7，留一年验证中多数性状年份组合超过 0.3；合规筛选的固定效应位点未带来可辨别改善，单步模型则对多项性状保持较强的年内预测表现。

## 贡献与局限
研究验证了历史育种记录支持提前预测品质的价值，并通过完整数据 GWAS 与折内 GWAS 的比较揭示乐观偏差来源。两步模型输出跨环境育种值，单步模型输出环境特定表型，因此二者精度不能直接排名；历史数据不平衡及部分年份基因分型缺失也限制了稳定性。

---
DOI: 10.1007/s00122-026-05394-4
