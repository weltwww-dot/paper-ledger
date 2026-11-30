# GEM-Distill: Graph Ensemble Multi-Level Distillation for MLP-Based Graph Classification 总结

## 基本信息
- **标题**: GEM-Distill: Graph Ensemble Multi-Level Distillation for MLP-Based Graph Classification
- **作者**: Minghao Qin、Donghai Guan、Weiwei Yuan 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-10
- **日期来源**: Date of publication 10 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3722236 | 📄 [LOCAL_10.1109_tkde.2026.3722236.pdf](papers/LOCAL_10.1109_tkde.2026.3722236.pdf)
## 一句话概括
GEM-Distill 通过图、子图和节点多粒度专家蒸馏,使 MLP 以较低推理成本完成图分类。

## 问题与动机
GNN 消息传递部署昂贵,既有 GNN到MLP 蒸馏偏重节点分类,图级监督稀疏且不同粒度目标可能冲突。

## 方法
为不同粒度分配专家学生,采用从粗到细顺序训练;仅训练时使用虚拟邻居混合语义相关图,补充全局监督。

## 实验与结果
标准与大规模图分类基准上,性能与既有 G2M 方法持平或更好,同时保留 MLP 式高效推理,另做稳健性与等参数比较。

## 贡献与局限
依赖教师知识和训练阶段多粒度结构监督;推理效率优势需与教师训练、蒸馏成本分别衡量。

---
DOI: 10.1109/tkde.2026.3722236 | 📄 [LOCAL_10.1109_tkde.2026.3722236.pdf](papers/LOCAL_10.1109_tkde.2026.3722236.pdf)
