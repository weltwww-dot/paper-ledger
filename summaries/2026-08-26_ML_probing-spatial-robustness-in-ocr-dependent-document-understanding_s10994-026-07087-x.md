# Probing Spatial Robustness in OCR-Dependent Document Understanding: Adversarial Attacks on Bounding Box Metadata Across Layout-Aware Architectures 总结

## 基本信息
- **标题**: Probing Spatial Robustness in OCR-Dependent Document Understanding: Adversarial Attacks on Bounding Box Metadata Across Layout-Aware Architectures
- **作者**: Dong Nguyen Tien、Dung D. Le、Dang Nguyen Hoang 等
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-26
- **日期来源**: Published online: 26 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07087-x | 📄 [LOCAL_10.1007_s10994-026-07087-x.pdf](papers/LOCAL_10.1007_s10994-026-07087-x.pdf)
## 一句话概括
比较五种文档理解模型对 OCR 文本框坐标误差的敏感性,定位模型布局接口带来的鲁棒性差异。

## 问题与动机
许多系统同时读取文字和位置。文本框受噪声影响时,即使识别文字不变,下游问答或字段抽取也可能变化。

## 方法
保持识别文本与任务不变,按词和文本行两种粒度评测边界框误差,在两类任务、四个数据集上比较不同布局接入方式。

## 实验与结果
在论文的同一坐标扰动设定下,LayoutLMv3 在 DocVQA 的词级条件下指标下降 34.52,DocLayLLM 的词级和行级平均变化为 0.51 和 0.82,模型之间差异明显。

## 贡献与局限
给部署端提供了测试 OCR 位置噪声的独立维度。坐标可用性和误差约束是实验假设,联合图像、文本和位置噪声的表现仍需验证。

---
DOI: 10.1007/s10994-026-07087-x | 📄 [LOCAL_10.1007_s10994-026-07087-x.pdf](papers/LOCAL_10.1007_s10994-026-07087-x.pdf)
