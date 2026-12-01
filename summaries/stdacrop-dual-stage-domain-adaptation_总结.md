## 基本信息
- **标题**: Improving stability and robustness in cross-regional crop classification with a dual-stage domain adaptation model
- **作者**: Liaoran Gao, Erqi Xu, Lorenzo Bruzzone
- **期刊 / 会议**: ISPRS Journal of Photogrammetry and Remote Sensing 2026
- **发表**: 2026-12-01
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.isprsjprs.2026.11.040
- **PDF**: [LOCAL_10.1016_j.isprsjprs.2026.11.040.pdf](papers/LOCAL_10.1016_j.isprsjprs.2026.11.040.pdf)

## 一句话概括
提出 STDAcrop，先对齐遥感时序特征再进行类别均衡伪标签自训练，提高无目标域训练标签条件下跨区域作物分类的稳定性。

## 问题与动机
跨地区天气、物候和管理差异会使源域分类器明显退化，而目标区实地标注成本高。单一分布对齐容易产生类别混合，直接自训练又可能在早期积累错误伪标签，因此需要让两类策略按阶段相互补足。

## 方法
以 BiLSTM 编码 Sentinel-2 时序，第一阶段联合源域分类损失和 MMD 缩小两域整体分布差异，先改善目标域预测的可靠性。第二阶段以第一阶段权重初始化，按预测类别分别选置信度最高的 30% 目标样本，周期更新伪标签并与源域联合训练，利用类别结构纠正仅做全局对齐的不足。

## 实验与结果
以美国中部为源域、黑龙江为目标域，对玉米、水稻和大豆开展 Sentinel-2 光谱及植被指数时序迁移，与 RF、LSTM、MMD、CBST、CLAN、SFDA、STDAN 和联合 MMD+CBST 比较。在不同输入与特征层配置中，STDAcrop 目标域 OA 最低为 0.84、均值为 0.90、最高约 0.96；2019—2021 跨年试验的目标域 OA 为 0.89—0.98。

## 贡献与局限
研究以串联训练控制全局对齐与类别自训练的先后关系，减少噪声与早期伪标签错误导致的训练不稳定。目标样本依据多种已有作物产品的一致性筛选，偏向均质典型像元，精度主要反映与这些参考产品的一致性；开放类别、类别比例变化和完全独立田间验证仍是推广难点。

---
DOI: 10.1016/j.isprsjprs.2026.11.040
