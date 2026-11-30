# Fast multi-view clustering via smooth low-rank tensor learning 总结

## 基本信息
- **标题**: Fast multi-view clustering via smooth low-rank tensor learning
- **作者**: Zhao Zhang、Shuguang Zhang、Gui-Fu Lu
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-10
- **日期来源**: Available online 10 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109751 | 📄 [LOCAL_10.1016_j.neunet.2026.109751.pdf](papers/LOCAL_10.1016_j.neunet.2026.109751.pdf)
## 一句话概括
FSLR-MVC 用平滑低秩锚点张量和跨视图对齐,实现较高效的多视图聚类。

## 问题与动机
锚点方法仍可能保留局部噪声及语义错位,若最终构造全样本图再谱分解,也会削弱可扩展性。

## 方法
平滑非凸低秩正则保护主结构,锚点几何正则保留局部关系;将各视图映射为共识表示后直接 k-means,避免 n×n 亲和矩阵。

## 实验与结果
多基准聚类和消融支持低秩、几何及语义对齐的互补性;固定其他规模因素时,算法复杂度随样本数量线性增长。

## 贡献与局限
将表示质量和大样本效率结合;线性样本复杂度仍取决于锚点、视图及迭代设置,锚点构造与超参数会影响聚类结构。

---
DOI: 10.1016/j.neunet.2026.109751 | 📄 [LOCAL_10.1016_j.neunet.2026.109751.pdf](papers/LOCAL_10.1016_j.neunet.2026.109751.pdf)
