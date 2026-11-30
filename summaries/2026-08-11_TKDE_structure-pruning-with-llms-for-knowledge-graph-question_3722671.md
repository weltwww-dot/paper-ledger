# Structure Pruning With LLMs for Knowledge Graph Question Answering 总结

## 基本信息
- **标题**: Structure Pruning With LLMs for Knowledge Graph Question Answering
- **作者**: Mufan Xu、Kehai Chen、Xuefeng Bai 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-11
- **日期来源**: Date of publication 11 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3722671 | 📄 [LOCAL_10.1109_tkde.2026.3722671.pdf](papers/LOCAL_10.1109_tkde.2026.3722671.pdf)
## 一句话概括
READS 把知识图谱问答改为受图谱约束的候选选择,减少自由生成产生的不可执行推理。

## 问题与动机
大模型多跳问答可能生成虚构子图或查询草图,使推理过程脱离真实知识图谱。

## 方法
将过程分为子图搜索、约束剪枝与答案选择,依据可达候选建立 token 约束解码树,以 LLM 评分遍历;监督来自标注 SPARQL。

## 实验与结果
WebQSP 的 Hits@1/F1 为0.840/0.845,CWQ 为0.802/0.820,优于所比较较强 LLM 基线。

## 贡献与局限
训练依赖 SPARQL 标注,评测假定基准提供主题实体;实体链接误差和缺失图谱知识下的表现不能直接由此推断。

---
DOI: 10.1109/tkde.2026.3722671 | 📄 [LOCAL_10.1109_tkde.2026.3722671.pdf](papers/LOCAL_10.1109_tkde.2026.3722671.pdf)
