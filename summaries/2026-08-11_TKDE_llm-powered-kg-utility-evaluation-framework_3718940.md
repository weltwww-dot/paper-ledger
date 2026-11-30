# LLM-Powered KG Utility Evaluation Framework 总结

## 基本信息
- **标题**: LLM-Powered KG Utility Evaluation Framework
- **作者**: Pangjing Wu、Xiaodong Li、Wenqi Fan 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-11
- **日期来源**: Date of publication 11 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3718940 | 📄 [LOCAL_10.1109_tkde.2026.3718940.pdf](papers/LOCAL_10.1109_tkde.2026.3718940.pdf)
## 一句话概括
通过知识图谱支持的交互问答,评估图谱对知识密集任务的相对效用。

## 问题与动机
手工设计任务、缺少结构层面评估和图谱对齐训练,使现有效用评估不够准确且要求暴露大量图谱数据。

## 方法
按语义概念划分图谱并采样子图生成问题,用另一图谱在 LLM 引导检索下回答,再校准评分估计效用。

## 实验与结果
构建跨领域4组图谱对基准;相比17种基线,评估准确性更高且显著减少三元组采样。

## 贡献与局限
当前主要是两两比较,以 KGQA 作为效用代理;多图谱排序、领域匹配大基准、动态更新及推理成本仍待研究。

---
DOI: 10.1109/tkde.2026.3718940 | 📄 [LOCAL_10.1109_tkde.2026.3718940.pdf](papers/LOCAL_10.1109_tkde.2026.3718940.pdf)
