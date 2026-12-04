## 基本信息
- **标题**: Single-kernel near-infrared spectroscopy enables haploid kernel sorting in field and sweet corn using high-oil haploid inducers across diverse donor-inducer combinations
- **作者**: Suman Sharma, Jeffery L. Gustin, Ursula K. Frei et al.
- **期刊 / 会议**: Theoretical and Applied Genetics 2026
- **发表**: 2026-11-13
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s00122-026-05424-1
- **PDF**: [LOCAL_10.1007_s00122-026-05424-1.pdf](papers/LOCAL_10.1007_s00122-026-05424-1.pdf)
- **代码**: https://github.com/HershbergerLab/SweetCAP_skNIR_Haploid_Discriminant_Analysis

## 一句话概括
利用单粒近红外光谱与通用分类模型识别玉米单倍体籽粒，评估其在普通玉米、甜玉米及不同高油诱导系组合中的适用范围，缓解 doubled-haploid 育种的分选瓶颈。

## 问题与动机
R1-nj 色标人工分选耗时，且甜玉米背景中的色素抑制会削弱其可靠性。高油诱导系可以放大单倍体与杂交籽粒的油分差异，但油分分布重叠及供体背景变化可能使统一阈值失效。

## 方法
采集 940—1640 nm 单粒光谱，以 gDNA 验证倍性，比较预测油分的最低比例法、动态阈值法与全光谱 PLS-DA、RF、SVM。通用光谱模型采用留一群体交叉验证，并按实际单倍体诱导率重采样测试群体；先以 SVM 筛出候选单倍体，再以 PLS-DA 清除缺陷籽粒，使分类评价更接近实际加工流程。

## 实验与结果
材料来自 2 个甜玉米、2 个普通玉米供体与 4 个高油诱导系形成的 12 个群体，比较基线包括人工色标分选和两种油分阈值方法。通用 SVM 的群体平均 FDR 为 0.32、FNR 为 0.38，并在 4/12 个群体达到 FDR≤0.25、FNR≤0.50 的预设作业阈值，两种油分方法各仅覆盖 2/12 个群体。缺陷籽粒清理的 PLS-DA 在所有含缺陷籽粒的 10 个群体中均保持 FDR 和 FNR 低于 0.10。

## 贡献与局限
研究证明统一全光谱模型可在部分跨供体和诱导系组合中实现无需逐群体重标定的单倍体分选，并提出分两步处理缺陷籽粒的流程。油分差异不足和诱导率偏低的群体仍难以可靠分选，后续需要扩大供体背景覆盖并改良高油诱导系，当前结果不支持对所有甜玉米材料直接部署。

---
DOI: 10.1007/s00122-026-05424-1
