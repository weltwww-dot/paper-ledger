# Profiling privacy preservation against gradient inversion attacks in tabular federated learning 总结

## 基本信息
- **标题**: Profiling privacy preservation against gradient inversion attacks in tabular federated learning
- **作者**: Ivo Österberg Nilsson、Maximilian Birr Engvall、Viktor Valadi 等
- **期刊 / 会议**: International Journal of Information Security 2026
- **卷期 / 文章号**: 25，文章号192
- **发表**: 2026-11-21
- **日期来源**: Springer 出版社 citation_online_date，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01360-9

## 一句话概括
论文评估表格联邦学习中模型更新的隐私泄漏，指出数据留在本地并不等于安全。聚合程度、训练阶段、模型架构和输入表示共同影响重建风险。

## 问题与动机
面对混合数值与类别特征，哪些训练配置能降低信息暴露，同时保留预测效用？特征恢复得分又是否足以说明完整记录被恢复？

## 方法
在诚实但好奇的服务器威胁模型下，以客户端数据处理量对齐训练进度，对照FedSGD与FedAvg，以及MLP、ResNet和FT-Transformer。分别评估数值及类别特征恢复、整行精确匹配和简单先验基线，并结合预测效用解释风险。

## 实验与结果
研究覆盖Adult、私有多分类数据、California Housing和MIMIC-IV。结果显示，更强的本地聚合通常降低独热编码模型的泄漏，增加本地训练轮次却不能稳定保护隐私。FT-Transformer总体更难重建，但变化并非单调。临床稀疏特征的边际先验基线已约为0.94，特征得分不能直接解释为身份识别或完整病历恢复。

## 贡献与局限
研究将架构与表示纳入隐私评估，并强调同时报告基线、整行恢复和效用。较低重建率只适用于本文评测条件，不构成形式化隐私保证。安全聚合、差分隐私及其他攻击家族未纳入验证。

---
DOI: 10.1007/s10207-026-01360-9
