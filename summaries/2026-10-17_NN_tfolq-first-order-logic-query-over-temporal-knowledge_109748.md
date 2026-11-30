# TFOLQ: first-order logic query over temporal knowledge graph with neural logical operators and hybrid query execution 总结

## 基本信息
- **标题**: TFOLQ: first-order logic query over temporal knowledge graph with neural logical operators and hybrid query execution
- **作者**: Luyi Bai、Yang Gao
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-17
- **日期来源**: Available online 17 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109748 | 📄 [LOCAL_10.1016_j.neunet.2026.109748.pdf](papers/LOCAL_10.1016_j.neunet.2026.109748.pdf)
## 一句话概括
TFOLQ 用神经逻辑算子与混合查询执行,为时序知识图谱回答复杂一阶逻辑问题。

## 问题与动机
静态图谱方法难以同时处理时间变化、多种逻辑组合和多跳路径,稀疏或缺失事实使纯规则检索受限。

## 方法
在预训练时间嵌入上加入可学习的投影、交、并和否定算子,并将规则引导路径查询与神经逻辑推理组合。

## 实验与结果
在 ICEWS14、ICEWS05-15 和 GDELT 上比较不同逻辑查询类型,多数类型优于所比较基线;消融和学习率分析检验算子及混合执行的贡献。

## 贡献与局限
兼顾时序表示与可组合查询;开放世界下“未观测”与“为假”的区别仍需专门建模,更大动态图和结构自适应门控留待研究。

---
DOI: 10.1016/j.neunet.2026.109748 | 📄 [LOCAL_10.1016_j.neunet.2026.109748.pdf](papers/LOCAL_10.1016_j.neunet.2026.109748.pdf)
