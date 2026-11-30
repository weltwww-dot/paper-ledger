# Certainty-Aware Partition and Sufficient Utilization of Noisy Samples 总结

## 基本信息
- **标题**: Certainty-Aware Partition and Sufficient Utilization of Noisy Samples
- **作者**: Jia Zhang、Gaoxia Jiang、Senyu Hou 等
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-26
- **日期来源**: Published online: 26 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07138-3 | 📄 [LOCAL_10.1007_s10994-026-07138-3.pdf](papers/LOCAL_10.1007_s10994-026-07138-3.pdf)
## 一句话概括
CAPSUN 提高噪声标签划分的可靠性,并用不确定样本的加权信息改善训练。

## 问题与动机
按训练损失筛出干净样本容易误分,标注难度不同也会造成干净与噪声集合中的类别比例偏移。

## 方法
从多个与噪声相关的二维特征视角选择可辨识划分,对未标注样本自适应加权,并在半监督训练中对齐两类集合的类别分布。

## 实验与结果
在 CIFAR-10/100、CIFAR-N、Clothing1M 和 ANIMAL-10N 上比较。人工噪声与真实噪声的主要设置中表现稳定,合成实验在 50% 和 90% 对称噪声下相对 DivideMix 有优势。

## 贡献与局限
同时处理划分错误、样本利用和类分布偏差。主要依据图像分类基准,其划分信号与权重在其他模态或罕见类别下仍需检验。

---
DOI: 10.1007/s10994-026-07138-3 | 📄 [LOCAL_10.1007_s10994-026-07138-3.pdf](papers/LOCAL_10.1007_s10994-026-07138-3.pdf)
