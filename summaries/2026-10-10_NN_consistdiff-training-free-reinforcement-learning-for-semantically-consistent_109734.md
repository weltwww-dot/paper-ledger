# ConsistDiff: Training-free reinforcement learning for semantically consistent text-to-image generation 总结

## 基本信息
- **标题**: ConsistDiff: Training-free reinforcement learning for semantically consistent text-to-image generation
- **作者**: Junwei Wang, Kaibing Zhang, Pengfang Li 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-10
- **日期来源**: Available online 10 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109734 | 📄 [LOCAL_10.1016_j.neunet.2026.109734.pdf](papers/LOCAL_10.1016_j.neunet.2026.109734.pdf)
## 一句话概括
ConsistDiff 在扩散推理时用在线强化学习调整文本token权重,减少多实体提示中的遗漏与属性错配。

## 问题与动机
文生图模型可能生成高质量图像,却把颜色等属性绑定到错误对象,或遗漏部分实体。完整微调成本较高,因此作者研究冻结生成主干的逐提示优化。

## 方法
把去噪过程视为在线决策,利用字符位置距离形成上下文关系信号,并以注意力分离奖励调节token贡献。奖励降低不同实体注意力重叠,同时保留关键对象显著性,不需要重新训练扩散骨干。

## 实验与结果
使用Stable Diffusion 1.5、2.1,在DrawBench、COCO、GenEval与T2I-CompBench评估。GenEval总体分数分别从0.4110升至0.4409、从0.4676升至0.4930;SD2.1两对象分数为0.5303。空间关系任务并非全面领先,SD1.5空间分数11.05,Storm为14.51。

## 贡献与局限
贡献是轻量的推理时语义调节与跨两种骨干的验证。“无需训练”指无需骨干重训,推理仍执行在线优化;复杂遮叠与精细空间关系仍有限,且实验在RTX4090上进行,不能直接证明所有资源受限设备都可高效部署。

---
DOI: 10.1016/j.neunet.2026.109734 | 📄 [LOCAL_10.1016_j.neunet.2026.109734.pdf](papers/LOCAL_10.1016_j.neunet.2026.109734.pdf)
