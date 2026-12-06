## 基本信息
- **标题**: AGHRI: A dataset and benchmark for multimodal robot perception of humans in agricultural and off-road environments
- **作者**: Prabuddhi Wariyapperuma, Zhuoling Huang, Hai Vu et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-11-30
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112705
- **PDF**: [OA_10.1016_j.compag.2026.112705.pdf](papers/OA_10.1016_j.compag.2026.112705.pdf)
- **代码**: https://github.com/LCAS/AGHRI-dataset-benchmark

## 一句话概括
发布面向农业与越野近距人机协作场景的开源多模态人员感知数据集与五任务评测基准 AGHRI，系统揭示跨领域偏移与复杂遮挡下 2D/3D 检测、跟踪及重识别的性能瓶颈。

## 问题与动机
农业机器人正从隔离作业转向与农工共享非结构化动态空间，安全可靠的人员检测、跟踪与身份保持是人机协作的前提。然而现有农业及越野数据集在场景多样性、传感器模态以及具持续身份 ID 的 2D/3D 跟踪标注上严重不足，而城市自动驾驶或室内数据集（KITTI、nuScenes、JRDB）难以反映大棚、果园和葡萄园中密集植被遮挡、劳作姿态与防护服变化带来的域偏移。

## 方法
研究在紧凑型移动机器人上搭载时间同步的 ZED 2 RGB-D 相机、三路广角鱼眼相机及 Livox Mid-360 三维激光雷达，在草莓塑料大棚、葡萄园、田间步道和农场边坡四类环境下采集 65 段共 27.4 分钟多模态序列（138,741 帧图像与 13,963 帧 LiDAR），标注了 154,002 个 2D 框、27,311 个 3D 框以及 454 条 2D 轨迹和 136 条 3D 轨迹，并覆盖遮挡与持续身份标签。论文同步定义了 2D 人员检测、2D 多目标跟踪、3D 人员检测（纯 LiDAR 与早期相机-LiDAR 融合）、3D 多目标跟踪（纯 LiDAR 与晚期融合）和在线目标人物重识别五大基准协议并开源基准代码与工具。

## 实验与结果
在 AGHRI 留出测试集上的基准评测显示：2D 检测中域内微调后的 YOLOv8s 与 YOLO11s 表现最优，在 ZED RGB 上 mAP@50-95 分别达 0.818 与 0.817（Faster R-CNN 为 0.743），在鱼眼图像上分别为 0.792 与 0.791，跨数据集测试暴露出显著域偏移；2D 跟踪（8 种跟踪器）中 BoT-SORT 取得最高 MOTA（0.9352），ByteTrack 取得最高 IDF1（0.7826）。相比之下 3D 感知更具挑战：纯 LiDAR 检测中从零训练的 SECOND 在 IoU=0.25 时取得最高 BEV AP（0.3228）与 3D AP（0.3189），而严格 IoU=0.50 下 3D AP 降至 0.1335–0.1581；早期融合中微调 YOLO11s 将有效融合率从 0.9218 提至 0.9680、平均 3D 定位误差由 0.4765 m 降至 0.3926 m；晚期融合跟踪（DeepFusionMOT 架构）最高 HOTA 为 0.3553（微调 YOLO11s + 微调 PointPillars）；在线人物重识别中 Gated part-OCLReID 将 Success@0.5 从 rpf-ReID 的 0.360 与 Normal part-OCLReID 的 0.483 提升至 0.557。

## 贡献与局限
填补了农业与越野近距人机协作领域同步多视角相机+3D 激光雷达及身份一致 2D/3D 轨迹开源基准的空白，为安全人机交互算法研发提供可复现基线。局限性在于当前版本仅包含英国单一校园 10–11 月白昼晴/阴天条件下 10 名参与者的 27.4 分钟数据，未涵盖夜间、恶劣天气及多季节跨地域场景，且深度图尚未作为独立模态进行标注和评测。

---
DOI: 10.1016/j.compag.2026.112705
