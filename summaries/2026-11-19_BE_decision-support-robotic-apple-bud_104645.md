# Decision support framework for robotic apple bud thinning based on bud density and spatial distribution 总结

## 基本信息
- **标题**: Decision support framework for robotic apple bud thinning based on bud density and spatial distribution
- **作者**: Kittiphum Pawikhum、Paul Heinemann、Shanthanu Krishna Kumar 等
- **期刊 / 会议**: Biosystems Engineering 2026
- **卷期 / 文章号**: 273，文章号104645
- **发表**: 2026-11-19
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.biosystemseng.2026.104645 | 📄 [LOCAL_10.1016_j.biosystemseng.2026.104645.pdf](papers/LOCAL_10.1016_j.biosystemseng.2026.104645.pdf)
## 一句话概括
研究把 RGB-D 枝条测径、YOLO 芽检测与芽密度和邻距规则结合，为苹果枝条选择性疏芽提供建议；60条枝的两季验证中50次决策与人工一致，漏检导致的10次漏报仍是主要障碍。

## 问题与动机
苹果早期负载调节影响果实大小和后续开花，但人工按枝条承载能力和芽间距决定去留十分费工。单纯检测芽数不足以产生可执行建议，研究希望将目标枝条分离、承载能力估计与空间分布规则连成流程，为未来机器人选择性疏芽提供决策基础。

## 方法
在四自由度圆柱机械臂上集成 Femto Bolt 局部 RGB-D 相机，并以 Kinect Azure 全局相机辅助定位。通过深度筛选、形态学清理和骨架图分析分离枝干，在枝条基部外2 cm处测径并计算截面积；用 YOLO11 检测目标枝上的果芽，以单位截面积芽数判断是否疏除，再按三维近邻间距选择拥挤候选芽，同时遵循保留端芽等园艺规则。

## 实验与结果
试验位于美国宾夕法尼亚州 Biglerville 的 Penn State FREC，使用2014年栽植、bud-9砧木的 Golden Delicious。建模采集3180张影像并按70%/20%/10%划分；YOLO11 精确率69.03%、召回率54.02%、mAP@50=59.68%。独立枝条验证分别在2025与2026年3月各用30条枝，共60条，检测到人工芽总数的84%。50次建议与人工一致，包括32次无需疏芽和18次需疏芽；其余10次均为漏报需疏芽，未出现多余疏芽建议。

## 贡献与局限
贡献是把机器视觉测量转为具有园艺依据的枝条疏芽判断和候选芽排序。漏检会低估芽密度并造成疏芽不足，当前三维邻距排序在弯曲、扭转枝条上也可能出错；真正沿中心线排序和骨架法向测径尚未充分建立。系统未显式考虑芽活力、健康、枝龄等生理属性，深度绝对精度未单独田间验证，仍停留在枝条级决策，机械去芽及闭环自主作业需要后续集成验证。

---
DOI: 10.1016/j.biosystemseng.2026.104645 | 📄 [LOCAL_10.1016_j.biosystemseng.2026.104645.pdf](papers/LOCAL_10.1016_j.biosystemseng.2026.104645.pdf)
