## 基本信息
- **标题**: MRD-shield: Mutual Reachability Distance Based Privacy-Preserving Poisoning Detection for Hierarchical Federated Learning
- **作者**: Guangye Zhu, Liqiang Wu, Tanping Zhou
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-12-01
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10994-026-07151-6
- **PDF**: [LOCAL_10.1007_s10994-026-07151-6.pdf](papers/LOCAL_10.1007_s10994-026-07151-6.pdf)

## 一句话概括
提出 MRD-Shield，在小规模层次式联邦学习中联合实现投毒检测与隐私保护，通过局部密度感知识别协同恶意更新。

## 问题与动机
联邦学习上传的模型更新既可能泄露训练数据，也可能被攻击者操纵。已有防御依赖全局距离或历史模型，容易受到协同投毒和数据异质性干扰，而加密检测又常暴露中间距离与比较信息。

## 方法
先在秘密共享状态下随机投影降维，再计算成对距离、近邻核心距离及 mutual reachability distance，以客户端平均 MRD 相对于中位数的偏离筛除异常更新。两个互不串通的服务器利用 additive secret sharing 和定制 SMPC 协议完成检测，公开筛选结果后聚合入选客户端的原始高维更新，从而兼顾几何判别能力与中间数值的保密性。

## 实验与结果
在 MNIST 与自然 non-IID 的 FEMNIST 上，对比 FedAvg、Krum、LSFL 和 EPPRFL：MNIST 中恶意客户端占比达 47% 时 F1 为 1.0，50% 攻击条件下模型准确率仍超过 95%。FEMNIST 的 50% 协同攻击实验中，F1 为 0.909、模型准确率为 74.66%；随机投影使通信量相对论文所用私有聚合基线减少约 66%。

## 贡献与局限
将 MRD 密度分析引入隐私保护投毒检测，并给出覆盖距离计算、筛选和聚合的安全协议及分析。其隐私保证依赖诚实但好奇且互不串通的服务器，统计防御依赖恶意客户端不占多数；较高计算开销也使其更适合资源充裕的小规模机构协作。

---
DOI: 10.1007/s10994-026-07151-6
