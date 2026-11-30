# EACLOCK: An Efficient and Adaptive Page Replacement Algorithm to Understand Your Workload 总结

## 基本信息
- **标题**: EACLOCK: An Efficient and Adaptive Page Replacement Algorithm to Understand Your Workload
- **作者**: Gongsheng Yuan、Xin Li、Sai Wu 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-28
- **日期来源**: Date of publication 28 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3724159 | 📄 [LOCAL_10.1109_tkde.2026.3724159.pdf](papers/LOCAL_10.1109_tkde.2026.3724159.pdf)
## 一句话概括
EACLOCK 用缓存命中率反馈调整页面价值,改善偏斜和热点变化负载下的页面替换。

## 问题与动机
电商等数据库的访问高度偏斜且热点动态迁移,传统替换策略难以同时兼顾命中率、并发开销和 SSD 写回成本。

## 方法
在 CLOCK 框架中反馈调节页面权重,形成隐式多层缓存;FDW 变体采用热度指数衰减,FWA 变体区分读写权重。

## 实验与结果
标准和合成负载上命中率、吞吐及写回表现优于对照;64线程场景中吞吐可达 LRU 的3倍。

## 贡献与局限
优势与访问偏斜程度及热点变化相关;实验倍数仅对应给定线程和工作负载配置。

---
DOI: 10.1109/tkde.2026.3724159 | 📄 [LOCAL_10.1109_tkde.2026.3724159.pdf](papers/LOCAL_10.1109_tkde.2026.3724159.pdf)
