## 基本信息
- **标题**: Machine vision-based wooden stake skewness measurement and springback estimation for robotic Phalaenopsis stem-staking compensation
- **作者**: The-Thinh Pham, Chi-Cuong Tran, Chun-Hsiang Yang et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-01
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112692
- **PDF**: [LOCAL_10.1016_j.compag.2026.112692.pdf](papers/LOCAL_10.1016_j.compag.2026.112692.pdf)

## 一句话概括
构建木支杆偏斜测量与花梗诱发回弹预测两条视觉补偿链，改善蝴蝶兰机器人插杆的落点和最终直立姿态。

## 问题与动机
木杆天然弯曲会使机器人按理想直杆执行时产生插入偏差，花梗固定后释放的弹性能又会使支杆回弹倾斜。仅定位植株或测量杆尖不足以解决最终姿态问题，需要把杆件几何误差和植株力学响应共同纳入补偿。

## 方法
通过参考点与杆尖的图像误差估计三轴偏斜，另用轻量 Pha-YOLO-Seg、Mask NMM 和多视角立体视觉提取花梗长度、曲率、倾角、直径等特征。以 Extra Trees 等学习模型估计夹固后的支杆回弹，将预测用于机器人方向补偿，并以六自由度工业机器人验证位置和姿态补偿效果。

## 实验与结果
三轴偏斜测量 MAE 分别为 0.090、0.156、0.136 mm，机器人偏斜补偿后各轴误差约 0.8 mm；Pha-YOLO-Seg 的 MF1 为 98.30%，加入 Mask NMM 后为 99.05%。Extra Trees 回弹预测训练 R² 为 0.926、测试 R² 为 0.447，测试 MAE 为 0.510°，补偿后水苔与冷杉树皮介质中的残余倾角 MAE 分别为 0.682° 和 1.201°。

## 贡献与局限
研究把支杆几何偏斜和花梗回弹联合转化为机器人补偿量，并以轻量分割和视角选择支持所需表型测量。训练与测试精度差距、介质锚固差异及未测弹性和夹固力等因素限制了泛化，当前主要采用预测式开环补偿，仍需视觉闭环与外部品种验证。

---
DOI: 10.1016/j.compag.2026.112692
