# From instantaneous UAV-METRIC retrievals to daily evapotranspiration: Error propagation and attribution across conventional upscaling methods in a drip-irrigated citrus orchard 总结

## 基本信息
- **标题**: From instantaneous UAV-METRIC retrievals to daily evapotranspiration: Error propagation and attribution across conventional upscaling methods in a drip-irrigated citrus orchard
- **作者**: Quanshan Liu、Ningbo Cui、Shunsheng Zheng 等
- **期刊 / 会议**: Agricultural Water Management 2026
- **卷期 / 文章号**: 338，文章号110957
- **发表**: 2026-11-19
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC 4.0，仅留本地不公开入库）
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.agwat.2026.110957
- **PDF**: [AWM_2026_public_j.agwat.2026.110957.pdf](papers/AWM_2026_public_j.agwat.2026.110957.pdf)

## 一句话概括
滴灌柑橘园的配对误差分解表明，瞬时 UAV-METRIC 偏差传播是日蒸散误差的重要来源，短波辐射比与参考蒸散分数在当前观测条件下表现接近。

## 问题与动机
无人机可获得空间精细的瞬时蒸散，但灌溉核算需要日总量。传统时间升尺度可能放大瞬时反演误差，若只比较最终日尺度精度，就难以区分升尺度公式本身、输入误差传播及二者相互作用的贡献。

## 方法
以涡度协方差 EC 和 UAV-METRIC 两种瞬时蒸散分别驱动参考蒸散分数、蒸发分数、净辐射比、短波辐射比和正弦函数五种升尺度方法。通过配对计算分离升尺度误差与替换瞬时输入后增加的传播误差，采用 MSE 分解量化交叉项，并以 bootstrap 区间评价各组成的不确定性与优势证据。

## 实验与结果
在四川仁寿约6.07 ha的滴灌晚熟 Daya 柑橘园采集27个日期的无人机多光谱及热红外影像，2022年7次、2023年20次，主要接近正午。瞬时反演 R²=0.624，RMSE=0.154 mm/h，偏差为+0.076 mm/h；以 EC 为输入时四种比值法日 RMSE 为0.294–0.334 mm/d。瞬时差异的传播敏感性斜率为6.12–8.57 h，最终短波辐射比与参考蒸散分数 RMSE 分别0.969、1.012 mm/d。

## 贡献与局限
研究通过配对框架定位日蒸散误差来源，说明改善瞬时输入质量往往比在误差相近的升尺度方法间选择更关键。四种比值法交叉项点估计呈抵消、正弦法呈强化，但所有方法该项95%区间均含零，不能断言交互方向稳健。单果园、离散近正午航次、固定无人机范围与动态 EC 足迹差异，以及缺少完整水分状态分类，限制数值和方法排序外推。

---
DOI: 10.1016/j.agwat.2026.110957 | 📄 [AWM_2026_public_j.agwat.2026.110957.pdf](papers/AWM_2026_public_j.agwat.2026.110957.pdf)
