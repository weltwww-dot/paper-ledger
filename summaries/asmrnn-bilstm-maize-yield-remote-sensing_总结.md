## 基本信息
- **标题**: Enhancing maize yield estimates with advanced adaptive scalable meta-heuristic recurrent neural networks and time series remote sensing data
- **作者**: R. Karthiban, K.E. Kannammal
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-02
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112619
- **PDF**: [LOCAL_10.1016_j.compag.2026.112619.pdf](papers/LOCAL_10.1016_j.compag.2026.112619.pdf)

## 一句话概括
提出 ASMRNN-BiLSTM 玉米估产框架，将遥感空间特征、双向时间依赖和 Improved Snow Geese Optimization Algorithm 超参数搜索结合，用于印度恒河平原冬玉米产量估计。

## 问题与动机
单纯空间模型或单向时序模型难以同时表示作物生长的区域异质性和季节依赖，复杂混合网络又依赖有效调参。遥感缺测、噪声和不同生长阶段的信息强弱差异进一步影响估产稳定性。

## 方法
将 MODIS 衍生的 FPAR、LAI、VTCI 经时间插值、归一化和 500 m 重采样后组织为 3—5 月九个十日尺度的三变量序列。先由自适应卷积与池化提取特征，再以 BiLSTM 同时学习前后时序关系，ISGOA 以验证 RMSE 为适应度搜索学习率、卷积和网络规模等超参数。

## 实验与结果
研究使用印度 Bihar、West Bengal、Punjab、Uttar Pradesh、Haryana 五邦 2018—2022 年冬玉米产量与遥感数据，并比较 CNN-LSTM、DACM、LSTM 等基线。按表 7 的统计口径，ASMRNN 的 RMSE 为 315.51±40.17 kg/ha、MAPE 为 3.12±0.41%、R² 为 0.98±0.01，CNN-LSTM 对应 RMSE 为 603.17±70.30 kg/ha。表 9 中移除 ISGOA 后，完整架构的 R² 从 0.98 降至 0.80，RMSE 增至 409.26 kg/ha。

## 贡献与局限
研究把自适应特征提取、双向序列学习和元启发式调参整合为遥感估产流程，并通过模块消融检验组合价值。常规训练测试未严格强制空间与时间独立，且正文、表格中的部分指标和提升幅度存在不一致，因此上述数字明确采用表 7 与表 9 的口径；跨区域、极端天气外推和数据可复现性仍需进一步验证。

---
DOI: 10.1016/j.compag.2026.112619
