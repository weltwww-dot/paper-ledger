# Spatially-aware consensus-based bundling for event-triggered multi-harvester row allocation 总结

## 基本信息
- **标题**: Spatially-aware consensus-based bundling for event-triggered multi-harvester row allocation
- **作者**: Trim Bresilla、William Leong、Keiji Jindo 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112518
- **发表**: 2026-10-12
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112518 | 📄 [COMPAG_2026_spatially-aware-consensus-based-bundling-for_112518.pdf](papers/COMPAG_2026_spatially-aware-consensus-based-bundling-for_112518.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
研究提出事件触发的分布式收割行分配方法，使多台收割机在故障、加入或速度变化后重新协调任务。

## 问题与动机
固定行分工难以应对途中故障与机速差异，可能留下未收区域。依赖基站的重规划又受无线覆盖限制，需要仅凭邻机信息也能恢复作业的机制。

## 方法
算法结合共识式任务捆绑、KD树近邻筛选和按速度平衡的行分区。利用心跳、状态传播与过期声明处理事件，在简化车辆运动的仿真中比较集中式动态规划、静态分工及标准CBBA。

## 实验与结果
100行基准上，完整方法总完工时间比固定扫描动态规划最多高6.2%，与标准CBBA相差不足1%，共识约需3轮，标准方法需36–51轮。故障等事件后可完成全部行。六机筛选实验将候选评分从1750次减至194次，拍卖耗时由186.9降至19.7 ms。

## 贡献与局限
贡献是有限通信条件下的任务重分配与计算减负，主要解决行归属和工作量协调。仿真不含转向动力学、避碰与真实地头路径，尚未实车验证，也未证明修改后竞价的有限轮收敛。

---
DOI: 10.1016/j.compag.2026.112518 | 📄 [COMPAG_2026_spatially-aware-consensus-based-bundling-for_112518.pdf](papers/COMPAG_2026_spatially-aware-consensus-based-bundling-for_112518.pdf)
