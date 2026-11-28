# Precision maize crop height mapping using multispectral and LiDAR data from unmanned aerial system 总结

## 基本信息
- **标题**: Precision maize crop height mapping using multispectral and LiDAR data from unmanned aerial system
- **作者**: Kushal KC、Sami Khanal
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号170
- **发表**: 2026-10-31
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10469-9 | 📄 [PA_2026_precision-maize-crop-height-mapping_s11119-026-10469-9.pdf](papers/PA_2026_precision-maize-crop-height-mapping_s11119-026-10469-9.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
本文对比评估了无人机多光谱 SfM 三维点云与机载 LiDAR 在稀疏与郁闭玉米冠层下的株高反演性能，证明利用生长初期稀疏冠层数字地形模型（DTM）作为基准可将郁闭冠层多光谱株高估计精度提升至与昂贵 LiDAR 相当的水平（r=0.92，nRMSE=17%）。

## 问题与动机
株高是监测玉米长势、生物量与倒伏风险的关键结构表型。无人机载 LiDAR 穿透能力强、测高精准，但硬件与运营成本高昂，难以在常规农业生产中普及；相比之下，农田已广泛配备的多光谱无人机可通过运动恢复结构（SfM）重建三维点云，但在玉米中后期冠层完全郁闭时光学影像难以穿透叶片获取真实地面高程，导致单时相株高严重低估，亟需低成本且实用的郁闭冠层地面高程修正方案。

## 方法
研究于 2023 年在美国俄亥俄州南查尔斯顿西部农业研究站 0.4 ha 玉米试验田（80 个小区，5 个播期 × 4 个杂交种 × 4 重复）开展，在稀疏冠层期（6 月 8 日，V4–V5 期）和郁闭冠层期（8 月 15 日，VT 抽雄期）同步采集无人机多光谱影像（DJI M200 + MicaSense RedEdge-MX，40 m 航高，5 个 Trimble R8 RTK-GNSS 地面控制点，Pix4D 重建点云）和无人机 LiDAR 点云（Freefly Alta X + Velodyne VLP-16 Hi-Res，44 m 航高，Applanix APX15 直接定向）。两类点云统一采用空间局部网格（SLG）滤波法生成冠层高度（1 m × 1 m 网格，大于 0.76 m 行距；以 99 分位高程作为冠层表面模型 CSM，1 分位高程作为数字地形模型 DTM，株高 = CSM − DTM）。针对多光谱 SfM 在郁闭冠层下的失效问题，作者设计并比较了两种缓解策略：策略一保持 CSM 为 1 m 网格，将 DTM 地面点搜索窗口由 1 m 逐步扩大至 2、3、4、5、10、20、30、40 m 以捕捉局部冠层缝隙裸土；策略二直接复用生长早期（6 月 8 日）稀疏冠层多光谱生成的 DTM 作为 8 月 15 日郁闭冠层 CSM 的地面基准。

## 实验与结果
以每个生育期随机布设的 12 个 0.5 m × 0.5 m 样方实测株高为真值（稀疏期均值 38.27±11.71 cm，郁闭期均值 218.43±37.25 cm）。稀疏冠层期，单时相多光谱与 LiDAR 均表现良好，多光谱 r=0.90、MAE=11.44 cm、RMSE=12.49 cm、nRMSE=32%，LiDAR 精度更高（r=0.81、MAE=5.16 cm、RMSE=6.68 cm、nRMSE=17%）。进入郁闭冠层期后，常规 1 m 网格单时相多光谱点云因穿透深度不足 1 m 导致 DTM 严重高估、株高估算完全失效（r=-0.10、MAE=123.45 cm、RMSE=133.07 cm、nRMSE=61%），而 LiDAR 仍保持稳健（r=0.78、MAE=27.46 cm、RMSE=33.83 cm、nRMSE=15%）。引入缓解策略后，策略一（扩大地面搜索网格）在 30 m 窗口达到最优，使郁闭期多光谱误差大幅收敛至 r=0.76、MAE=54.39 cm、RMSE=61.19 cm、nRMSE=28%；策略二（复用早期稀疏冠层 DTM）效果尤为显著，将郁闭期多光谱株高反演提升至 r=0.92、MAE=34.52 cm、RMSE=37.15 cm、nRMSE=17%，在显著降低硬件成本的前提下取得了与机载 LiDAR 高度可比的精度。

## 贡献与局限
本文定量刻画了多光谱 SfM 与 LiDAR 在不同冠层郁闭度下的测高边界，证实单次播后早期（或裸土期）多光谱航测构建的静态 DTM 可作为全生育期低成本地面高程基准，使常规多光谱无人机具备替代昂贵 LiDAR 进行玉米高密度冠层株高监测的实用潜力。其局限在于：试验仅在单一 0.4 ha 平坦均质玉米田的两个生育期开展且每期仅含 12 个地面验证样方；大窗口网格扩展法（30–40 m）在坡地或复杂微地形农田易引入地形失真；多光谱相机受光照与点云密度限制仍低于 RGB 与 LiDAR，未来需在多作物、起伏地形与更大尺度农田中进一步验证。

---
DOI: 10.1007/s11119-026-10469-9 | 📄 [PA_2026_precision-maize-crop-height-mapping_s11119-026-10469-9.pdf](papers/PA_2026_precision-maize-crop-height-mapping_s11119-026-10469-9.pdf)
