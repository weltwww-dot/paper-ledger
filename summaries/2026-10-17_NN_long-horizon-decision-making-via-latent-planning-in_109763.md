# Long-Horizon decision making via latent planning in decision transformers 总结

## 基本信息
- **标题**: Long-Horizon decision making via latent planning in decision transformers
- **作者**: Zengyang Wang、Qirui Gan、Yiran Zeng 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-17
- **日期来源**: Available online 17 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109763 | 📄 [LOCAL_10.1016_j.neunet.2026.109763.pdf](papers/LOCAL_10.1016_j.neunet.2026.109763.pdf)
## 一句话概括
DT-Pro 从结构化潜在计划空间推断计划,增强 Decision Transformer 的长时域决策。

## 问题与动机
普通 DT 容易短视,显式预测子目标又可能遗漏未来信息、引入噪声和反复规划成本。

## 方法
计划搜索寻找关键子目标,计划编码压缩为潜变量,动作预测以该计划为条件,并支持逐步重规划。

## 实验与结果
在控制和导航基准上比较离线强化学习方法与 DT 变体,也测试稀疏奖励及带噪状态;结果支持潜在计划对长期目标完成的帮助。

## 贡献与局限
将计划作为可学习的紧凑结构而非单个手工子目标;仍依赖离线轨迹和训练环境的计划结构,仿真表现不能直接推断真实系统的安全性或泛化。

---
DOI: 10.1016/j.neunet.2026.109763 | 📄 [LOCAL_10.1016_j.neunet.2026.109763.pdf](papers/LOCAL_10.1016_j.neunet.2026.109763.pdf)
