## 基本信息
- **标题**: Limited local classification performance but promising spatial transferability of AlphaEarth Foundations for crop mapping across thermal gradients
- **作者**: Cao Cheng, Nanshan You, Pengzhan Zhao et al.
- **期刊 / 会议**: Remote Sensing of Environment 2026
- **发表**: 2026-09-25
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.rse.2026.115694
- **PDF**: [LOCAL_10.1016_j.rse.2026.115694.pdf](papers/LOCAL_10.1016_j.rse.2026.115694.pdf)

## 一句话概括
跨欧、美、东北亚及东非 2,576 组迁移试验系统评估 AlphaEarth Foundations 地球嵌入与多源遥感时序在作物制图中的泛化边界，揭示热梯度超越阈值后嵌入特征的显著抗退化优势。

## 问题与动机
以 AlphaEarth Foundations（AEF）为代表的年度 10 m 遥感基础模型嵌入为全球大尺度作物制图提供了极简统一表征，但年度压缩是否会削弱本地精细物候分辨能力、以及在跨纬度与跨气候区的大尺度迁移中其相较传统多源卫星影像时间序列（SITS）究竟何时占优，尚缺乏系统定量界定。

## 方法
作者汇总欧洲 10 个 NUTS 区（2017–2023）、美国 9 州、东北亚 2 平原以及埃塞俄比亚与肯尼亚约 330 万样本，构建 2,576 个训练-测试迁移对，对比 64 维 AEF 年度嵌入与对齐的 105 维 Sentinel-2/Sentinel-1/Landsat-8/9 多源时序 SITS（并补充对比 128 维 TESSERA 嵌入及多种 SITS 变体）。实验覆盖随机森林、线性 SVM、XGBoost、AtBiLSTM 与 CRIT 等分类器，提出每 1000 °C·d 积温差（|ΔGDD|）的精度损失率（ALR）指标量化热梯度退化，并结合线性判别分析（LDA）与最小 Jeffries–Matusita 距离（JM_min）诊断特征空间稳定性。

## 实验与结果
欧洲本地分类（63 组 RF 试验）中，AEF 平均 OA 为 0.94，略低于 SITS 的 0.96（62/63 组落后）；欧洲跨区迁移（567 组）整体平均 OA 为 0.71 对比 SITS 的 0.75，但 AEF 的精度损失率 ALR 显著更低（0.14 vs 0.23 每 1000 °C·d，LinearSVM 与 XGB 趋势一致），且 JM_min 衰减更慢（-0.19 vs -0.57），当 |ΔGDD| 超过约 1400–1500 °C·d（约 9–10° 纬度差）后 AEF 反超 SITS（在阈值以上 72%–78% 案例胜出）。补充对比中，TESSERA 在 2017–2018 欧洲迁移 OA 达 0.83（AEF 0.70、SITS 0.77，ALR=0.14）；欧洲迁至东北亚玉米识别 AEF 的 F1 为 0.55 高于 SITS 的 0.47；美→欧迁移 ALR 为 0.03 vs 0.10（美国本地 OA=0.999 存在 CDL 预训练泄露混淆）。

## 贡献与局限
该研究首次大尺度厘清了“本地精细制图优先 SITS、跨气候区远程迁移优先基础模型嵌入”的适用边界与热梯度交叉阈值，为地球基础模型在农业遥感中的理性选型提供了扎实证据。局限在于 AEF 年度特征压缩丢失季内物候细节导致本地冬谷类识别偏弱，在跨半球及热带稀疏样本区（埃塞俄比亚/肯尼亚玉米 F1 仅 0.40、小麦不可靠）仍未达业务化精度，且交叉阈值因区域作物结构而异并非普适常数。

---
DOI: 10.1016/j.rse.2026.115694
