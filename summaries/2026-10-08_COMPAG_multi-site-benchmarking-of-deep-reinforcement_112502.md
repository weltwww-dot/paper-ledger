# Multi-site benchmarking of deep reinforcement learning for forecast-informed irrigation decision-making in paddy rice 总结

## 基本信息
- **标题**: Multi-site benchmarking of deep reinforcement learning for forecast-informed irrigation decision-making in paddy rice
- **作者**: Keji Hua、Yufeng Luo、En Lin 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112502
- **发表**: 2026-10-08
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112502 | 📄 [LOCAL_10.1016_j.compag.2026.112502.pdf](papers/LOCAL_10.1016_j.compag.2026.112502.pdf)
## 一句话概括
研究在统一水稻灌溉模拟环境中，比较四种利用降雨预报的深度强化学习策略。

## 问题与动机
稻田需在节水、减少排水和保护产量之间取舍。不同气候下算法与规则策略的共同评测不足，难以判断优势是否依赖管理偏好。

## 方法
以逐日水量平衡和分阶段Jensen产量函数构建环境，在六个稻作气候区的15个站点—作季组合分别训练DQN、D3QN、PPO和R3。用105个观测站点年驱动模拟，对照充分灌溉、预报规则和完美预知动态规划，并分析多目标排序。

## 实验与结果
学习策略较充分灌溉节水12.4%–16.2%，降雨利用效率由0.56升至0.66–0.69。平均模拟潜在减产率为0.03%–0.13%，最优策略随节水或保产权重变化。

## 贡献与局限
研究提供跨气候区的统一比较协议，揭示等待降雨与灌溉触发边界的取舍。减产仍是简化模型估计，各站单独训练，尚无田间验证或跨站迁移证据。

---
DOI: 10.1016/j.compag.2026.112502 | 📄 [LOCAL_10.1016_j.compag.2026.112502.pdf](papers/LOCAL_10.1016_j.compag.2026.112502.pdf)
