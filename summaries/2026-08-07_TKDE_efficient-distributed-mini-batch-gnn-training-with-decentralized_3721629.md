# Efficient Distributed Mini-Batch GNN Training With Decentralized Batch Processing 总结

## 基本信息
- **标题**: Efficient Distributed Mini-Batch GNN Training With Decentralized Batch Processing
- **作者**: Hongzheng Li、Siyu Lou、Yingxia Shao 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-07
- **日期来源**: Date of publication 7 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3721629 | 📄 [LOCAL_10.1109_tkde.2026.3721629.pdf](papers/LOCAL_10.1109_tkde.2026.3721629.pdf)
## 一句话概括
DEGNN 把小批 GNN 计算推向数据所在工作节点,降低分布式训练通信瓶颈。

## 问题与动机
集中管理一批计算时,通信量随多层邻居膨胀,深层 GNN 的计算图可能带来不可接受的数据传输。

## 方法
去中心化批处理使用 LAMP 本地多层邻居准备,结合量化历史嵌入满足层间依赖,再以双层计算图融合和异步流水隐藏开销。

## 实验与结果
多数据集实验中保持模型精度,相比先进分布式训练系统最高加速6.05倍。

## 贡献与局限
注意力模型的全局归一化与实时表示依赖尚未解决;异构图及动态图需要扩展算子、误差理论与流水线。

---
DOI: 10.1109/tkde.2026.3721629 | 📄 [LOCAL_10.1109_tkde.2026.3721629.pdf](papers/LOCAL_10.1109_tkde.2026.3721629.pdf)
