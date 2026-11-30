# The Unreasonable Effectiveness of Randomized Representations in Online Continual Graph Learning 总结

## 基本信息
- **标题**: The Unreasonable Effectiveness of Randomized Representations in Online Continual Graph Learning
- **作者**: Giovanni Donghi、Daniele Zambon、Luca Pasa 等
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-09-15
- **日期来源**: Published online: 15 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07128-5 | 📄 [ML_2026_public_s10994-026-07128-5.pdf](papers/ML_2026_public_s10994-026-07128-5.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
冻结随机初始化的邻域编码器,可让在线图分类仅更新轻量分类头并减少遗忘。

## 问题与动机
节点持续到达、图分布随时间变化时,离线重训难以执行,在线更新编码器又会使早期节点的表征漂移。

## 方法
对节点邻域用固定随机图编码器聚合,在线更新分类器,并比较类增量、时间增量及离线联合训练。

## 实验与结果
在包含 CoraFull、Amazon Computer、Reddit 等六个节点分类图的评测中,冻结编码配合在线分类器在多个序列超越端到端持续学习基线,个别比较提升可达约 30%。

## 贡献与局限
说明节点分类的遗忘有一部分可由稳定表示缓解,且无需经验回放缓冲区。图级、边级和回归任务仍需验证。

---
DOI: 10.1007/s10994-026-07128-5 | 📄 [ML_2026_public_s10994-026-07128-5.pdf](papers/ML_2026_public_s10994-026-07128-5.pdf)
