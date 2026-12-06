## 基本信息
- **标题**: Full-season wheat phenotyping using UAV-based multi-source remote sensing: dynamic time-series modeling and high-throughput trait extraction
- **作者**: Honghao Zhou, Chunmei Guo, Bingxi Qin et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-09-02
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112383
- **PDF**: [LOCAL_10.1016_j.compag.2026.112383.pdf](papers/LOCAL_10.1016_j.compag.2026.112383.pdf)
- **代码**: https://github.com/AI-PhenoLab/3D-Wheat-PT

## 一句话概括
构建全生育期小麦无人机多源遥感表型提取框架 WMSA 与 3D Wheat PT 点云分割模型，并配套 WheatMorph 软件实现 2D/3D 协同高通量性状解析与动态生长预测。

## 问题与动机
小麦全生育期群体表型监测对智慧育种和精准栽培至关重要，但地面激光雷达与近地平台难以高频覆盖大面积试验小区，而无人机 2D 影像无法直接表达密植冠层的三维垂直结构。现有无人机点云小区分割多依赖高度阈值等规则方法，在地形起伏、杂草干扰及不同生育期冠层形态剧变时鲁棒性不足，且 3D 点云与 2D RGB/多光谱/热红外影像间缺乏自动化空间对齐工具。

## 方法
研究提出小麦多源数据分割架构（WMSA），其核心 3D Wheat Point-Transformer（3D Wheat PT）在序列化点云编码器前端引入特征互补模块（FCM），在层级编码器中结合网格池化、动态打乱序列化顺序与增强条件位置编码（xCPE），并在编码后接入通道-空间联合增强模块（CSJE）与轻量级解码器，实现复杂背景下小麦小区的端到端 3D 分割；随后通过投影映射与特征匹配自动生成 2D 多源影像对齐掩码，封装为端到端软件 WheatMorph 提取冠层高度、面积、体积、LAI 等多维性状，并基于 15 个采样时期的性状变化率利用 LSTM、XGBoost 与 RF 进行生育期划分、品种聚类与短期性状预测。

## 实验与结果
研究在长江中下游与黄淮海平原 3 个试验点（白马、德州齐河、睢宁）开展 210 个自然小麦品种多年度试验。3D Wheat PT 在 10 折交叉验证中总体取得 95.2% 精确率、92.7% mIoU、93.4% 召回率和 94.5% F1 分数，收敛速度与边界保真度均优于 Point Transformer、PointNet++、DGCNN 与 PointConv；跨三个试验点的 3D 分割精确率分别达 94.4%、91.8% 和 92.5%，提取冠层高度与实测值决定系数 R² 达 0.943。动态变化率短期预测中，LSTM 对拔节期（播后 127 天）冠层高度的预测准确率最高达 76.7%，XGBoost 对冠层面积（127 天）与 LAI（139 天）的最高准确率分别为 71.2% 和 68.6%。

## 贡献与局限
实现了无人机多源 2D 影像与 3D 重建点云的小区级协同分割与自动化全生育期动态表型解析，并开源代码与 WheatMorph 流程以服务智能育种。局限性在于分蘖期植株贴地导致高程对比度弱，3D Wheat PT 在分蘖期点云上的精确率降至 64.5%（mIoU 为 62.2%），且迁移至背包式移动激光雷达点云时因点云稀疏畸变精度降至 73.8%，跨传感器与早期矮小冠层泛化仍待提升。

---
DOI: 10.1016/j.compag.2026.112383
