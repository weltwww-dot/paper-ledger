# SegVLM: Deformable attentive visual enhancement for referring image segmentation using vision-language model 总结

## 基本信息
- **标题**: SegVLM: Deformable attentive visual enhancement for referring image segmentation using vision-language model
- **作者**: Alaa Dalaq, Muzammil Behzad
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-08
- **日期来源**: Available online 8 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109721 | 📄 [LOCAL_10.1016_j.neunet.2026.109721.pdf](papers/LOCAL_10.1016_j.neunet.2026.109721.pdf)
## 一句话概括
SegVLM 在视觉语言分割模型中加入可变形卷积、通道重标定与指代感知损失,提高文字指定目标的区域与边界定位。

## 问题与动机
指代分割既要理解语言对象,又要处理不同形状、边界和类别不平衡。仅依赖全局视觉语言相似度可能无法保留细粒度空间信息,模糊描述和复杂背景进一步增加定位难度。

## 方法
SE 模块动态重标定通道,可变形卷积适应几何变化,残差连接支持深层特征学习。RAF 损失共同约束区域对齐、边界精度及类别不平衡,使语言引导的掩膜优化兼顾整体与细节。

## 实验与结果
PhraseCut 上 mIoU为53.87%,Prec@50、@70、@90分别58.23%、40.81%、12.64%;MDETR-EfficientNet-B3 mIoU为53.70%,GROUNDHOG为54.50%。模型约149.74M参数,消融支持各模块贡献,但并非所有指标或模型比较都领先。

## 贡献与局限
贡献是结合局部几何增强与面向指代的复合损失。主表部分数值来自原始论文,精度列也有缺失;149.74M参数仍有部署成本,对开放词汇、极端遮挡与全新领域的普遍可靠性尚不能由当前基准保证。

---
DOI: 10.1016/j.neunet.2026.109721 | 📄 [LOCAL_10.1016_j.neunet.2026.109721.pdf](papers/LOCAL_10.1016_j.neunet.2026.109721.pdf)
