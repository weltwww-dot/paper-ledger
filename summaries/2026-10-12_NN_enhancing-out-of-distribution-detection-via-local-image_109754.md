# Enhancing out-of-distribution detection via local-image set 总结

## 基本信息
- **标题**: Enhancing out-of-distribution detection via local-image set
- **作者**: Qichao Chen、Yanqi Wu、Kuan Li 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-12
- **日期来源**: Available online 12 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109754 | 📄 [LOCAL_10.1016_j.neunet.2026.109754.pdf](papers/LOCAL_10.1016_j.neunet.2026.109754.pdf)
## 一句话概括
通过局部图像集合选择更有判别力的视图,减少小前景、大背景图像被误判为分布外的情况。

## 问题与动机
整图表示易被大面积背景主导,使本属训练分布的微小目标产生较高误报。

## 方法
推理时随机生成多个局部裁剪,依据预测熵等置信信息选择视图,再交给已有 OOD 评分流程;不需修改模型主体。

## 实验与结果
跨多种视觉架构实验显示对分布外检测的改善,重点分析复杂前景/背景组合导致的误报及局部选择的作用。

## 贡献与局限
提出通用推理插件并揭示空间构图失败模式;重复随机裁剪有冗余计算,选择最有信心局部也需警惕遗漏全局异常,适用性取决于任务。

---
DOI: 10.1016/j.neunet.2026.109754 | 📄 [LOCAL_10.1016_j.neunet.2026.109754.pdf](papers/LOCAL_10.1016_j.neunet.2026.109754.pdf)
