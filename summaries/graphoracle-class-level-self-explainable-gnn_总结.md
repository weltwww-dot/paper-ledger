## 基本信息
- **标题**: Toward Faithful Class-Level Self-Explainability in Graph Neural Networks by Subgraph Dependencies
- **作者**: Fanzhen Liu, Xiaoxiao Ma, Jian Yang et al.
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-09-04
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3730527
- **PDF**: [LOCAL_10.1109_tkde.2026.3730527.pdf](papers/LOCAL_10.1109_tkde.2026.3730527.pdf)
- **代码**: https://github.com/FanzhenLiu/GraphOracle

## 一句话概括
提出基于图—子图—预测依赖链的类级自解释图神经网络框架GraphOracle，通过随机游走子图提取与熵正则化显著提升类级解释忠实度与训练效率。

## 问题与动机
图神经网络（GNN）在分子性质预测、社交分析等高风险任务中的黑盒特性阻碍了可信部署。现有事后类级解释器难以利用模型内部表征且常捕捉伪相关，而ProtGNN、PGIB等基于原型的自解释GNN虽号称学习类特定原型，却仅做了实例级评估，未验证原型在同类图中的泛化忠实性，且训练依赖高开销的蒙特卡洛树搜索（MCTS）或NP难子图匹配。

## 方法
GraphOracle将类级自解释形式化为数据集级别的“图—子图—预测”双层依赖建模问题。方法首先以高节点度为根执行轻量随机游走预提取候选子图词表，避免训练期MCTS与显式图匹配；接着由GNN编码器将输入图与候选子图映射至嵌入空间，利用置换不变的径向基函数（RBF）核计算图—子图依赖向量；最后通过全连接分类层权重直接建模子图对各类别的条件依赖，并在联合目标函数中引入子图—预测依赖的熵正则化项以促成稀疏、高类判别性的子图关联，同时提出基于子图依赖特征掩码的公平忠实度评测协议。

## 实验与结果
在2个合成数据集（BA-2Motifs、BA-LRP）与6个真实数据集（MUTAG、Mutagenicity、BACE、D&D、HIN与70042图的Graph-SST2）上，对比事后类级解释器XGNN、GLGExplainer，原型自解释模型ProtGNN、PGIB以及GCN、GAT、GraphSAGE、GIN基线。定性可视化显示，GraphOracle在MUTAG上准确识别出NO2诱变官能团及非诱变碳链，在BA-2Motifs上准确找回Cycle与House金标准模体，而ProtGNN、PGIB与事后方法均出现漏检或误关联。定量掩码忠实度评测表明，ProtGNN与PGIB在多个数据集上的Fidelity+低于0.2%，无法提供忠实的类级解释；GraphOracle在全部8个数据集的0.5–0.75稀疏度下均取得最高FidelityΔ与Fidelity+，且整体运行速度比其他类级解释方法至少快1.63倍，在BA-2Motifs上较次快方法GLGExplainer提速达12.76倍。

## 贡献与局限
明确指出了现有原型自解释GNN在类级忠实度上的盲区，提出了兼具高分类性能、高类级忠实度与高可扩展性的端到端自解释GNN架构及配套依赖掩码评估方法。局限在于：模型假设同类图样本共享判别性子结构，难以直接迁移至局部邻域拓扑高度异质的节点分类或链路预测任务，且分类精度与解释稀疏忠实度之间的最优权衡仍具挑战。

---
DOI: 10.1109/tkde.2026.3730527
