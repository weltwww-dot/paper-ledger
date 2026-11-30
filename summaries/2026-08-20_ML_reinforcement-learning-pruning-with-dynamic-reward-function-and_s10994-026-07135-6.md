# Reinforcement Learning Pruning with Dynamic Reward Function and Joint Selecting Mechanism 总结

## 基本信息
- **标题**: Reinforcement Learning Pruning with Dynamic Reward Function and Joint Selecting Mechanism
- **作者**: Rui Cai、Yixin Zhao
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-20
- **日期来源**: Published online: 20 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07135-6 | 📄 [LOCAL_10.1007_s10994-026-07135-6.pdf](papers/LOCAL_10.1007_s10994-026-07135-6.pdf)
## 一句话概括
通过动态奖励让强化学习自动分配各层剪枝比例,再利用通道相似图决定实际删减对象。

## 问题与动机
卷积模型各层对压缩的敏感性不同,统一或人工指定比例会错过较好的精度与开销折中。

## 方法
把压缩后的精度和参数量纳入奖励,并动态调整权重。对通道建立相似度连通图,从各子图保留有代表性的通道。

## 实验与结果
CIFAR-10 的 ResNet56 报告在 93.64% 准确率下减少 61.63% 的 FLOPs。论文通过多种数据与模型比较奖励和通道选择方案。

## 贡献与局限
将比例搜索与通道选择联动。搜索成本和推理效果依赖网络结构及目标设备,FLOPs 降幅需要实际时延测量配合解释。

---
DOI: 10.1007/s10994-026-07135-6 | 📄 [LOCAL_10.1007_s10994-026-07135-6.pdf](papers/LOCAL_10.1007_s10994-026-07135-6.pdf)
