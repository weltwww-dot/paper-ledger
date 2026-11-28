# Mapping Arable Land from Historical Maps (1947–1979) of Northern Finland using XGBoost 总结

## 基本信息
- **标题**: Mapping Arable Land from Historical Maps (1947–1979) of Northern Finland using XGBoost
- **作者**: Anneli Ågren
- **期刊 / 会议**: Scientific Data 2026
- **卷期 / 文章号**: 13，文章号1741
- **发表**: 2026-11-25
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1038/s41597-026-08849-x | 📄 [SDATA_2026_mapping-arable-land-historical-maps_s41597-026-08849-x.pdf](papers/SDATA_2026_mapping-arable-land-historical-maps_s41597-026-08849-x.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://github.com/anneliagren/HistoricalArableLandNorthFinland

## 一句话概括
利用 XGBoost 从芬兰北部历史扫描地图提取耕地与园地，生成可与现代土地覆盖数据对齐的20米栅格，最终地图的耕地 F1 达0.999。

## 问题与动机
芬兰适用于土地利用变化分析的数字数据主要覆盖2000年以后，难以研究北极地区更长时段的耕地演变。历史基础地图包含田块位置，但纸张老化、图幅颜色差异以及文字和道路等叠印图形妨碍直接按颜色提取，需要在保留历史独立性的同时自动恢复连续耕地分布。

## 方法
从1:20,000基础地图的1米扫描栅格提取 RGB、波段比值、强度色调饱和度及绿色最小值滤波等十项特征，用 XGBoost 区分耕地、图形和其他地类；采用按图幅划分的训练测试集、类别权重及 Optuna 贝叶斯调参，并用 SHAP 解释特征。预测后去除图形并按邻域填补，以多数规则聚合至20米，并与芬兰现代协调土地覆盖栅格对齐；不引入现代土地利用辅助信息，以避免后续变化检测中的循环依赖。

## 实验与结果
研究覆盖北极圈南北约3°内的芬兰北部，共938幅地图、93,800平方千米；实际选取各位置最早可用的1949–1979年图幅。76幅地图提供5,556个人工标注点，按图幅约80%/20%划分；1米分类的 Cohen κ 与 MCC 均为0.992。另以34幅独立图幅的864个参考点检验20米最终地图，整体 κ 与 MCC 均为0.998，耕地 F1 为0.999。

## 贡献与局限
研究补齐了芬兰北部卫星时代以前的田块尺度耕地资料，并公开数据、处理代码和来源图幅索引，支持历史土地利用与泥炭地恢复研究。数据是不同年份拼接的时空复合体，不能当作单一历史时点；部分偏远区域没有原始地图，NoData 不能当作非耕地。20米聚合会遗漏小田块及窄边缘，边界定位误差未进行系统统计评估，迁移到其他历史地图还需适配图式和尺度。

---
DOI: 10.1038/s41597-026-08849-x | 📄 [SDATA_2026_mapping-arable-land-historical-maps_s41597-026-08849-x.pdf](papers/SDATA_2026_mapping-arable-land-historical-maps_s41597-026-08849-x.pdf)
