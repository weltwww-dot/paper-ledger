## 基本信息
- **标题**: Identifying vulnerable nodes and detecting malicious entanglement patterns to handle st-connectivity attacks in quantum networks
- **作者**: Iain Burge, Michel Barbeau, Joaquin Garcia-Alfaro
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-09-11
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105154
- **PDF**: [LOCAL_10.1016_j.cose.2026.105154.pdf](papers/LOCAL_10.1016_j.cose.2026.105154.pdf)
- **代码**: https://github.com/iain-burge/quantum_st-attack/

## 一句话概括
面向量子网络的 st-connectivity 攻击，结合量子 Shapley 节点重要性评估与 QSVM 纠缠异常检测，先找出关键中继，再监测恶意状态替换。

## 问题与动机
资源有限的攻击者可优先破坏维系源节点与目标节点连通的中继，使网络服务失效。基于节点联盟的中心性更能反映这种依赖，但经典 Shapley 计算代价较高，而识别关键节点之后还需要判断其是否正在作恶。

## 方法
把源目标连通性定义为合作博弈的价值函数，组合量子连通性判定、Shapley 近似和最大值搜索定位重要节点。用参数化量子电路生成正常与恶意纠缠状态的合成训练分布，并构造支持复数数据的核与 QSVM 分类过程，避免依赖 quantum RAM 加载训练集。

## 实验与结果
在 OMNeT++ 6.0.3 与 QuISP 0.3 中模拟纠缠攻击，测试集包含 512 个合法和 512 个恶意场景，展示 512 点训练集下的分类混淆矩阵。节点搜索的理论复杂度在省略对数项后由文中朴素经典基线的 O(N^4) 降至 O(N^2.5)；训练集从 512 增至 8192 点时，分类测量偏离 0.5 的平均幅度反而缩小，揭示读出成本问题。

## 贡献与局限
论文连接了拓扑脆弱性评估与量子状态攻击检测，并公开模拟与检测工件以支持复现。量子优势主要来自理论分析，尚需与更优化的经典图算法开展实际运行时间比较，QSVM 的条件数和微小测量间隔也限制了现实收益。

---
DOI: 10.1016/j.cose.2026.105154
