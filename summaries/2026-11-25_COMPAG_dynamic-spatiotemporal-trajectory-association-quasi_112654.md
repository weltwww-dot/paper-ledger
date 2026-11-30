# Dynamic spatiotemporal trajectory association for quasi-full-surface apple defect counting under rotational constraints 总结

## 基本信息
- **标题**: Dynamic spatiotemporal trajectory association for quasi-full-surface apple defect counting under rotational constraints
- **作者**: Yingjie Zhang、Xuanwei Zhang、Mingcan Zhai 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112654
- **发表**: 2026-11-25
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112654 | 📄 [LOCAL_10.1016_j.compag.2026.112654.pdf](papers/LOCAL_10.1016_j.compag.2026.112654.pdf)
- **代码**: https://github.com/zyj010807/GMED-YOLO-STTAC

## 一句话概括
将定向滚动、GMED-YOLO、ByteTrack 和时空轨迹关联计数结合，在受约束旋转的苹果视频中抑制遮挡后重复计数，独立90段视频的平均计数精度达93.21%。

## 问题与动机
旋转苹果的缺陷会周期性消失和重现，边缘畸变、低对比度与小目标又会导致漏检和轨迹断裂，普通跟踪按身份计数容易重复。三维重建和多视图拼接虽可增加覆盖，但处理负担较重；研究希望在受控输送条件下获得接近整表面的分类缺陷计数，同时承认果梗和萼部凹陷存在观测盲区。

## 方法
机械定向滚动模块使苹果围绕果梗—萼轴旋转，提供缺陷纵坐标近似稳定的条件；GMED 模块将浅层多尺度边缘信息门控融合到 YOLO 颈部和检测头，改善小而模糊缺陷定位。检测后以 ByteTrack 形成轨迹，再用由运动学推导的时间窗口和纵坐标约束执行 STTAC 断轨关联，合并同一缺陷重现产生的多条轨迹，并进行分类型计数。

## 实验与结果
数据来自480个阿克苏富士苹果，涵盖刺伤、碰伤和苦痘三类缺陷，每果在1.49秒通行中获取134帧。GMED-YOLO 的 Precision 为97.5%、Recall 为94.6%、mAP50 为97.1%，工作站检测速度435.08 FPS。五个预设种子下 mAP50–95 为62.84±0.56，YOLO26 为61.75±0.37，Holm 校正后 p=0.0686。独立锁定的90视频计数集上 MACP 为93.21%（95% CI 88.97%–96.85%），三类平均绝对计数误差由按身份计数的3.311降至0.267次/视频；47果几何测量的平均可观测覆盖率为93.71%。

## 贡献与局限
核心贡献是把约束旋转的机械条件与断轨关联结合，计数改进具有独立视频证据；检测器相对基线的五种子增益未达到校正后的统计显著性。主要验证限于单品种、产区和季节，果梗及萼部仍有盲区；计数目前属于采后轨迹后处理，尚未建立完整在线链路延迟。关联依赖果径、滑移和固定空间阈值，嵌入式部署、光照变化、传送振动与不同速度仍需测试。

---
DOI: 10.1016/j.compag.2026.112654 | 📄 [LOCAL_10.1016_j.compag.2026.112654.pdf](papers/LOCAL_10.1016_j.compag.2026.112654.pdf)
