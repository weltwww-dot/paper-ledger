# EdgeBoost4PAD: An Adaptive Strategy for Enhancing Semi-Supervised Priority-Aware Anomaly Detection 总结

## 基本信息
- **标题**: EdgeBoost4PAD: An Adaptive Strategy for Enhancing Semi-Supervised Priority-Aware Anomaly Detection
- **作者**: Liujun Ji、Chenting Dong、Martin Pavlovski 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-09-01
- **日期来源**: Date of publication 1 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3729880 | 📄 [LOCAL_10.1109_tkde.2026.3729880.pdf](papers/LOCAL_10.1109_tkde.2026.3729880.pdf)
## 一句话概括
EBPAD 通过拉开边缘未标注样本与目标异常的距离,增强具有优先级的半监督异常检测。

## 问题与动机
实际异常的重要性不同,而边缘正常样本与异常重叠会造成大量误报;只学习正常/异常二分难以处理这种混淆。

## 方法
构造边缘锚点并对已标注目标异常实施冲突感知划分,在分数空间或表示空间调整训练目标,可嵌入多种检测器。

## 实验与结果
优先级感知设置下,平均 AUROC 与 AUPRC 分别提高7%和38.7%;无优先级设置分别提高6.4%和36.5%。

## 贡献与局限
需要基础模型具有可修改损失、有效逐样本距离或异常分数及正常锚点;原本已充分分离的数据上增益可能有限。

---
DOI: 10.1109/tkde.2026.3729880 | 📄 [LOCAL_10.1109_tkde.2026.3729880.pdf](papers/LOCAL_10.1109_tkde.2026.3729880.pdf)
