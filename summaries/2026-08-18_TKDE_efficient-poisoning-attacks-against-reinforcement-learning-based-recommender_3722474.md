# Efficient Poisoning Attacks Against Reinforcement Learning-Based Recommender Systems 总结

## 基本信息
- **标题**: Efficient Poisoning Attacks Against Reinforcement Learning-Based Recommender Systems
- **作者**: Quan Yuan、Linkang Du、Min Chen 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-18
- **日期来源**: Date of publication 18 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1109/tkde.2026.3722474 | 📄 [LOCAL_10.1109_tkde.2026.3722474.pdf](papers/LOCAL_10.1109_tkde.2026.3722474.pdf)
## 一句话概括
研究揭示深度强化学习推荐系统会受训练交互污染影响,现有鲁棒训练与检测仍有防护缺口。

## 问题与动机
长期交互建模提升推荐能力,但引入不可信交互记录后,其长期决策也可能被系统性误导。

## 方法
论文以优化建模和受控实验评估污染风险,比较不同知识条件下的影响,并检验鲁棒训练及评分、序列特征检测的防护效果。

## 实验与结果
多个真实数据集实验表明,少量污染记录可显著改变目标商品命中情况,部分知识条件下风险仍存在,测试防护未完全消除影响。

## 贡献与局限
实验依赖所设威胁模型、数据集与推荐算法;结果强调交互数据可信度和联合防护需求,不应外推为所有部署的统一风险水平。

---
DOI: 10.1109/tkde.2026.3722474 | 📄 [LOCAL_10.1109_tkde.2026.3722474.pdf](papers/LOCAL_10.1109_tkde.2026.3722474.pdf)
