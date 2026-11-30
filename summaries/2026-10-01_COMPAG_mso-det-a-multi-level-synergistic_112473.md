# MSO-Det: A multi-level synergistic optimization framework for robust spike object detection in field scenes 总结

## 基本信息
- **标题**: MSO-Det: A multi-level synergistic optimization framework for robust spike object detection in field scenes
- **作者**: Yiqun Wang、Shuo Zhang、Xiaolong Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112473
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112473 | 📄 [LOCAL_10.1016_j.compag.2026.112473.pdf](papers/LOCAL_10.1016_j.compag.2026.112473.pdf)
## 一句话概括
研究提出MSO-Det，通过编码、特征融合和监督协同优化，提高复杂田间图像中麦穗及稻穗检测的鲁棒性。

## 问题与动机
田间穗密度、背景和采集平台变化使检测器容易失效。密集遮挡还会带来边界标注不确定性，仅增强单个模块难以同时解决这些问题。

## 方法
在D-FINE-S基础上，以场景自适应频域波传播调整特征响应。利用超图融合跨尺度语义，再按边框距离分布的不确定性进行课程式损失加权。模型仅用GWHD训练，并直接测试未见的水稻数据。

## 实验与结果
在GWHD的18个分布外测试域，AP由22.2%升至32.2%，AP@0.75由13.1%升至27.8%。跨作物测试DRPD的AP为24.9%，并在不同密度和遮挡分组中获得改善。

## 贡献与局限
研究提供了联合处理密度变化、域偏移与定位噪声的检测方案。干旱土壤亮斑、极端遮挡和高空成像仍会导致误检漏检，跨分辨率适应尚需加强。

---
DOI: 10.1016/j.compag.2026.112473 | 📄 [LOCAL_10.1016_j.compag.2026.112473.pdf](papers/LOCAL_10.1016_j.compag.2026.112473.pdf)
