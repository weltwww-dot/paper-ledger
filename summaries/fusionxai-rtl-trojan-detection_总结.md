## 基本信息
- **标题**: FusionXAI-Trojan: Explainable zero-day hardware Trojan detection at the RTL level
- **作者**: Sohrab Alam, Jian Wang, Aneesa Bibi
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105190
- **PDF**: [LOCAL_10.1016_j.cose.2026.105190.pdf](papers/LOCAL_10.1016_j.cose.2026.105190.pdf)

## 一句话概括
提出 FusionXAI-Trojan，融合 RTL 代码语义、结构图视觉表示与单类异常检测，识别硬件 Trojan 并给出可供检查的局部证据。

## 问题与动机
硬件 Trojan 可在常规验证中长期休眠，单一规则或单视角模型难以迁移到不同结构和未见攻击家族。检测结果还需要对应具体 RTL 位置和可疑结构，才能支持设计人员排查。

## 方法
用 CodeT5 编码 HDL 语义，以 CLIP 编码代码文本和 RTL 图像，经 AttentionGateFusion 进行监督分类。另以仅含干净电路的表示训练 One-Class SVM，将异常分数与分类概率融合，并利用确定性模式规则报告可疑代码行、图结构和异常信号。

## 实验与结果
在 TrustHub 与 ISCAS-85/89 的严格双向迁移中，完整模型准确率分别为 87.0% 和 87.8%，AUC 为 0.979 和 0.981。无需重训练地测试 HTUP、Web3、D2、TJ、GHOST 共 365 个 RTL 文件时，汇总准确率为 78.6%、F1 为 86.0%、AUC 为 0.770；消融同时比较了单模态和 GCN 结构编码方案。

## 贡献与局限
研究将无需黄金参考的文件级检测、开放集异常分数和证据定位组合起来，并用独立电路家族检验迁移能力。定位并非经过监督验证的因果定位，且原 CLIP 图中保留了由安全关键词生成的节点，作者明确指出需要排除标签泄漏后重新评测。跨家族阈值校准和工业规模电路适用性仍待验证。

---
DOI: 10.1016/j.cose.2026.105190
