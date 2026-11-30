# Absolute Orientation Estimation for Agricultural Robots Through Ellipsoid‐Based Magnetometer Calibration and Madgwick Filter 总结

## 基本信息
- **标题**: Absolute Orientation Estimation for Agricultural Robots Through Ellipsoid‐Based Magnetometer Calibration and Madgwick Filter
- **作者**: Fausto Di Domenico、Taihú Pire
- **期刊 / 会议**: Journal of Field Robotics 2026
- **发表**: 2026-11-23
- **日期来源**: Crossref published-online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1002/rob.70383 | 📄 [LOCAL_10.1002_rob.70383.pdf](papers/LOCAL_10.1002_rob.70383.pdf)
## 一句话概括
研究将磁力计椭球校准和 Madgwick 滤波结合，为田间机器人估计相对全球参考系的姿态。

## 问题与动机
农机自主作业需要稳定的姿态输入。车体部件和环境的磁干扰会使磁力计偏移，仅靠常规定位结果也不容易获得可靠航向。

## 方法
作者用受约束的最小二乘椭球拟合修正磁力计的硬铁和软铁畸变，再用 Madgwick 滤波融合磁力计、陀螺仪和加速度计。先在虚拟大豆田控制传感条件，随后用实地工作机器人采集的序列对比视觉惯性 SLAM。

## 实验与结果
仿真中俯仰和横滚的平均误差为 0.98°，航向平均误差为 0.1°。田间序列中，姿态估计与所用 SLAM 参考的平均差异为 3.2°–4.5°。

## 贡献与局限
研究提供了基于低成本惯性与磁传感器的姿态估计流程，并明确了仿真误差与田间参考差异的量测口径。田间对比依赖 SLAM 参考，磁异常和跨地块表现仍需使用独立姿态真值复核。

---
DOI: 10.1002/rob.70383 | 📄 [LOCAL_10.1002_rob.70383.pdf](papers/LOCAL_10.1002_rob.70383.pdf)
