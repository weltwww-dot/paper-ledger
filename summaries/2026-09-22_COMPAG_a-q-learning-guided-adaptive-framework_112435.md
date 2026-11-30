# A Q-learning-guided adaptive framework for dynamic agricultural machinery scheduling with rescheduling and stability optimization 总结

## 基本信息
- **标题**: A Q-learning-guided adaptive framework for dynamic agricultural machinery scheduling with rescheduling and stability optimization
- **作者**: Ali Li、Liang He
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112435
- **发表**: 2026-09-22
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112435 | 📄 [LOCAL_10.1016_j.compag.2026.112435.pdf](papers/LOCAL_10.1016_j.compag.2026.112435.pdf)
## 一句话概括
研究以Q学习引导演化搜索，为棉花收获与运输建立能够响应任务取消和机械故障的动态调度框架。

## 问题与动机
采收机与运输车辆需要协调，静态方案遇到扰动容易失效。重新调度还会改变原有分工与时间安排，因而需要同时衡量效率和稳定性。

## 方法
在NSGA-II中加入混合种群初始化与Q学习邻域算子选择，同时最小化完工时间和运输距离。扰动后先局部修复再优化，并以机械变更、负载离散与开工时间偏差构成重调度不稳定指数。

## 实验与结果
基于新疆农场空间数据构造的15—40地块算例中，完整方法的超体积指标优于或持平两种消融变体。15、25及40地块时，其相对参考解集的IGD为0，动态实验也显示重调度稳定性优势。

## 贡献与局限
贡献是把搜索策略自适应与扰动后的方案稳定性放入同一调度流程。验证仍以建模算例为主，仅覆盖两类扰动，跨地区和实际田间实时运行尚待检验。

---
DOI: 10.1016/j.compag.2026.112435 | 📄 [LOCAL_10.1016_j.compag.2026.112435.pdf](papers/LOCAL_10.1016_j.compag.2026.112435.pdf)
