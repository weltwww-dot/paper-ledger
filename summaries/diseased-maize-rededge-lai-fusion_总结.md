## 基本信息
- **标题**: Precise estimation of maize LAI under disease stress using red-edge indices coupled with multi-source remote sensing features
- **作者**: Songlin Guo, Peiyan Wu, Jun Ma et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-11-30
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112755
- **PDF**: [LOCAL_10.1016_j.compag.2026.112755.pdf](papers/LOCAL_10.1016_j.compag.2026.112755.pdf)

## 一句话概括
构造面向玉米弯孢叶斑病的红边植被指数，并以病害严重度约束多源遥感回归，改善高 LAI 闭合冠层下的叶面积指数估计。

## 问题与动机
病斑、叶绿素损失和冠层破坏会改变光谱响应，使常规指数混淆正常长势变化与病害效应，高 LAI 冠层的光谱饱和进一步加重误差。单一光谱特征难同时表示结构异质性、冠层覆盖和热生理变化，因此需要病害针对性特征与多源互补。

## 方法
用原始及一阶导数光谱相关分析和 Random Frog-Leap Algorithm 筛选敏感波段构造 REVIs，与纹理特征输入 1D 深度模型划分病害严重度。随后将预测等级作为先验约束，融合 REVIs、纹理、冠层覆盖度和归一化冠层温度，用 RFR 与 CatBoost 分级估计 LAI，使光谱、结构和热信息共同解释病害干扰。

## 实验与结果
2025 年在辽宁沈阳人工接种和丹东自然感染地块采集 UAV 高光谱、多光谱、热红外与地面调查数据，比较传统 VIs、不同特征组合及 1DCNN、1DVGG、1DResNet。REVIs 与纹理结合的 1DResNet 分类 OA 为 92.91%、Kappa 为 91.12%；严重病害 Level 4 的完整特征 CatBoost 回归 R² 为 0.9012、RMSE 为 0.0426，自然感染独立验证集对应 R² 为 0.859。

## 贡献与局限
研究提供病害敏感红边指数和先分类再反演的多源框架，并用自然感染地块检验迁移表现，健康样本则由 RFR 获得更好结果。结论限于两个高 LAI 闭合冠层地块，缺少低中 LAI、无症状感染和多种复合胁迫证据，不能据此推断跨作物、跨传感器或病前预警能力。

---
DOI: 10.1016/j.compag.2026.112755
