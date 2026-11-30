# Lightweight autonomous construction and application of a knowledge graph for soil acidification constraint management based on LLM agents 总结

## 基本信息
- **标题**: Lightweight autonomous construction and application of a knowledge graph for soil acidification constraint management based on LLM agents
- **作者**: Xiaoqiang Zhang、Siyu Chen、Fuming Xie 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112531
- **发表**: 2026-10-15
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112531
- **PDF**: [COMPAG_2026_public_j.compag.2026.112531.pdf](papers/COMPAG_2026_public_j.compag.2026.112531.pdf)

## 一句话概括
研究以大语言模型智能体自动组织土壤酸化治理知识，降低基层构建和查询知识图谱的门槛。

## 问题与动机
酸化机理、改良措施和政策散落在异构资料中，术语也不统一。传统图谱建设与维护依赖专家和计算资源，难以适应基层现场查询。

## 方法
在专家制定的上层本体约束下，利用关联矩阵扩展关键词，再从多源资料抽取并对齐实体关系。系统将重计算放在云端，移动端负责交互，并在海南澄迈开展部署与基准比较。

## 实验与结果
参考子集评测中，精确率、召回率和F1分别为60.67%、74.16%和66.74%，低于少样本ChatGLM-4基线的87.0%、84.5%和85.7%。系统可在30分钟内完成自动构建，体现速度与抽取质量之间的取舍。

## 贡献与局限
贡献是把语义扩展、动态资料获取和基层交互接成轻量流程。共现关系可能被误判为因果，仍需术语归一、关系核验与来源质量控制。这些结果不能证明田间改良效果。

---
DOI: 10.1016/j.compag.2026.112531 | 📄 [COMPAG_2026_public_j.compag.2026.112531.pdf](papers/COMPAG_2026_public_j.compag.2026.112531.pdf)
