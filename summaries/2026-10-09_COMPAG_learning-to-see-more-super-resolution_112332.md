# Learning to see more: Super-resolution for spectral, spatial, and temporal extensions in precision agriculture 总结

## 基本信息
- **标题**: Learning to see more: Super-resolution for spectral, spatial, and temporal extensions in precision agriculture
- **作者**: Arif Masrur、Peder A. Olsen、Paul R. Adler 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112332
- **发表**: 2026-10-09
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112332 | 📄 [LOCAL_10.1016_j.compag.2026.112332.pdf](papers/LOCAL_10.1016_j.compag.2026.112332.pdf)
## 一句话概括
研究以轻量超分辨率融合无人机与Sentinel-2影像，扩展可见光影像的光谱及卫星的时空覆盖，用于覆盖作物生物量和氮含量估算。

## 问题与动机
卫星覆盖广却难呈现田内细节，无人机影像精细但采集成本高、覆盖有限。廉价RGB相机又缺少红边与近红外信息，影响作物性状监测。

## 方法
先用无人机高光谱数据与卫星波段协调生成高分辨率训练目标，再以SRCNN学习影像融合。分别测试RGB光谱扩展至12.5厘米，以及仅输入卫星影像生成1米结果的空间、时间扩展，并用随机森林估算实测作物性状。

## 实验与结果
光谱扩展的平均PSNR为32.42 dB。相较原始Sentinel-2，生物量估算RMSE由0.87降至0.71 Mg/ha，氮含量RMSE由25.10降至17.18 kg/ha，分别约降低18%与31%。

## 贡献与局限
该系统展示了少量无人机观测支持更广域精细监测的可能。跨区域、作物泛化和全季节时间扩展仍需验证，最佳采集频率及成本收益也尚未确定。

---
DOI: 10.1016/j.compag.2026.112332 | 📄 [LOCAL_10.1016_j.compag.2026.112332.pdf](papers/LOCAL_10.1016_j.compag.2026.112332.pdf)
