# Urban Traffic Modeling Using Graph-Based Algorithm and Queuing Theory 总结

## 基本信息
- **标题**: Urban Traffic Modeling Using Graph-Based Algorithm and Queuing Theory
- **作者**: Alireza Safarpour、Iman Gholampour
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-06
- **日期来源**: Date of publication 6 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3720614 | 📄 [LOCAL_10.1109_tkde.2026.3720614.pdf](papers/LOCAL_10.1109_tkde.2026.3720614.pdf)
## 一句话概括
T-Rank 把动态图排序与停车排队模型结合,以车牌摄像头数据刻画城市交通和停车状态。

## 问题与动机
忽略停车行为和暂态路况会使交通结构分析失真,大规模城市轨迹需要可动态更新且可解释的模型。

## 方法
修改 PageRank 架构形成交通图,用 RIRO 排队过程刻画停车,并以 Spark 与 HDFS 处理实时 ANPR 数据。

## 实验与结果
德黑兰超过460个摄像头覆盖120平方公里数据中,探索性车流量估计测试 MAPE 为17%;平均停车时长建模准确率99.1%。

## 贡献与局限
依赖既有摄像头覆盖,稀疏区域可能不准;主要目标是图排序和停车分析,预测扩展及其他城市验证仍待研究。

---
DOI: 10.1109/tkde.2026.3720614 | 📄 [LOCAL_10.1109_tkde.2026.3720614.pdf](papers/LOCAL_10.1109_tkde.2026.3720614.pdf)
