# Comparative evaluation of GWAS-prioritized SNP, SSR, and insertion-type structural variant marker panels for genomic prediction in soybean 总结

## 基本信息
- **标题**: Comparative evaluation of GWAS-prioritized SNP, SSR, and insertion-type structural variant marker panels for genomic prediction in soybean
- **作者**: Xiaoyue Zhu、Ruixin Zhang、Changhong Guo 等
- **期刊 / 会议**: Theoretical and Applied Genetics 2026
- **卷期 / 文章号**: 139，文章号280
- **发表**: 2026-09-24
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s00122-026-05397-1 | 📄 [LOCAL_10.1007_s00122-026-05397-1.pdf](papers/LOCAL_10.1007_s00122-026-05397-1.pdf)
## 一句话概括
研究在大豆抗旱与株高数据中比较 GWAS 优先筛选的 SNP、SSR 和插入型结构变异面板，发现5000标记可兼顾预测精度与规模，但多类型标记的收益取决于性状和筛选方法。

## 问题与动机
全基因组高密度标记带来计算负担与冗余，而 SSR 和插入型结构变异是否能在 SNP 之外提供稳定预测价值仍不清楚。研究关注如何以较少标记保留性状相关信息，并在统一验证框架下区分标记类型、GWAS 排名方法与预测模型各自造成的性能差异。

## 方法
使用公开大豆重测序与表型数据，经过比对、变异检测和质量筛选，构建 SNP、SSR、INS-SV 及组合特征，统一转为加性剂量编码。以 GLM、MLM、FarmCPU、fastGWA 和 BOLT-LMM 在发现子集中进行 GWAS 排名，形成不同密度的 Top-K 面板，再用 GBLUP、贝叶斯回归与机器学习等12种基因组选择模型评价。组合面板固定总标记数进行联合排序，并与随机5000 SNP 及全标记 SNP GBLUP 比较。

## 实验与结果
抗旱数据来自 PRJCA000205，表型与基因型匹配后保留500份材料；株高数据来自 PRJNA681974，保留782份材料。GWAS 优选5000标记面板通常优于随机同规模面板，预测表现接近或超过全 SNP 基线。抗旱性状中，BOLT-LMM、fastGWA、FarmCPU、MLM 筛选的组合面板相对 SNP 面板的相关系数增量为0.0522–0.0943；BOLT-LMM 三类标记组合增量0.0943，95%置信区间0.0894–0.0992。株高增量仅为−0.0073至0.0138，方向不一致。

## 贡献与局限
贡献是对减密度筛选和多类型标记整合进行统一、性状特异的比较，给出5000标记这一实际折中。局限包括仅有公开数据的内部验证、尚缺独立外部验证，P值排序可能重复选取同一连锁区段，加性剂量编码不能充分表达 SSR 的多等位与长度信息，且结构变异仅覆盖插入类型。固定总数的组合面板会改变标记组成，所得增益不能解释为非 SNP 标记的独立因果贡献。

---
DOI: 10.1007/s00122-026-05397-1 | 📄 [LOCAL_10.1007_s00122-026-05397-1.pdf](papers/LOCAL_10.1007_s00122-026-05397-1.pdf)
