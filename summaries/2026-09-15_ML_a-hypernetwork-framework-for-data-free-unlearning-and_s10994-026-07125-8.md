# A Hypernetwork Framework for Data-Free Unlearning and Continual Learning 总结

## 基本信息
- **标题**: A Hypernetwork Framework for Data-Free Unlearning and Continual Learning
- **作者**: Sayanta Adhikari、Vishnuprasadh Kumaravelu、P. K. Srijith
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-09-15
- **日期来源**: Published online: 15 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07125-8 | 📄 [LOCAL_10.1007_s10994-026-07125-8.pdf](papers/LOCAL_10.1007_s10994-026-07125-8.pdf)
## 一句话概括
UnCLe 让持续学习模型在无法取回原训练数据时撤销指定任务,同时尽量维持其他任务。

## 问题与动机
持续学习经常只能看到新一批数据,直接借用离线遗忘方案易误伤保留任务,也可能在下一轮学习重新获得已撤销能力。

## 方法
超网络以任务嵌入为条件生成参数,撤销时令指定嵌入对应的参数失去原任务信息,并通过稳定约束保护其余任务的参数生成。

## 实验与结果
在 Permuted MNIST、CIFAR-100、TinyImageNet 等视觉序列上比较任务删留准确率、遗忘扩散和重新记忆,报告多次学习与撤销下保留任务仅受有限扰动。

## 贡献与局限
统一了任务级持续学习与无原数据撤销的实证评价。设定依赖明确的任务标识,实验未涵盖任意单样本撤销或大规模开放任务流。

---
DOI: 10.1007/s10994-026-07125-8 | 📄 [LOCAL_10.1007_s10994-026-07125-8.pdf](papers/LOCAL_10.1007_s10994-026-07125-8.pdf)
