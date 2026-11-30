# Structured goal-guided reinforcement learning with large language models 总结

## 基本信息
- **标题**: Structured goal-guided reinforcement learning with large language models
- **作者**: Yajie Qi、Wei Wei、Lin Li 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-15
- **日期来源**: Available online 15 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109769 | 📄 [LOCAL_10.1016_j.neunet.2026.109769.pdf](papers/LOCAL_10.1016_j.neunet.2026.109769.pdf)
## 一句话概括
SGRL 用可复用的结构化目标和目标条件动作约束,让大语言模型更经济地引导长期探索。

## 问题与动机
频繁调用语言模型成本高,语义目标与强化学习策略脱节也会造成指导不稳定。

## 方法
结构化目标规划器生成带权目标,动作裁剪器将目标落实为策略可使用的约束;复用目标生成函数以减少语言模型调用。

## 实验与结果
在 Crafter、Craftax-Classic 及两个奖励修改变体中考察探索效率和成就推进,报告较低 token 消耗下的长期任务改进。

## 贡献与局限
通过目标结构提高语言指导与动作学习的耦合;目前环境集中于相关游戏,轻量语言模型和更广环境评估仍待研究。

---
DOI: 10.1016/j.neunet.2026.109769 | 📄 [LOCAL_10.1016_j.neunet.2026.109769.pdf](papers/LOCAL_10.1016_j.neunet.2026.109769.pdf)
