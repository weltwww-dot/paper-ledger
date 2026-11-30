# C 3 -Predictor: An Efficient Framework for Performance Prediction of Concurrent Queries 总结

## 基本信息
- **标题**: C 3 -Predictor: An Efficient Framework for Performance Prediction of Concurrent Queries
- **作者**: Shaojie Qiao、Ziyu Song、Daiyuan Zhang 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-31
- **日期来源**: Date of publication 31 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3729814 | 📄 [LOCAL_10.1109_tkde.2026.3729814.pdf](papers/LOCAL_10.1109_tkde.2026.3729814.pdf)
## 一句话概括
C3-Predictor 以置信度门控结合成本模型与 GNN,兼顾并发查询性能预测的精度与时延。

## 问题与动机
现有方法偏重单查询;成本模型快速但难以建模资源竞争,神经网络精确却带来较高预测开销。

## 方法
先用模板查询和线性成本因子估计并发开销,再评估置信度,仅在低置信度时调用保留关键并发特征的 GNN 校正偏差。

## 实验与结果
不同工作负载及并发级别实验中,相较所比较先进模型取得最低预测误差和预测时延。

## 贡献与局限
当前面向集中式数据库,依赖高质量模板与可靠成本估计;分布式 HTAP 中复杂资源竞争仍待研究。

---
DOI: 10.1109/tkde.2026.3729814 | 📄 [LOCAL_10.1109_tkde.2026.3729814.pdf](papers/LOCAL_10.1109_tkde.2026.3729814.pdf)
