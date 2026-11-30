# Real-time citrus fruit detection and stable 3D localization in wide-row high-density orchards using RGB-D vision 总结

## 基本信息
- **标题**: Real-time citrus fruit detection and stable 3D localization in wide-row high-density orchards using RGB-D vision
- **作者**: Zuoliang Tang、Letian Zi、Nida Maqsood 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112731
- **发表**: 2026-11-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112731 | 📄 [LOCAL_10.1016_j.compag.2026.112731.pdf](papers/LOCAL_10.1016_j.compag.2026.112731.pdf)
## 一句话概括
本文用轻量 CiNet 检测多成熟期柑橘，并结合掩码约束和 Kalman 滤波实现 RGB-D 稳定定位；模型以 2.63 M 参数达到 91.6% mAP0.50，静态遮挡下果心 MAE 约为 5 mm。

## 问题与动机
宽行密植果园中的叶片遮挡、果实重叠和深度空洞，使机械疏果与采摘难以同时获得快速检测和稳定三维位置。误检可能引发机械臂错误动作，而单像素中心深度对遮挡非常敏感；本文希望在有限计算资源上兼顾可靠识别、表面定位和果心估计。

## 方法
从多品种、多发育期 RGB 图像构建 CiHBB，用 ORB 相似度筛除冗余。CiNet 引入全局到局部可控感受野 G2LCRM，并在共享干路解耦检测头中加入高效通道注意力 ECA；定位采用两条路线：掩码网格 MG 进行稳健多点深度采样，掩码视锥球 MFS 通过点云聚类和球拟合估计近似果心，两者都结合 Kalman 滤波抑制时间波动。

## 实验与结果
四川丘陵果园及补充温室图像经筛选得到 5356 张、21744 个果实标注，覆盖幼果、转色和成熟期，训练验证测试按 8:1:1 划分。CiNet 以 2.63 M 参数、6.50 G FLOPs 达到 precision=91.2%、mAP0.50=91.6%，ONNX CPU 前向速度 35.26 FPS。MFS-KF 在静态果实重叠和枝叶遮挡条件下果心 MAE 分别为 4.73、4.92 mm；动态自然果园中，MG-KF 帧间距离差的标准差为 0.12—3.71 mm/帧。

## 贡献与局限
贡献是把多成熟期数据、轻量检测和两种不同几何目标的 RGB-D 定位连接到果园机器人部署。严重遮挡下召回率仍待提升，球拟合对可见表面点分布敏感，计算开销随点云变化；不同运动条件下滤波器的优劣也会改变。MG-KF 估计代表性表面位置，MFS-KF 才近似果心，二者不能混用；35.26 FPS 是检测器前向速度，不能等同于整套机器人采摘效率。

---
DOI: 10.1016/j.compag.2026.112731 | 📄 [LOCAL_10.1016_j.compag.2026.112731.pdf](papers/LOCAL_10.1016_j.compag.2026.112731.pdf)
