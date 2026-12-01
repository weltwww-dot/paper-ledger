## 基本信息
- **标题**: Multi-view 3D reconstruction of oyster mushroom cluster growth, volume estimation and harvest-window prediction
- **作者**: Yuqiao Ren, Dimitrios Argyropoulos
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-11-30
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112748
- **PDF**: [LOCAL_10.1016_j.compag.2026.112748.pdf](papers/LOCAL_10.1016_j.compag.2026.112748.pdf)
- **代码**: https://github.com/UCD-d-Lab/Multi-view-RGB-D-3D-Reconstruction-and-MBDS-Analysis-for-Oyster-Mushroom-Growth-Monitoring

## 一句话概括
提出无需标注和训练的多视角 RGB-D 点云流程，连续估计平菇簇尺寸与体积，并以 logistic 生长模型逐步预测采收窗口。

## 问题与动机
平菇簇在短时间内快速生长，形态复杂且自遮挡强，二维图像与单视角深度难以完整表征体积。现有学习式三维分析又需要标注与训练，限制了数据和算力有限农场的使用，因此需要可解释、可物理核对的几何方法。

## 方法
固定多台 RGB-D 相机自动定时采集，经标定、直通过滤重建及 mushroom baseline differential segmentation 从可变形基质中分离新增菇簇。用轴对齐包围盒和体素化估计尺寸与体积，再对归一化体积拟合 logistic 曲线，以一、二阶导数表征生长速率和成熟转折，并将加速度局部最小值作为操作性采收点。

## 实验与结果
研究共四个独立培养周期，每周期监测一袋基质的一簇平菇，以 LiDAR 为参照，并比较不同相机配置；三相机配置的尺寸估计 R² 大于 0.93、RMSE 小于 23.5 mm，体积 R² 为 0.98、RMSE 为 136.1 cm³。体积生长拟合总体 R² 为 0.995，可用轨迹由 30% 增至 70% 时，采收点预测 MAE 从 26.75±5.44 h 降至 1.25±0.96 h。

## 贡献与局限
工作提供了从无人值守采集、基线差分分割到体积生长与采期预测的免训练流程，并公开实现代码。证据只有四簇，早期生长、严重基质变形及缺少干净基线时表现仍受限，所定义成熟点与不同商业目标下的最佳采收时间也需另行校准。

---
DOI: 10.1016/j.compag.2026.112748
