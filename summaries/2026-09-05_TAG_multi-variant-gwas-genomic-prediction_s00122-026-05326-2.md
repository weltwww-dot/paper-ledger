# Multi-variant GWAS and genomic prediction dissect the genetic architecture underlying tomato fruit weight 总结

## 基本信息
- **标题**: Multi-variant GWAS and genomic prediction dissect the genetic architecture underlying tomato fruit weight
- **作者**: Yasin Topcu、Alper Adak、Halim Can Kayikci 等
- **期刊 / 会议**: Theoretical and Applied Genetics 2026
- **卷期 / 文章号**: 139，文章号259
- **发表**: 2026-09-05
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s00122-026-05326-2 | 📄 [TAG_2026_multi-variant-gwas-genomic-prediction_s00122-026-05326-2.pdf](papers/TAG_2026_multi-variant-gwas-genomic-prediction_s00122-026-05326-2.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://github.com/yasin-topcu/Genomic-prediction-with-SNPs-INDELs-and-SVs

## 一句话概括
本文在跨洲四个 contrasting 环境下对 166 份番茄驯化梯度种质开展 SNP、INDEL 与结构变异（SV）联合 GWAS 及多算法基因组预测评估，揭示了番茄果重从野生到现代栽培品种的驯化与改良选择轨迹，并阐明了预测算法与验证情景相较变异类型对预测精度的主导作用。

## 问题与动机
果重是番茄驯化与品种改良中最核心的产量性状之一，但在跨气候环境条件下，单核苷酸多态性（SNP）、插入缺失（INDEL）及结构变异（SV）等不同尺度遗传变异对果重表型变异的相对贡献、其在野生醋栗番茄（SP）、半驯化樱桃番茄（SLC）与大果栽培番茄（SLL）间的分化规律，以及将 INDEL/SV 和基因型×环境互作（G×E）纳入多环境基因组预测（GP）能否实质提升不同育种情景下的预测精度，此前缺乏系统实证对比。

## 方法
研究选取包含 28 份 SP、117 份 SLC 和 21 份 SLL 的 166 份 Varitome 种质，在土耳其安塔利亚、西班牙瓦伦西亚、美国佛罗里达和佐治亚 4 个气候差异显著的地点开展田间试验。基于番茄 Heinz 1706 SL4.0 参考基因组，利用 GATK 检出 SNP/INDEL、结合 LUMPY 与 SURVIVOR 检出 SV，经质控后获得 3,879,252 个 SNP、831,152 个 INDEL（99.61% 长度 ≤100 bp）和 11,447 个 SV。利用 lme4 线性混合模型剖分基因型、环境及 G×E 方差成分，采用 GAPIT v3 的 BLINK 算法对 3 类变异分别开展多环境 GWAS 并结合 400 kb/1 Mb 局部连锁不平衡（LD）分析候选基因。在基因组预测部分，系统构建 5 个模型（M1 仅 SNP、M2 仅 INDEL、M3 仅 SV、M4 三类变异融合、M5 融合模型+G×E），横向比较 4 类算法（BGLR/RKHS、偏最小二乘 PLS、随机森林 RF、深度学习 DL）在 4 种育种交叉验证方案（CV1、CV2、CV0、CV00；100 次 70%/30% 划分）中的表现，并进一步在 r²=0.1–0.9（10,976–218,981 个 SNP）下评估标记密度敏感性。

## 实验与结果
表型方差剖分显示，基因型解释了果重总变异的 92.1%（总 R²=0.96，广义遗传力 H²=0.98；佛罗里达 H²=0.989、佐治亚 H²=0.979），环境及 G×E 效应较小；跨环境表型相关性随驯化进程显著增强（SP 为 r=0.37–0.72，SLC 与 SLL 升至 0.76–0.99），说明现代栽培种环境稳定性更高。多变异 GWAS 在全部 12 条染色体上共鉴定出 15 个 SNP、10 个 INDEL 和 10 个 SV 显著位点，精准共定位已知主效基因 fw2.2/CNR、fw3.2/SlKLUH、fw11.3/CSR、lc/WUSCHEL 与 fas/CLAVATA3；同时在 5 号染色体发现两个仅存在于 SLL 改良群体中的稳定新位点：390 bp 缺失 chr5_45,551,013 在 4 个环境全部检出（最高 -log10P=18.85），INDEL 位点 chr5_55,361,233 在 3 个环境稳定检出（-log10P=8.54–13.12）。BGLR 估计三类变异基因组遗传力相近（SNP 0.9668、INDEL 0.9629、SV 0.9606）。GP 结果显示算法与交叉验证情景的影响远大于标记类型：PLS 与 BGLR 全面优于 RF 与 DL；在 CV1 中，M5 搭配 PLS/BGLR 达到 0.98±0.02（DL 仅 0.63–0.74）；在 CV2 中，M2（INDEL）配合 PLS 取得最高均值 0.57±0.37；在最具挑战性的未见品系跨环境预测 CV00 中，PLS/BGLR 配合 M2/M5 达 0.52–0.56，而 RF 与 DL 均低于 0.40；提高 SNP 密度主要利好 CV2（0.51 升至 0.60）和 CV00（0.51 升至 0.59）。

## 贡献与局限
本文系统整合 SNP、INDEL 与 SV 三类变异解析了番茄果重跨环境遗传结构与 5 号染色体改良阶段特异位点，明确了线性核/偏最小二乘模型在中小样本多环境基因组预测中的稳健优势，并开源了分析代码仓库。研究局限在于：三个驯化亚群样本量不均衡（SLC 117 份，SP 仅 28 份、SLL 仅 21 份）；安塔利亚和瓦伦西亚试验点仅设单重复；基于短读长测序在重复区域检出 INDEL/SV 存在固有盲区；4 号和 11 号染色体近着丝粒区域存在长程 LD，候选基因仍需精细定位或 CRISPR 功能验证；此外 INDEL 在部分情景下的小幅优势具有群体特异性，需在独立育种群体及等密度标记条件下进一步复现。

---
DOI: 10.1007/s00122-026-05326-2 | 📄 [TAG_2026_multi-variant-gwas-genomic-prediction_s00122-026-05326-2.pdf](papers/TAG_2026_multi-variant-gwas-genomic-prediction_s00122-026-05326-2.pdf)
