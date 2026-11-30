# Generating proteins with computationally predicted functions and multiple states via multimodal diffusion 总结

## 基本信息
- **标题**: Generating proteins with computationally predicted functions and multiple states via multimodal diffusion
- **作者**: Bowen Jing、Anna Sappington、Mihir Bafna 等
- **期刊 / 会议**: Nature Machine Intelligence 2026
- **卷期 / 文章号**: 8，1789–1801
- **发表**: 2026-11-27
- **日期来源**: Nature 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC-ND 4.0，仅留本地不公开入库）
- **研究方向**: 人工智能
- **DOI**: 10.1038/s42256-026-01329-2 | 📄 [LOCAL_10.1038_s42256-026-01329-2.pdf](papers/LOCAL_10.1038_s42256-026-01329-2.pdf)
- **代码**: https://github.com/bjing2016/ProDiT

## 一句话概括
ProDiT 通过序列与结构的联合扩散学习蛋白质功能约束，并用耦合采样设计多构象蛋白；其生成质量和潜在功能得到结构预测及模拟支持，多状态酶调控仍属计算概念验证。

## 问题与动机
仅建模序列或结构的生成方法难以同时处理序列—结构—功能关系：结构方法依赖手工指定基序，序列方法缺乏直接的几何推理，而两者都难以设计由多个构象实现的调控功能。研究希望用大规模多模态训练，统一无条件生成、功能条件生成和多状态设计。

## 方法
Protein diffusion transformer 对氨基酸序列施加离散随机掩码，对 Cα 坐标施加连续 Gaussian 噪声，独立采样两种噪声水平，支持序列生成、结构生成和联合生成。模型接受活性位点基序或分子功能 GO 词条作为条件；多状态协议把同一序列与两条结构去噪轨迹耦合，分别约束酶活性位点和钙结合 EF-hand 基序，并用结构预测、Rosetta 能量与元动力学检验设计。

## 实验与结果
模型在覆盖进化多样性的 1.28 亿条蛋白质序列、结构及注释上训练，参数量为 3.21 亿。无条件测试对 100、200、300、400、500 个氨基酸长度分别抽取 100 个样本，采用 ESMFold pLDDT、结构自洽 RMSD/TM 分数等评价，单 GPU 吞吐量约为 RFdiffusion 的 10 倍。功能条件生成覆盖 463 个 GO 词条；醛脱氢酶与丙二酰基转移酶案例的活性位点几何偏差分别为 0.41 Å 和 0.23 Å。碳酸酐酶、溶菌酶多状态任务各生成 320 个设计，用于筛查潜在钙调控构象。

## 贡献与局限
贡献是以统一扩散框架连接蛋白序列、结构和功能约束，并提出同一序列承载多个功能状态的采样方案。作者明确将变构酶设计定位为计算概念验证：预测的几何保持、能量合理性及模拟构象变化不能替代酶活性和钙调控的实验测定；多状态采样使用启发式密度组合，仍需后续实验数据与更细粒度相互作用约束支持。

---
DOI: 10.1038/s42256-026-01329-2 | 📄 [LOCAL_10.1038_s42256-026-01329-2.pdf](papers/LOCAL_10.1038_s42256-026-01329-2.pdf)
