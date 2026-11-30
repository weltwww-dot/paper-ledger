# Dynamic gain neuromodulation attenuates stability gaps during continual joint training 总结

## 基本信息
- **标题**: Dynamic gain neuromodulation attenuates stability gaps during continual joint training
- **作者**: Alejandro Rodriguez-Garcia、Anindya Ghosh、Srikanth Ramaswamy
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-14
- **日期来源**: Available online 14 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109767 | 📄 [LOCAL_10.1016_j.neunet.2026.109767.pdf](papers/LOCAL_10.1016_j.neunet.2026.109767.pdf)
## 一句话概括
动态增益缩放减轻持续联合训练在任务切换时对旧任务产生的暂时性能下跌。

## 问题与动机
即使保留全部旧数据进行联合训练,标准优化器仍出现稳定性缺口,因此需要分离优化动力学与记忆不足的影响。

## 方法
借鉴去甲肾上腺素短时增益调节,构造双时间尺度机制,动态重参数化前向权重并短暂调整有效更新幅度,以缓和切换时的曲率放大。

## 实验与结果
在领域/类别增量 MNIST、CIFAR 和 mini-ImageNet 上,以任务无关联合训练评估切换稳定性,观察较小稳定性缺口且保持竞争力准确率。

## 贡献与局限
将瞬时遗忘作为独立优化问题研究;完整旧数据可访问的联合训练不同于有限记忆持续学习,不能据此宣称解决一般灾难性遗忘。

---
DOI: 10.1016/j.neunet.2026.109767 | 📄 [LOCAL_10.1016_j.neunet.2026.109767.pdf](papers/LOCAL_10.1016_j.neunet.2026.109767.pdf)
