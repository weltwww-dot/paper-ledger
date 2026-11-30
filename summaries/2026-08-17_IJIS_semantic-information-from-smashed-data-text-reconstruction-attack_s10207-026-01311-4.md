# Semantic information from smashed data: text reconstruction attack on phishing detection models in split learning 总结

## 基本信息
- **标题**: Semantic information from smashed data: text reconstruction attack on phishing detection models in split learning
- **作者**: Yushin Kim、Jungin Kim、Yongseok Kwon 等
- **期刊 / 会议**: International Journal of Information Security 2026
- **发表**: 2026-08-17
- **日期来源**: Published online: 17 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01311-4 | 📄 [IJIS_2026_public_s10207-026-01311-4.pdf](papers/IJIS_2026_public_s10207-026-01311-4.pdf)
- **PDF许可**: [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 一句话概括
评估拆分学习钓鱼检测中间激活是否会泄露网页语义。

## 问题与动机
客户端不直接上传原文仍需传递内部表征,已有视觉结果无法回答语言检测中的网页信息泄露问题。

## 方法
在控制实验中以重建测试比较中间激活可携带的信息量,用多种相似度与消融观察模型及设置差异。

## 实验与结果
在论文所用真实钓鱼网页数据集中,重建评估相较传统基线在 Jaccard、Levenshtein 和余弦相似度上大致提升 0.1。

## 贡献与局限
给拆分学习部署提供了独立于任务准确率的隐私评估证据。结果随拆分位置、模型和有无辅助信息变化,其他文本任务需要独立检查。

---
DOI: 10.1007/s10207-026-01311-4 | 📄 [IJIS_2026_public_s10207-026-01311-4.pdf](papers/IJIS_2026_public_s10207-026-01311-4.pdf)
