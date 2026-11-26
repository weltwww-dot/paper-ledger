# Efficient extraction of EL+-ontology deductive modules 总结

## 基本信息
- **标题**: Efficient extraction of EL+-ontology deductive modules
- **作者**: Hui Yang、Yue Ma、Nicole Bidoit
- **期刊 / 会议**: Artificial Intelligence 2026
- **卷期 / 文章号**: 362，文章号104658
- **发表**: 2026-11-14
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104658 | 📄 [AIJ_2026_el-plus-ontology-deductive-module-extraction_104658.pdf](papers/AIJ_2026_el-plus-ontology-deductive-module-extraction_104658.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://github.com/HuiYang1997/Formod

## 一句话概括
本文面向描述逻辑 EL+ 本体提出伪极小模块与完备模块两类演绎模块定义，并设计基于前向/后向推导森林（fbr-forest）与 Horn 子句归结的提取算法 ForMod，在大幅压缩模块规模的同时显著提升提取效率。

## 问题与动机
医学等领域的大规模真实本体（如包含逾 36 万概念的 SNOMED CT）往往过于庞大，用户通常只需抽取在给定词汇表（签名 Σ）上保持全部逻辑蕴含关系的演绎模块。然而现有方法存在明显权衡困境：极小模块精简无冗余但计算代价极高（EL 下判定问题为 EXPTIME-complete，现有最优算法 Zoom 仅支持无环 ELH 术语集），而句法局部性模块（如 ⊤⊥*-module）虽可在多项式时间内求出，却通常夹杂大量无关公理。

## 方法
作者首先引入专用推导关系 ↪ 刻画角色链包含公理参与的概念蕴含，进而为本体与目标签名构造由前向树（f-tree）、后向树（b-tree）与角色包含树组成的 fbr-forest，并在理论上证明其可完整捕获签名上的全部逻辑推导；即使森林无限，也可通过等价类与深度上界抽取有限代表。基于 fbr-forest 的树支撑结构，论文定义伪极小模块（森林有限时严格等价于极小模块）与包含所有极小模块的完备模块，并将提取过程编码为 Horn 子句集合，利用归结算法 ForMod 求解，同时结合可拆分树/无用树剪枝、原始概念化简与惰性辩护编码降低计算开销。

## 实验与结果
在真实医学 EL 本体 sn16（317,891 条公理）、nci（165,341 条）与 sn21（362,638 条）上各随机生成 2,000 个签名（50/100 概念 + 10 角色，600 秒限时），ForMod 计算伪极小模块的成功率显著高于 Zoom（如 sn16 达 83.8%/79.2%，Zoom 为 57.1%/32.5%；在 Zoom 不适用的 sn21 上达 98.9%/88.1%），在共同求解实例上平均提速 99.79 倍，且 98.9% 测试签名的 fbr-forest 有限（伪极小即极小）；其完备模块在 32 秒内 100% 求解，平均规模较 ⊤⊥*-module 缩小 103.5 倍（不足 150 条公理对比 4,384–15,845 条）。在向 sn21 注入 30 条随机无环角色链公理构造的 5 个合成 EL+ 变体（v1–v5，60 秒限时）上，v5 因构造角色包含树内存溢出失败，其余 4 个变体上完备与伪极小模块平均成功率分别为 78.5% 和 68.5%，平均规模 222.93 与 69.56 条公理，远小于 ⊤⊥*-module 的 16,039.19 条。

## 贡献与局限
主要贡献在于：（1）构建适用于 EL+ 本体的 fbr-forest 理论框架与角色链推导表征，在无需统一插值（UI）存在的前提下刻画签名上的全部演绎后果；（2）提出伪极小与完备模块及基于 SAT/Horn 归结的 ForMod 工具，在真实本体上兼顾模块紧致度与提取速度。局限在于：当 fbr-forest 无限时，伪极小模块不再保证集合包含意义下的极小性且未必覆盖全部极小模块；对于含环角色链公理或超大稠密签名，理论深度上界带来双指数复杂度，原型实现目前仅支持无环角色公理且在复杂角色图上仍可能超时或内存溢出。

---
DOI: 10.1016/j.artint.2026.104658 | 📄 [AIJ_2026_el-plus-ontology-deductive-module-extraction_104658.pdf](papers/AIJ_2026_el-plus-ontology-deductive-module-extraction_104658.pdf)
