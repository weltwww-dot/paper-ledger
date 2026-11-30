# GC-3DGS-pheno: geometry-constrained 3d Gaussian splatting for affordable plant point cloud reconstruction and high-precision phenotyping 总结

## 基本信息
- **标题**: GC-3DGS-pheno: geometry-constrained 3d Gaussian splatting for affordable plant point cloud reconstruction and high-precision phenotyping
- **作者**: Yandong Wu、Weiliang Wen、Yongji Zhu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112467
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112467 | 📄 [LOCAL_10.1016_j.compag.2026.112467.pdf](papers/LOCAL_10.1016_j.compag.2026.112467.pdf)
## 一句话概括
研究用手机多视角视频和几何约束高斯泼溅重建玉米点云，经自适应加密与叶片网格化实现低设备门槛的器官表型提取。

## 问题与动机
专业三维设备价格较高，普通高斯泼溅虽然渲染逼真，却可能缺乏足够准确和连续的几何信息，影响薄叶片的定量测量。

## 方法
对三个生育阶段51株玉米、559片叶采集视频，以曝光预处理和Fast3R初始化，加入单视角与跨视角几何约束，再按高斯协方差加密采样。用花盆已知尺寸恢复尺度，经器官分割和NKSR网格提取叶长、叶宽与叶面积。

## 实验与结果
叶长和叶宽相对人工测量的决定系数分别为0.971和0.933，均方根误差分别为1.107和0.915厘米。网格叶面积相对长度宽度经验公式参照的决定系数为0.896，误差13.6平方厘米。几何优化每场景约需15—18分钟。

## 贡献与局限
把消费级影像接入点云与器官表型流程，并通过有无加密对照验证下游测量改善。叶面积参照为0.75倍叶长乘叶宽估计。验证缺少高精度几何真值，其他作物仅作定性示例。

---
DOI: 10.1016/j.compag.2026.112467 | 📄 [LOCAL_10.1016_j.compag.2026.112467.pdf](papers/LOCAL_10.1016_j.compag.2026.112467.pdf)
