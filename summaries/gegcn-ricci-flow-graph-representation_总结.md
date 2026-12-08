## 基本信息
- **标题**: Geometric evolution graph convolutional networks: Enhancing graph representation learning via Ricci flow
- **作者**: Jicheng Ma, Yunyan Yang, Juan Zhao et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-27
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109972
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109972.pdf](papers/LOCAL_10.1016_j.neunet.2026.109972.pdf)
- **代码**: https://github.com/mjc191812/Geometric-Evolution-Graph-Convolutional-Networks

## 一句话概括
提出几何演化图卷积网络 GEGCN，利用离散 Ollivier–Ricci 流生成有序的边曲率—权重演化轨迹，并通过 LSTM 编码为几何感知边权矩阵以增强图卷积消息传递。

## 问题与动机
离散曲率能够有效刻画图结构的社区聚类与瓶颈特性，但现有几何图神经网络（如 CurvGN、SDRF、GNRF）往往仅依赖单一静态曲率快照、辅助神经网络近似曲率或基于曲率重构后的最终拓扑，忽略了离散 Ricci 流在迭代变形图度量过程中产生的完整有序多尺度几何演化轨迹，难以充分挖掘图在不同演化阶段的结构信息。

## 方法
GEGCN 采用简洁的三阶段架构且不改变原始图的邻接支撑结构：（1）离线几何演化生成阶段，对输入加权图执行 T 步离散 Ollivier–Ricci 流更新，每步基于最优传输（Sinkhorn 近似）重算边曲率并按公式迭代演化边权，为每条边（及后置添加的常数自环）生成有序的二维曲率—权重序列；（2）结构动力学编码阶段，利用 LSTM 序列编码器读取每条边的演化序列，并将最终隐藏状态经线性层与 Sigmoid 映射为 (0, 1) 区间内的自适应边重要性分数；（3）几何感知图卷积阶段，将归一化后的边重要性矩阵替代标准邻接矩阵嵌入 GCN 层进行节点表示传播。

## 实验与结果
在涵盖 5 个同配图（Cora、Citeseer、PubMed、Amazon Photos、Coauthor CS）、5 个传统异配图（Cornell、Texas、Wisconsin、Chameleon、Actor）、6 个去泄漏过滤异配图（Chameleon-f、Squirrel-f、Roman-empire、Amazon-ratings、Minesweeper、Questions）以及大规模图 OGBN-arXiv 共 17 个基准数据集上与 GCN、GAT、CurvGN、SDRF、BORF、ARGNN、GNRF 等对比。GEGCN 在全部 17 个数据集上取得 1.76 的平均排名，在 PubMed 上达到 87.4%（高于次优 AFRC 的 85.9%），在 OGBN-arXiv 上取得 75.76% 测试准确率（训练 732.90 s、推理 14.557 s）。消融实验表明，在 Actor/Cornell/Wisconsin 上使用完整前向序列的 LSTM 编码分别优于仅取首态（平均低 4.0%）、末态（低 4.5%）、均值池化（低 3.9%）和无序 MLP（低 20.2%），打乱或反转序列顺序分别使 Cora/Citeseer/Actor 平均准确率下降 5.8% 和 2.7%；在 32 层深度压力测试中，GEGCN 在 Citeseer 和 PubMed 上的精度保持率分别为 85.9% 和 90.2%，远高于 GCN 的 31.3% 和 50.0%。

## 贡献与局限
主要贡献是将离散 Ricci 流的完整有序演化轨迹而非静态曲率或拓扑重连引入图表示学习，证明了几何演化时序编码在同配/异配泛化及缓解深层过平滑方面的有效性，并开源代码。局限性在于离线计算 10 步离散 Ricci 流在大规模稠密图上仍存在较高一次性预处理耗时（如 OGBN-arXiv 约需 13,763 秒，约 3.8 小时），且在节点数极少的 WebKB 小图（Cornell、Texas、Wisconsin）上排名并非最优且受划分随机性影响较大；同时每条边独立编码的方式未考虑演化过程中边与边之间的高阶协同耦合。

---
DOI: 10.1016/j.neunet.2026.109972
