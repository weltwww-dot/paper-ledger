# LA-THP: Link-activity topological Hawkes processes for learning labeled granger causal graphs on topological event sequences 总结

## 基本信息
- **标题**: LA-THP: Link-activity topological Hawkes processes for learning labeled granger causal graphs on topological event sequences
- **作者**: Yuequn Liu、Ruichu Cai、Zhifeng Hao
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-17
- **日期来源**: Available online 17 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109929 | 📄 [LOCAL_10.1016_j.neunet.2026.109929.pdf](papers/LOCAL_10.1016_j.neunet.2026.109929.pdf)
## 一句话概括
LA-THP 在事件类型的 Granger 关系之外,进一步识别每种机制实际使用的物理传播链路。

## 问题与动机
已知拓扑只表示哪些传播路径可行,不能说明某类事件作用于另一类事件时究竟激活哪些链路。

## 方法
带标签 Granger 图为每条类型关系配置机制特定活动支撑;拓扑门控 Hawkes 模型联合推断两层离散结构,以分阶段变分 MM 更新连续参数和图结构。

## 实验与结果
合成事件与半合成 M25 道路事件基准检验类型图和活动支撑恢复,华为案例分析无支撑真值时的传播模式;理论给出可识别性与 ELBO 单调上升条件。

## 贡献与局限
将类型级预测依赖与物理链路支撑明确区分;仍依赖已知拓扑,隐藏节点、时间变化支撑和非线性触发需拓展,Granger 关系也不自动等同干预因果。

---
DOI: 10.1016/j.neunet.2026.109929 | 📄 [LOCAL_10.1016_j.neunet.2026.109929.pdf](papers/LOCAL_10.1016_j.neunet.2026.109929.pdf)
