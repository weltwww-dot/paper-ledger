# A UAV-based real-time detection system of flowering nectar plants using a lightweight deep learning model 总结

## 基本信息
- **标题**: A UAV-based real-time detection system of flowering nectar plants using a lightweight deep learning model
- **作者**: Mingzhu Du、João Valente、Coby van Dooremalen 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号177
- **发表**: 2026-11-13
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10474-y | 📄 [PA_2026_uav-real-time-detection-system_s11119-026-10474-y.pdf](papers/PA_2026_uav-real-time-detection-system_s11119-026-10474-y.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
研究以改进并轻量化的 YOLOv5s 结合无人机边缘计算检测盐肤木蜜源花，在实验条件下取得89.5% mAP，部署加速后达到89.2% mAP和192 FPS的图像处理吞吐。

## 问题与动机
转地养蜂需要及时掌握蜜源开花状态，山区人工调查困难，而传统无人机离线处理又要求专业分析，难以及时应对短花期。研究希望在无人机端完成密集小花检测，降低图像处理时延，为蜜源监测与蜂群转移决策建立可用的系统原型。

## 方法
基于 YOLOv5s 引入坐标注意力、BiFPN、高分辨率小目标检测层、Focal-α EIOU 损失及 K-means++ 锚框优化，再通过 FPGM 剪枝与知识蒸馏实现轻量化。系统由 DJI Matrice 300 RTK、Zenmuse P1 与 Jetson Xavier NX 组成，使用 OSDK 传输影像与位置；通过 TensorRT、精度校准、算子融合及 CPU/GPU 多线程流水线加速切块图像处理。

## 实验与结果
影像采于2019年9月4–12日湖北十堰两块3 ha和18 ha 的盐肤木区域，飞行高度70 m。正射影像切为1024×1024图块，保留788张含花图块，标注57,909朵花，按7:2:1划分训练、验证和测试集，并排除空间相邻图块以降低依赖。轻量模型 mAP 为89.5%、56 FPS；边缘设备加速后 mAP 为89.2%、吞吐192 FPS，对比原 YOLOv5s 的86.1%和34 FPS，分别增加3.1个百分点与约5.6倍速度。

## 贡献与局限
贡献是把面向山区密集小花的检测优化与无人机边缘处理流水线整合，验证了高吞吐处理的计算可行性。作者强调当前评价是实验条件下的原型测试，尚非实际业务场景部署；模型仍需独立地块和日期的数据验证。计数只在图块级评价，未直接形成整地块花量估计，连续航片重叠下的重复计数、覆盖完整性及端用户操作便利性仍待解决。

---
DOI: 10.1007/s11119-026-10474-y | 📄 [PA_2026_uav-real-time-detection-system_s11119-026-10474-y.pdf](papers/PA_2026_uav-real-time-detection-system_s11119-026-10474-y.pdf)
