## 基本信息
- **标题**: TeaPose-Plus: multi-target and multi-keypoint detection of tea bud leaves with structural prior and coordinate optimization
- **作者**: Tianci Chen, Haoxin Li, Jiazheng Chen et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-07
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112762
- **PDF**: [LOCAL_10.1016_j.compag.2026.112762.pdf](papers/LOCAL_10.1016_j.compag.2026.112762.pdf)
- **代码**: https://github.com/Sugar-ctc/tea_keypoints

## 一句话概括
提出融合结构先验知识引导与分布坐标感知的茶芽姿态估计网络 TeaPose-Plus，显著提升复杂遮挡环境下名优茶嫩芽关键点定位与机械采摘成功率。

## 问题与动机
名优茶自动化采摘需精准定位细小且与背景颜色相近的茶芽及茎秆采摘点，但自然茶园中芽叶高度密集、姿态多变且存在严重遮挡，导致常规热图关键点模型易发生关键点错连、位置漂移和量化解码误差。

## 方法
作者以 AlphaPose（FastPose 骨干）为基础提出 TeaPose-Plus，用于估计茶芽 6 个关键点（芽尖、芽中、叶尖、叶中、交叉点与采摘茎点）。核心包含两项模块：一是结构先验知识引导（PKI），基于关键点连接拓扑图提取全局 9-bin 霍夫直线方向直方图与局部 9-bin Sobel 梯度方向特征，并通过 L2 正则化特征对齐损失（l_KH）在训练阶段约束颈部高维表征，推理阶段零额外开销；二是分布坐标感知（DCP），利用高斯热图平滑调制与二阶泰勒展开极值解码实现亚像素级坐标精定位。

## 实验与结果
在自建英红九号茶芽关键点数据集（1,434 张原图增强至 4,936 张、37,776 个样本，其中 32.43% 部分遮挡、18.62% 严重遮挡）上，TeaPose-Plus 取得 PCK=91.37%、OKS=82.02%、AP=89.86%、Acc=81.32% 与 NME=0.0538（3 次消融均值 PCK 91.45%、AP 89.92%），全面超越 AlphaPose（PCK 74.92%、AP 58.98%、NME 0.1576）、HRNet-Ghost、HarDNet、YOLOv8-pose、RTMPose 与 ViTPose，并以 40.631M 参数量和 12.194G FLOPs 在减少 25.918M 参数的情况下达到与 HRNet 相当的精度。在实机验证中，30 次定位测试平均误差为 6.60 mm（范围 3.07–10.61 mm），50 次真实采摘定位试验成功 41 次（成功率 82%）。

## 贡献与局限
贡献在于将显式几何拓扑先验与亚像素热图解码引入茶芽姿态估计，并打通从多目标关键点感知到实机机械臂采摘定位的闭环验证，同时开源了关键点代码仓库。局限在于数据仅覆盖广东单一品种（英红九号）、各关键点采用等权损失未突出茎点与交叉点权重，且茎秆完全遮挡时缺乏直接深度信息，近距动态视野也易裁切目标。

---
DOI: 10.1016/j.compag.2026.112762
