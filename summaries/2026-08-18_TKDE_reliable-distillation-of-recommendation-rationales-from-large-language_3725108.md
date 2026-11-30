# Reliable Distillation of Recommendation Rationales From Large Language Models for Conversational Recommendation 总结

## 基本信息
- **标题**: Reliable Distillation of Recommendation Rationales From Large Language Models for Conversational Recommendation
- **作者**: Hyeongjun Yang、Donghyun Kim、Kyuhwan Yeom 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-18
- **日期来源**: Date of publication 18 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3725108 | 📄 [LOCAL_10.1109_tkde.2026.3725108.pdf](papers/LOCAL_10.1109_tkde.2026.3725108.pdf)
## 一句话概括
RADAR 将大模型提取的可靠推荐理由蒸馏到小型推理器,改善对话推荐中的上下文理解。

## 问题与动机
知识图谱推荐擅长领域知识但难把握会话条件,直接使用 LLM 又可能缺少领域与协同信息。

## 方法
从会话提取条件和偏好实体,以过滤和评分筛选理由,再训练独立小推理器;融合用户、商品表示及领域知识生成解释。

## 实验与结果
两个对话推荐基准上推荐与响应表现优于比较方法,分析支持理由蒸馏对完整捕获用户条件的作用。

## 贡献与局限
评测主要来自电影推荐;理由过滤依赖标准回复,真实应用可能无法取得;过滤后仍残留虚构内容,长尾商品和偏好漂移仍是困难。

---
DOI: 10.1109/tkde.2026.3725108 | 📄 [LOCAL_10.1109_tkde.2026.3725108.pdf](papers/LOCAL_10.1109_tkde.2026.3725108.pdf)
