## 基本信息
- **标题**: HTTP2DoS: Detecting low-and-slow HTTP/2 DoS attacks with complex transfer-entropy graph-temporal learning
- **作者**: Udi Aharon, Ran Dubin, Amit Dvir et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105198
- **PDF**: [OA_10.1016_j.cose.2026.105198.pdf](papers/OA_10.1016_j.cose.2026.105198.pdf)
- **代码**: https://github.com/ArielCyber/HTTP2DoS

## 一句话概括
提出 HTTP2DoS，用协议事件之间的有向时序依赖和复数图学习识别低速、慢速 HTTP/2 DoS，并通过知识蒸馏降低推理成本。

## 问题与动机
攻击者可借助 HTTP/2 多路复用和不完整请求持续占用资源，却保持接近正常客户端的流量速率。粗粒度流计数与对称相关图难以表达帧事件的方向依赖、延迟推进及协同节奏。

## 方法
将 TLS 终止后解码的 HTTP/2 事件转换为多变量时间序列，以 transfer entropy 构造有向加权特征图。教师模型结合多尺度时间卷积、复数隐藏表示和共振加权传播，学生通过图 sketch 扩散与几何蒸馏逼近教师，再用预测偏差形成异常分数。

## 实验与结果
在多代理生成正常 API 行为的虚拟银行测试床上，对比 DCDetector、Anomaly Transformer、DIF、USAD、SimAD 及 HTTP/2 专用基线。回顾式评分下教师与学生的 segment-adjusted F1 为 0.9853、0.9830，DCDetector 为 0.9199；实时学生 F1 为 0.9331、相应 FPR 为 0.0251。

## 贡献与局限
工作把协议语义、有向预测依赖和轻量蒸馏结合，并分别报告回顾分析与实时评分的表现。回顾式基准阈值使用测试标签选择，不能直接视作在线部署成绩；实时模式另以验证集校准。方法依赖解码事件可见性，且测试床未充分覆盖网络不稳定、重试和正常请求放弃等可能造成误报的情形。

---
DOI: 10.1016/j.cose.2026.105198
