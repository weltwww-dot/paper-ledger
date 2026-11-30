# Multi-rhythm metastability quantization network for motor imagery decoding: Insights from neural dynamics 总结

## 基本信息
- **标题**: Multi-rhythm metastability quantization network for motor imagery decoding: Insights from neural dynamics
- **作者**: Yihang He、Kairui Wu、Shuwei Wu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-17
- **日期来源**: Available online 17 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109876 | 📄 [LOCAL_10.1016_j.neunet.2026.109876.pdf](papers/LOCAL_10.1016_j.neunet.2026.109876.pdf)
## 一句话概括
MMQ-Net 将多节律 EEG 量化为共享亚稳态,并建模节律间耦合以解码运动想象。

## 问题与动机
先识别状态再建模动力学会割裂表示学习;简单拼接频带还容易忽略跨节律和跨时间的相互作用。

## 方法
节律专用 tokenizer 用向量量化产生离散状态,共享码本对齐不同节律;节律耦合矩阵与状态转移编码器捕获交互和演化。

## 实验与结果
BCI-IV-2a、BCI-IV-2b、OpenBMI 跨会话准确率分别为 81.48±11.10%、84.98±13.04%、78.41±13.49%;状态可视化呈现任务和节律相关结构。

## 贡献与局限
将神经动力学表征与端到端分类相结合;部分与强基线的差异未达到显著,结果主要是公开数据集离线评估,状态解释不等于直接证明生理因果机制。

---
DOI: 10.1016/j.neunet.2026.109876 | 📄 [LOCAL_10.1016_j.neunet.2026.109876.pdf](papers/LOCAL_10.1016_j.neunet.2026.109876.pdf)
