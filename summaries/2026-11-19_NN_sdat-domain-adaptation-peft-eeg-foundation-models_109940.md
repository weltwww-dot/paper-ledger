# SDAT: Synergistic domain-adaptation tuning for parameter-efficient EEG analysis 总结

## 基本信息
- **标题**: SDAT: Synergistic domain-adaptation tuning for parameter-efficient EEG analysis
- **作者**: Dingxin Chen、Ning Chen、Hongqing Zhu 等
- **期刊 / 会议**: Neural Networks 2026
- **卷期 / 文章号**: 207，文章号109940
- **发表**: 2026-11-19
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109940

## 一句话概括
本文提出面向脑电（EEG）基础模型的协同域自适应参数高效微调框架 SDAT，以不足全量微调 10% 的可训练参数联合抑制注意力坍塌并对齐跨受试者类条件特征分布，在四项临床与情感 EEG 基准上超越全量微调及主流 PEFT 与域自适应方法。

## 问题与动机
基于 Transformer 的大规模 EEG 基础模型（如 LaBraM、EEG-DINO、REVE-Base）在临床落地时面临三重瓶颈：全量微调计算与显存代价高昂；非平稳且易受伪迹干扰的 EEG 信号易诱发深层注意力坍塌（注意力过度集中于少数 token）；受试者间解剖与采集差异造成显著域偏移且目标域标注稀缺。现有通用 PEFT 方法（如 LoRA、Adapter、SSF、Coeff）仅侧重参数压缩，未能同步缓解 EEG 注意力退化并显式对齐未见受试者的类条件语义分布。

## 方法
SDAT 冻结预训练骨干前 L-1 个 Transformer 块的原始参数，仅联合微调插入的 PEAFT 模块、最后一个 Transformer 块及分类头（可训练参数均不足全量微调的 10%）。在受试者内表征稳定路径（PEAFT）中，将改进的通道仿射调制 MSSF 扩展至前 L-1 层的 Q、K、V 投影输出以抑制特征漂移，并结合系数微调（Coeff-tuning）为各注意力头学习独立的残差线性重组权重，缓解多头退化与注意力过度集中。在跨受试者对齐路径（CaDA）中，无需对抗训练，而是利用 EMA 教师模型为无标注目标受试者样本生成经置信度阈值 τ=0.7 筛选的高置信伪标签，与同类源域样本进行语义感知 Mixup 插值，再将混合样本 logits 经教师分类器原型余弦相似度矩阵 S（温度 T=1.0）变换后计算分类器引导语义损失，与源域交叉熵等权联合优化。

## 实验与结果
在 TUEV（6 类癫痫事件分类，跨受试者）、TUAB（2,383 受试者异常二分类，跨受试者）、FACED（123 受试者 9 类情感，跨受试者）与 SEED-V（16 受试者 5 类跨试次情感）四个公开基准上按 3 组随机种子评测，并在 LaBraM（可训练 0.53M vs 全量 5.80M）、EEG-DINO（0.44M vs 4.50M）与 REVE-Base（6.61M vs 69.52M）三个骨干上验证迁移性。在 TUEV 上，SDAT+LaBraM 取得 Balanced Acc 65.36±0.81%、Cohen's Kappa 64.51±0.65%、Weighted F1 82.55±0.27%，分别超越全量微调 LaBraM 6.73、9.41、4.58 个百分点，超越各指标最强 PEFT 基线 6.67、7.93、3.56 个百分点；在 TUAB 上达 Balanced Acc 81.90±0.11%、PR AUC 90.43±0.18%、ROC AUC 90.17±0.14%，较全量微调分别提升 1.54、2.89、2.46 个百分点；在 FACED 上 SDAT+REVE-Base 取得全场最佳 Balanced Acc 57.57±1.55%、Kappa 51.63±1.63%、F1 57.25±0.95%（超全量 REVE-Base 1.63/2.78/1.35 个百分点），SDAT+LaBraM 亦全面优于全量 LaBraM；在 SEED-V 上 SDAT+LaBraM 取得最高 Accuracy 41.21±0.16%、Kappa 25.84±0.75%、F1 41.65±0.18%。Holm-Bonferroni 校正的配对双侧 Wilcoxon 符号秩检验表明，SDAT 在四个数据集上的准确率提升均高度显著（p_adj < 0.001）；TUEV 注意力诊断显示平均 CLS-to-first-token 注意力由预训练 LaBraM 的 0.0120 降至 0.0041，验证了注意力集中度下降。

## 贡献与局限
主要贡献在于提出将受试者内注意力稳定（PEAFT）与无对抗类感知跨受试者对齐（CaDA）耦合的轻量微调范式，以不足 10% 的可训练参数在多任务多骨干 EEG 评测中稳定超越全量微调、域自适应与主流 PEFT 基线，并通过注意力热图、伪标签精度追踪与 t-SNE 可视化证实了双路径协同机理。其局限在于：现有证据局限于所评测的 Transformer 类 EEG 基础模型，CaDA 依赖目标域无标注数据及伪标签质量；SEED-V 采用受试者内跨试次划分且配对样本量较小（16 名受试者）；此外，方法尚未对严重类别不平衡分布进行系统建模，极端偏态下伪标签可靠性与跨受试者对齐稳定性仍有挑战。

---
DOI: 10.1016/j.neunet.2026.109940
