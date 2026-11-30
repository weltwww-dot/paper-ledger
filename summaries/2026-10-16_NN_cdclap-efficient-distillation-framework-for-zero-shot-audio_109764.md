# CDCLAP: Efficient distillation framework for zero-shot audio event classification 总结

## 基本信息
- **标题**: CDCLAP: Efficient distillation framework for zero-shot audio event classification
- **作者**: Fei Chen、Hui Xue、Pengfei Fang
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-16
- **日期来源**: Available online 16 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109764 | 📄 [LOCAL_10.1016_j.neunet.2026.109764.pdf](papers/LOCAL_10.1016_j.neunet.2026.109764.pdf)
## 一句话概括
CDCLAP 将视觉知识与大型音文教师蒸馏到轻量声音模型,实现资源受限的零样本事件分类。

## 问题与动机
音文预训练具有泛化能力,但大编码器难以部署在边缘设备,小模型又容易损失语义表达能力。

## 方法
以 ImageNet 预训练 MobileNetV3 迁移视觉知识,配合 HTSAT/GPT-2 CLAP 教师蒸馏,并通过生成描述扩充音文训练配对。

## 实验与结果
ESC50、US8K 和 TUT17 三个数据集验证零样本分类;与蒸馏和对比学习方法比较,报告轻量模型中的竞争力及更低模型复杂度。

## 贡献与局限
将跨模态知识迁移和描述增强结合;噪声、重叠事件及开放集声音识别仍为后续工作,轻量化结论依赖具体设备与比较设置。

---
DOI: 10.1016/j.neunet.2026.109764 | 📄 [LOCAL_10.1016_j.neunet.2026.109764.pdf](papers/LOCAL_10.1016_j.neunet.2026.109764.pdf)
