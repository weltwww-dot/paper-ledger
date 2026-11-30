# Two-Phase Locking Optimization Toward Dynamic High-Contented Workloads 总结

## 基本信息
- **标题**: Two-Phase Locking Optimization Toward Dynamic High-Contented Workloads
- **作者**: Donghui Wang、Qiyu Zhuang、Yuxing Chen 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-17
- **日期来源**: Date of publication 17 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3724702 | 📄 [LOCAL_10.1109_tkde.2026.3724702.pdf](papers/LOCAL_10.1109_tkde.2026.3724702.pdf)
## 一句话概括
TXSQL 对两阶段锁做轻量管理和热点分组优化,提高动态高竞争事务负载的吞吐。

## 问题与动机
严格2PL中事务等待冲突方提交释放锁,高热点业务下锁管理开销和排队会显著降低并发。

## 方法
使用轻量锁管理、免复制活跃事务列表和队列锁,再按热点把冲突事务划组,在组内有序执行以减少反复争锁。

## 实验与结果
高竞争评估中,相对所比较先进方法和系统的最大性能提升分别为6.5倍和22.3倍。

## 贡献与局限
依赖悲观2PL及逐行锁等待队列,不能直接用于 OCC、时间戳排序或确定性协议;PostgreSQL 也需要较大改造。最大加速倍数对应高竞争配置。

---
DOI: 10.1109/tkde.2026.3724702 | 📄 [LOCAL_10.1109_tkde.2026.3724702.pdf](papers/LOCAL_10.1109_tkde.2026.3724702.pdf)
