# Approximate Nearest Neighbor Search Over Temporal Vector Data 总结

## 基本信息
- **标题**: Approximate Nearest Neighbor Search Over Temporal Vector Data
- **作者**: Yuxiang Wang、Ziyuan He、Yongxin Tong 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-10
- **日期来源**: Date of publication 10 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3722749 | 📄 [LOCAL_10.1109_tkde.2026.3722749.pdf](papers/LOCAL_10.1109_tkde.2026.3722749.pdf)
## 一句话概括
时间戳图用统一历史索引支持带时间有效性条件的近似最近邻检索。

## 问题与动机
为每个时间戳分别建立向量索引虽方便检索,却造成高更新成本和重复存储,难以兼顾语义与时效。

## 方法
利用有效向量变化的时间局部性建立 timestamp graph,并以历史邻居树压缩邻接表;扩展至时间区间检索与邻居预计算。

## 实验与结果
5个数据集验证时间与空间效率;结论报告在95%召回下,最高 QPS 为对照的138.1倍。

## 贡献与局限
性能受时间分布和索引参数影响,最大加速对应特定召回配置;不应将摘要准确率和固定召回实验混为同一指标。

---
DOI: 10.1109/tkde.2026.3722749 | 📄 [LOCAL_10.1109_tkde.2026.3722749.pdf](papers/LOCAL_10.1109_tkde.2026.3722749.pdf)
