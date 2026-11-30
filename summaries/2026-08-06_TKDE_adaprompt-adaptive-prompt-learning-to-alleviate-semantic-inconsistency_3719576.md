# AdaPrompt: Adaptive Prompt Learning to Alleviate Semantic Inconsistency for Conversational Recommendation 总结

## 基本信息
- **标题**: AdaPrompt: Adaptive Prompt Learning to Alleviate Semantic Inconsistency for Conversational Recommendation
- **作者**: Yongsen Zheng、Guohua Wang、Jinghui Qin 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-06
- **日期来源**: Date of publication 6 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3719576 | 📄 [LOCAL_10.1109_tkde.2026.3719576.pdf](papers/LOCAL_10.1109_tkde.2026.3719576.pdf)
## 一句话概括
AdaPrompt 自适应学习共享和任务专属提示,缓解对话生成与商品推荐之间的语义不一致。

## 问题与动机
手工提示模板关联薄弱,难以让会话模块与推荐模块从预训练语言模型中提取一致知识。

## 方法
APL 以知识感知提示调优学习任务无关及任务导向 token;PECRS 用两类 token 动态构建会话与推荐提示。

## 实验与结果
4个公开对话推荐数据集上达到优于所比较方法的表现,实验支持语义一致性得到改善。

## 贡献与局限
结论依赖给定语言模型与基准;提示对齐不能替代知识正确性验证,开放域和线上交互仍需检验。

---
DOI: 10.1109/tkde.2026.3719576 | 📄 [LOCAL_10.1109_tkde.2026.3719576.pdf](papers/LOCAL_10.1109_tkde.2026.3719576.pdf)
