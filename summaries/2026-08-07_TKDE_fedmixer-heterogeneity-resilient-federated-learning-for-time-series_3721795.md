# FedMixer: Heterogeneity-Resilient Federated Learning for Time Series Forecasting 总结

## 基本信息
- **标题**: FedMixer: Heterogeneity-Resilient Federated Learning for Time Series Forecasting
- **作者**: Boyu Fan、Maryam Sabzevari、Xiang Su 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-07
- **日期来源**: Date of publication 7 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3721795 | 📄 [TKDE_2026_public_tkde.2026.3721795.pdf](papers/TKDE_2026_public_tkde.2026.3721795.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
FedMixer 对时间序列客户端自适应聚类并采用异构模型互蒸馏,减轻联邦预测中的分布异质性。

## 问题与动机
时间序列用户模式差异明显,统一联邦模型难以兼顾本地特征,同时集中收集数据又受到隐私限制。

## 方法
利用 TimeMixer 多尺度特征,以自适应谱聚类分组客户端,为各组配置合适结构;跨结构模型通过互蒸馏共享知识。

## 实验与结果
4个数据集上,相比 FedAvg 的 MAE 平均降低17.9%;对异质性及客户端规模更稳健,并维持计算和通信效率。

## 贡献与局限
联邦训练方式本身不等同于形式化隐私保证;聚类和异构配置在持续分布漂移下仍需额外验证。

---
DOI: 10.1109/tkde.2026.3721795 | 📄 [TKDE_2026_public_tkde.2026.3721795.pdf](papers/TKDE_2026_public_tkde.2026.3721795.pdf)
