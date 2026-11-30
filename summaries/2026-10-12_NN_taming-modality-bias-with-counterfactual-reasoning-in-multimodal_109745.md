# Taming modality bias with counterfactual reasoning in multimodal knowledge graph completion 总结

## 基本信息
- **标题**: Taming modality bias with counterfactual reasoning in multimodal knowledge graph completion
- **作者**: Bin Chen、Jingqi Wu、Hanting Shen 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-12
- **日期来源**: Available online 12 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109745 | 📄 [LOCAL_10.1016_j.neunet.2026.109745.pdf](papers/LOCAL_10.1016_j.neunet.2026.109745.pdf)
## 一句话概括
CoMu 通过模态移除式反事实比较与提示补全,缓解多模态知识图谱的缺失和贡献失衡。

## 问题与动机
不同实体可用模态不一致,同一实体的图像/文本信息量也不同,固定融合容易依赖伪相关。

## 方法
轻量提示对齐恢复缺失原始特征;比较移除某模态后的置信度变化以调整融合,并用一致性正则保持语义。

## 实验与结果
在三个真实多模态图谱基准中,与 19 种方法比较补全表现,并检查模态可用性和信息量失衡下的适应能力。

## 贡献与局限
把缺失恢复与自适应贡献估计连接;语言生成描述可能引入噪声,干预粒度仅到模态层,模型内的“因果贡献”不等同真实世界干预因果。

---
DOI: 10.1016/j.neunet.2026.109745 | 📄 [LOCAL_10.1016_j.neunet.2026.109745.pdf](papers/LOCAL_10.1016_j.neunet.2026.109745.pdf)
