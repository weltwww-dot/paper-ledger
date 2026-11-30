# Cotton seedling counting in different observation windows based on UAV RGB imagery combined with deep learning 总结

## 基本信息
- **标题**: Cotton seedling counting in different observation windows based on UAV RGB imagery combined with deep learning
- **作者**: Maoguang Chen、Ke Wang、Na Su 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112659
- **发表**: 2026-11-25
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112659 | 📄 [LOCAL_10.1016_j.compag.2026.112659.pdf](papers/LOCAL_10.1016_j.compag.2026.112659.pdf)
## 一句话概括
研究以 FasterNet-Ghost-YOLOv8s 从无人机 RGB 影像计数棉苗，在降低模型规模并提高速度的同时，量化播后时间、种植密度和品种对可靠观测窗口的影响。

## 问题与动机
棉苗数量为补种和后续栽培提供依据，但叶片重叠随生长与密度变化，不同品种也会形成不同识别难度。仅在单时点验证检测器不足以指导实际航测，研究因此同时优化轻量模型，并寻找在不同密度、品种下能够稳定估计苗数的观测时段。

## 方法
以 YOLOv8s 为基础，用 FasterNet 的部分卷积和逐点卷积构建轻量主干，再引入 GhostConv 减少特征生成开销。无人机影像经拼接、正射与地块裁切后统一为640×640图像，人工标注并按7:2:1分为训练、验证和测试集；比较检测精度、速度与苗数回归指标，并按播后天数、密度和品种分析观测窗口。

## 实验与结果
试验在新疆昌吉华兴农场开展，棉花于2024年4月30日播种，在播后15、17、19、22和23天采集无人机 RGB 影像，每个时期400张，共2000张。FasterNet-Ghost-YOLOv8s 的 AP 为0.959，模型规模按文中报告为3.72 MB，较原模型减少66.6%，速度123.46 FPS、提高19.8%，总体苗数估计 R²=0.975。22天时 R²=0.988、rRMSE=3.192%；不同品种 rRMSE 为2.780%–5.459%。结论推荐低于27万株/ha时关注15–23天，高密度关注19–22天，最高密度处理的高精度窗口进一步收窄。

## 贡献与局限
贡献是把轻量棉苗计数与观测时机选择联合研究，说明提高检测器精度之外，还需按栽培条件确定有效窗口。作者指出模型不能自动识别棉花品种，需扩充品种数据并融合品种分类；未细分一天内不同光照时段的影响，也未验证实际实时检测能力。因此离线推理速度不能直接替代田间端到端部署验证，观测窗口亦需结合具体密度与品种解释。

---
DOI: 10.1016/j.compag.2026.112659 | 📄 [LOCAL_10.1016_j.compag.2026.112659.pdf](papers/LOCAL_10.1016_j.compag.2026.112659.pdf)
