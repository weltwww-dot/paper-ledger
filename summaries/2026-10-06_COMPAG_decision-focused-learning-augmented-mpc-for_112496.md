# Decision-focused learning-augmented MPC for climate control in controlled-environment agriculture greenhouses 总结

## 基本信息
- **标题**: Decision-focused learning-augmented MPC for climate control in controlled-environment agriculture greenhouses
- **作者**: Xianbang Chen、Fengqi You
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112496
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112496 | 📄 [LOCAL_10.1016_j.compag.2026.112496.pdf](papers/LOCAL_10.1016_j.compag.2026.112496.pdf)
## 一句话概括
研究用决策导向学习在线修正温室预测模型，使模型更新直接服务能耗与气候控制目标。

## 问题与动机
温室调控同时涉及温度、湿度、CO₂和补光，设备耦合且耗能较高。单纯降低状态预测误差，并不一定改善下游控制表现。

## 方法
通过MPC最优性条件求取控制对模型参数的敏感度，再用代理模型估计控制性能梯度。每个控制步据此更新状态空间参数，在番茄温室模拟器中比较基准、鲁棒和随机MPC。

## 实验与结果
冬季测试中，相对基准MPC，能源使用成本降低8.43%，但CO₂增施达标率由99.7%降至95.6%。对鲁棒和随机MPC的优势随季节与指标变化。

## 贡献与局限
研究展示了用实际控制目标指导模型适应的路径，也明确了节能与环境达标的取舍。证据限于单地点番茄温室仿真，未验证真实执行器、产量或CO₂不足的生物学后果。

---
DOI: 10.1016/j.compag.2026.112496 | 📄 [LOCAL_10.1016_j.compag.2026.112496.pdf](papers/LOCAL_10.1016_j.compag.2026.112496.pdf)
