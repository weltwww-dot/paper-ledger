# Non-destructive nitrogen estimation in pastures from UAV multispectral imagery using a heterogeneity-driven machine-learning framework 总结

## 基本信息
- **标题**: Non-destructive nitrogen estimation in pastures from UAV multispectral imagery using a heterogeneity-driven machine-learning framework
- **作者**: Antonio de Oliveira Costa Neto、Yiannis Ampatzidis、Andrea Lazzari 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号145
- **发表**: 2026-09-22
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10453-3 | 📄 [LOCAL_10.1007_s11119-026-10453-3.pdf](papers/LOCAL_10.1007_s11119-026-10453-3.pdf)
## 一句话概括
将小区内光谱变异系数与平均光谱共同输入随机森林，可无损估计巴喜草氮浓度，在按小区分块验证下达到 R²=0.646、RMSE=0.209% N。

## 问题与动机
牧草组织氮的剪样化验费时且空间覆盖有限，单一平均植被指数又容易遗漏牧场内部的异质性。重复观测若按观测记录随机划分，还可能把同一小区的信息同时用于训练和测试，夸大方法可推广性，因此需要同时改进特征表示和验证设计。

## 方法
利用 DJI Mavic 3M 多光谱正射影像，按固定小区提取波段、植被指数均值及变异系数，以联合描述平均长势和小区内光谱异质性。对组织氮浓度按牧场进行 IQR 异常筛查，采用随机特征子空间与系统超参数调优的随机森林回归；使用按小区阻断的五折交叉验证避免重复测量泄漏，并单独评价跨牧场迁移及特征重要性。

## 实验与结果
在美国佛罗里达中部 Deseret、Kempfer、Silver Spurs 三个商业牧场监测 Paspalum notatum，每场13个固定小区；2024年8月至2025年2月开展7轮监测，形成273个小区—日期配对观测，筛查后保留271个。全局模型 R²=0.646，RMSE=0.209% N，MAPE=11.14%，平均偏差接近零。GNDVI_cv、NDVI_cv 和 RED_mean 为重要预测变量，表明光谱异质性在该数据中提供了均值以外的信息。

## 贡献与局限
贡献是把小区光谱变异作为氮诊断信息，并以小区阻断验证约束重复观测泄漏。跨牧场使用仍面临明显域偏移，现有结果主要支持已覆盖牧场内的局部校准；调参与性能估计共用固定折、缺少外层重采样，仍可能存在选择乐观性。单季七轮均为施肥前监测，没有独立年份或日期测试，变异系数也并非氮特异性指标，不能直接据此开具施肥处方。

---
DOI: 10.1007/s11119-026-10453-3 | 📄 [LOCAL_10.1007_s11119-026-10453-3.pdf](papers/LOCAL_10.1007_s11119-026-10453-3.pdf)
