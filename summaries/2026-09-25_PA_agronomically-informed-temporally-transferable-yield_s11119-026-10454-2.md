# An agronomically informed framework for temporally transferable yield prediction 总结

## 基本信息
- **标题**: An agronomically informed framework for temporally transferable yield prediction
- **作者**: Ricardo Canal Filho、José Paulo Molin、Patrick Filippi 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号151
- **发表**: 2026-09-25
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10454-2 | 📄 [PA_2026_agronomically-informed-temporally-transferable-yield_s11119-026-10454-2.pdf](papers/PA_2026_agronomically-informed-temporally-transferable-yield_s11119-026-10454-2.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
把农学最优物候时点选择与密度式产量空间分配结合，在巴西和澳大利亚三类作物十个生长季重建田内产量格局，一致性指数为0.73–0.94。

## 问题与动机
产量图对精准农业重要，但专用收获监测设备的成本和作物适配限制了覆盖范围，复杂学习模型也常依赖大量校准数据。遥感与产量的关系随物候变化，任意汇入整季影像可能稀释生理信息；研究因此考察能否选择具有农学意义且跨季稳定的观测时段，以少量历史数据和已知总产量获得田内空间分布。

## 方法
先以首季遥感 NDVI 时序和实测产量训练随机森林，结合特征重要性与农学知识确定最优物候时点 OPM，再将该阶段沿用于后续季节。密度式产量制图 DBYM 假定代理变量与产量的空间排序具有单调一致性，利用独立已知的田块总产量或均值、历史产量上下界及 OPM 影像进行空间再分配；同时以相同 OPM 输入的线性回归为基线，分辨时点选择与分配方法各自的作用。

## 实验与结果
验证包括巴西 Minas Gerais 的11公顷咖啡田、São Paulo 的32公顷甘蔗田和80公顷小麦田，以及澳大利亚新南威尔士州1,097公顷小麦田，共十个生长季；遥感使用3米 PlanetScope 与10米 Sentinel-2。DBYM 的一致性指数为0.73–0.94，所有预测的双变量 Moran 指数均显著（p<0.01）；咖啡 RMSE 为0.21–0.28 Mg/ha，甘蔗为5.43–6.22 Mg/ha，巴西小麦为0.15–0.26 Mg/ha，澳大利亚小麦为0.44–0.61 Mg/ha。OPM 输入本身已为简单回归提供较强预测信息，DBYM 在稀疏校准下改善空间连贯性。

## 贡献与局限
研究将可独立使用的农学时点选择原则与轻量空间分配框架结合，提供扩展历史产量图序列的途径。DBYM 依赖独立已知的田块产量和合理边界，因此属于受总量约束的空间制图，不能据此宣称无需产量信息即可预报总产量；还要求代理与产量排序一致。作物、环境和生产系统覆盖仍有限，异常事件可能破坏物候期潜力与收获量的关系，原始商业数据受合同限制不能直接公开。

---
DOI: 10.1007/s11119-026-10454-2 | 📄 [PA_2026_agronomically-informed-temporally-transferable-yield_s11119-026-10454-2.pdf](papers/PA_2026_agronomically-informed-temporally-transferable-yield_s11119-026-10454-2.pdf)
