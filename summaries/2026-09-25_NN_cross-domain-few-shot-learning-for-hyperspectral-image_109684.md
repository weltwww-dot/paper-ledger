# Cross-domain few-shot learning for hyperspectral image classification based on mixup foundation model 总结

## 基本信息
- **标题**: Cross-domain few-shot learning for hyperspectral image classification based on mixup foundation model
- **作者**: Naeem Paeedeh, Mahardhika Pratama, Ary Shiddiqi 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-25
- **日期来源**: Available online 25 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109684 | 📄 [NN_2026_public_j.neunet.2026.109684.pdf](papers/NN_2026_public_j.neunet.2026.109684.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
MIFOMO 结合遥感基础模型、轻量适配和 mixup 域迁移,处理高光谱影像的跨域少样本分类。

## 问题与动机
不同传感器和成像条件造成域偏移,目标域标注又很昂贵。部分既有方案通过外部噪声扩充样本,或更新大量参数,可能弱化真实少样本困难并增加过拟合风险。

## 方法
冻结 HyperSIGMA 主干,用 coalescent projection 进行参数高效适配;mixup 构造源域与目标域之间的中间域,缓和分布差异。标签传播修正目标域伪标签,减少错误标签对后续迁移的影响。

## 实验与结果
以 Chikusei 为源域,Indian Pines、Pavia University、Salinas、Houston 为目标域,进行了20个随机种子的实验。每类5个标注样本的 Houston 任务中,MIFOMO OA为94.02±3.30%,CFSL-KT为82.63±1.68%;Indian Pines 消融中去掉标签传播,OA从94.80%降至68.08%。

## 贡献与局限
贡献是遥感预训练知识与中间域混合迁移的组合,避免全量微调。该方法属于传导学习,需要访问未标注目标查询集;部分基线来自原文10次种子结果,与本法20次设置不同,比较时应保留这一差异。

---
DOI: 10.1016/j.neunet.2026.109684 | 📄 [NN_2026_public_j.neunet.2026.109684.pdf](papers/NN_2026_public_j.neunet.2026.109684.pdf)
