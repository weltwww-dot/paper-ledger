# Adaptive fusion heterogeneous graph attention network for detecting review spammer groups 总结

## 基本信息
- **标题**: Adaptive fusion heterogeneous graph attention network for detecting review spammer groups
- **作者**: Haoran Peng、Peng Zhang、Ru Ma 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-15
- **日期来源**: Available online 15 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.neunet.2026.109735 | 📄 [LOCAL_10.1016_j.neunet.2026.109735.pdf](papers/LOCAL_10.1016_j.neunet.2026.109735.pdf)
## 一句话概括
AFHGAN 联合个体异常和群体协同行为,在异构评论图中发现刷评团伙。

## 问题与动机
单条评论检测难以识别组织化操纵,纯拓扑社群划分又会丢失节点行为语义。

## 方法
FFAA 重标定特征维度并自适应融合局部行为与整体结构;S-Louvain 结合嵌入相似度和结构凝聚力形成候选团伙,再以自编码器排序。

## 实验与结果
在 Amazon、YelpChi、Yelp_four 上取得所用协议下最优 P/R/F1@1000;相对原 Louvain,S-Louvain 的 F1@1000 改善分别为 10.8%、8.5%、40.0%。

## 贡献与局限
保留行为语义有利于团伙构造;参考池采用纯度启发而非常规随机划分,静态历史图和两两相似度开销限制现实扩展,团伙解释尚不足。

---
DOI: 10.1016/j.neunet.2026.109735 | 📄 [LOCAL_10.1016_j.neunet.2026.109735.pdf](papers/LOCAL_10.1016_j.neunet.2026.109735.pdf)
