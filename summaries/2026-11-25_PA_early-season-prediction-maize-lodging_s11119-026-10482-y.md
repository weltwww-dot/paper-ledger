# Early-season prediction of maize lodging risk through multi-source and multi-period data integration 总结

## 基本信息
- **标题**: Early-season prediction of maize lodging risk through multi-source and multi-period data integration
- **作者**: Lingwei Dong、Yuxin Miao、Pete Berry 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号180
- **发表**: 2026-11-25
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10482-y | 📄 [PA_2026_early-season-prediction-maize-lodging_s11119-026-10482-y.pdf](papers/PA_2026_early-season-prediction-maize-lodging_s11119-026-10482-y.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
融合近地光谱、DSSAT-CERES-Maize 和机器学习，可在玉米 V8 期预测 R3 期的模型倒伏风险，随机森林的验证 R² 为0.71–0.81。

## 问题与动机
增密和增施氮肥在提高玉米产量的同时可能增加倒伏风险，管理干预需要足够提前的风险信息。已有遥感经验模型往往只覆盖少数性状或基部节间，而机理倒伏模型又依赖破坏性测量，难以直接支持早季、分位置的风险预警。

## 方法
利用 Crop Circle ACS-430 和 CROPSCAN 光谱构造植被指数，以随机森林估计株高、地上生物量及叶面积指数，再通过粒子群优化将观测估计同化到 DSSAT-CERES-Maize。按物候区间聚合作物生长、气象、土壤、密度和施氮变量，比较支持向量回归、随机森林和梯度提升树，在 V8、V12 两个时点预测 R3 期基部、第五和第八节间的失效风速；预测输入仅使用相应时点已经可获得的信息。

## 实验与结果
试验覆盖中国吉林梨树2018–2019年和英国 Nottinghamshire 的 ADAS Gleadthorpe 2017–2018年。中国种植 Liangyu 66，每年63个小区；英国分别使用 Dualto、Ramirez，每年27个小区，均设置密度与氮水平处理。随机森林跨三个节间和两个预测时期的 R² 为0.71–0.81，RMSE 为0.47–0.67 m/s，相对误差为6.38%–7.92%；V12 相对 V8 的改善较小，密度、施氮及生长状态是重要特征。

## 贡献与局限
研究连接近地感知、生长模拟和机理倒伏指标，展示了 V8 期进行早期风险评估的可行性。预测目标是机理模型计算的失效风速，仍需与真实田间倒伏事件直接验证；现有划分属于已覆盖环境和处理范围内的内部验证，没有完全独立的地点—年份测试。两地传感、叶面积测定及土壤采样深度也存在差异，推广还受数据异构、采集成本与规模化效率限制。

---
DOI: 10.1007/s11119-026-10482-y | 📄 [PA_2026_early-season-prediction-maize-lodging_s11119-026-10482-y.pdf](papers/PA_2026_early-season-prediction-maize-lodging_s11119-026-10482-y.pdf)
