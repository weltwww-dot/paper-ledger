# A tool for quantifying Grapevines Vigour: Accurate canopy cover and crop volume assessment via drone-based point clouds from conventional and oblique RGB cameras 总结

## 基本信息
- **标题**: A tool for quantifying Grapevines Vigour: Accurate canopy cover and crop volume assessment via drone-based point clouds from conventional and oblique RGB cameras
- **作者**: Agustín Sevilla、David Hernández-López、Rocío Ballesteros 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号174
- **发表**: 2026-11-07
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC 4.0，仅留本地不公开入库）
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10475-x
- **PDF**: [PA_2026_public_s11119-026-10475-x.pdf](papers/PA_2026_public_s11119-026-10475-x.pdf)

## 一句话概括
本文以无人机 RGB 摄影测量的 DSM–DTM 几何差估计单株葡萄冠层覆盖和体积，三年试验中覆盖率 R²最高为 0.97，并发现 BBCH 75—81 阶段的冠层体积更适合关联修剪重量。

## 问题与动机
葡萄长势在田间存在明显空间差异，传统目测主观、叶面积测量费工，光谱指数又容易受到光照和高覆盖饱和影响。精细点云体积重建虽然可行，却常需复杂倾斜航摄及高计算量；研究希望用常规几何产品构建成本较低、便于识别异常植株的长势评估工具。

## 方法
用常规 RGB 和五镜头倾斜相机进行无人机航摄，经 Agisoft Metashape 生成点云、数字表面模型 DSM 和数字地形模型 DTM。按单株框架提取高于地表 0.05 m 的像元，以面积比例估计绿色冠层覆盖 GCC，以地表高差与像元面积计算体积 BV，并生成单株长势地图和异常提示。覆盖率与 GEO-LAIC 比较，体积与 alphashape 点云估计比较，再与实测修剪重量建立关系。

## 实验与结果
研究覆盖西班牙 Albacete 的 Tarazona de la Mancha 一处 1.27 ha 篱架葡萄园，品种为 Garnacha tinta，连续观察 2023—2025 三个生长季。33 次无人机航摄用于 GCC 评价，10540 个观测用于 BV 对比；GCC 与参考结果的 R²最高达 0.97、RMSE 小于 0.04，BV 与 alphashape 的 R²为 0.65。BV 比 GCC 更能反映修剪重量，较优估计时期位于 BBCH 75—81，即豌豆大小果粒至转熟初期。

## 贡献与局限
本文将单株几何长势指标、季节跟踪和异常植株提示整合为工具，降低对昂贵多光谱与复杂三维封闭形状重建的依赖。体积与参考算法只有中等一致性，仍需标定；单一几何变量难以充分预测修剪重量，作者建议采用多变量或机器学习。点云地面分类、遮挡和航摄质量仍影响结果，倾斜相机虽然减轻遮挡，却增加数据处理需求；当前验证也集中于一处葡萄园。

---
DOI: 10.1007/s11119-026-10475-x | 📄 [PA_2026_public_s11119-026-10475-x.pdf](papers/PA_2026_public_s11119-026-10475-x.pdf)
