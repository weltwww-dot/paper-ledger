# Resolving Knowledge Conflicts in Domain-Specific Data Selection: A Case Study on Medical Instruction-Tuning 总结

## 基本信息
- **标题**: Resolving Knowledge Conflicts in Domain-Specific Data Selection: A Case Study on Medical Instruction-Tuning
- **作者**: Qihuang Zhong、Liang Ding、Fei Liao 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-05
- **日期来源**: Date of publication 5 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3720785 | 📄 [LOCAL_10.1109_tkde.2026.3720785.pdf](papers/LOCAL_10.1109_tkde.2026.3720785.pdf)
## 一句话概括
KDS 根据模型原有知识与指令数据的冲突进行筛选,提高领域指令微调的数据效率。

## 问题与动机
通用数据筛选忽略上下文与参数知识冲突,可能损害模型既有能力并增加幻觉。

## 方法
分别度量上下文—记忆对齐和记忆内部一致性,过滤高冲突数据,再采样高质量、多样性指令用于医学问答微调。

## 实验与结果
3个通用 LLM 及多个医学问答基准上优于比较筛选方法,分析显示泛化、数据效率和幻觉指标改善。

## 贡献与局限
实验模型知识截止约2023年底;无法可靠识别先验与参考答案都错的样本,可能强化错误知识,未验证最新或医学专用模型。

---
DOI: 10.1109/tkde.2026.3720785 | 📄 [LOCAL_10.1109_tkde.2026.3720785.pdf](papers/LOCAL_10.1109_tkde.2026.3720785.pdf)
