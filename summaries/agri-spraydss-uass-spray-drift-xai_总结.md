## 基本信息
- **标题**: Decoding spray drift from unmanned aerial spraying systems: From prediction to decision with threshold insights and mitigation strategies
- **作者**: Xiangshuai Li, Fangkui Zhao, Shiyu Li et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-11-09
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112541
- **PDF**: [LOCAL_10.1016_j.compag.2026.112541.pdf](papers/LOCAL_10.1016_j.compag.2026.112541.pdf)
- **代码**: https://github.com/lixiangshuai/Agri-SprayDSS-UASS

## 一句话概括
构建面向植保无人机雾滴飘移的可解释机器学习预测与决策闭环框架，耦合 XGBoost、Sobol-SHAP 归因与开源 Web 平台 Agri-SprayDSS-UASS 提供分雾滴粒径操作阈值与减飘建议。

## 问题与动机
植保无人机（UASS）作业高度与飞行速度较高，受气象和流场影响易发生农药雾滴飘移造成非靶标环境污染。传统机理模型（AGDISP、CFD）计算开销大且难以适配多样多旋翼构型，而现有黑箱机器学习飘移模型缺乏对变量非线性交互与安全阈值的清晰解释，无法直接指导田间施药窗口选择与参数调控。

## 方法
研究基于 DJI T30 和 T40 两种植保无人机在多气象与作业参数下的田间实测飘移率数据，经单因素方差分析与 Tukey HSD 检验划分为细雾滴与中等雾滴两类数据集，利用嵌套五折交叉验证对比 RF、XGBoost、GBM、BRR、ANN 和 SVR 六种回归算法。随后针对最优 XGBoost 模型联合应用基于 Saltelli 采样的 Sobol 全局敏感性分析、SHAP 交互/依赖分析（结合 LOWESS 零交点及 300 次自助法区间估计）与三维偏依赖图（3D PDPs）提取分粒径减飘操作阈值，最终基于 Python Streamlit 开发并开源 Agri-SprayDSS-UASS 实时决策支持系统。

## 实验与结果
在嵌套五折交叉验证中，XGBoost 在细雾滴和中等雾滴数据集上均取得最高精度，平均交叉验证 R² 分别达 0.9425 和 0.9166，且平均 RMSE 与 MAE 均低于其余五种模型。Sobol 与 SHAP 分析一致表明风速为首要主导因子，其次为作业高度与温度；其中细雾滴总阶敏感度显著高于一阶敏感度（存在强烈变量交互），而中等雾滴以风速一阶独立效应为主。模型推导的操作参考阈值表明：细雾滴在风速 <2.20 m/s、作业高度 <2.92 m 且匹配合适航速时可有效减飘；中等雾滴耐受范围更宽，建议风速 <3.78 m/s、高度 <3.34 m、航速 <5.09 m/s。Agri-SprayDSS-UASS 可依据 8 项实时输入输出飘移风险、SHAP 力图及超限告警与调参建议。

## 贡献与局限
实现了植保无人机飘移建模从纯“黑箱预测”向“预测—归因—阈值—实时决策支持”闭环的跨越，并提供了开源 Web 工具以支撑精准施药减飘作业。局限性在于模型以标准化 50% 药箱载荷下作业高度作为旋翼下洗气流的代理变量，且仅在特定测试机型与田间数据范围内完成内部验证，所提 LOWESS-SHAP 拐点属于数据驱动解释参考值而非普适物理机理阈值，迁移至不同载荷、旋翼构型或冠层高度时需独立验证与重标定。

---
DOI: 10.1016/j.compag.2026.112541
