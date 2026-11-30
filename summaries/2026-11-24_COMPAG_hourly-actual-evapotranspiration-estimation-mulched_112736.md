# Hourly actual evapotranspiration estimation in mulched Drip-Irrigated cotton using MIC-Based feature selection and WOA-Optimized XGBoost 总结

## 基本信息
- **标题**: Hourly actual evapotranspiration estimation in mulched Drip-Irrigated cotton using MIC-Based feature selection and WOA-Optimized XGBoost
- **作者**: Feng Gao、Yuan Cao、Miao Li 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112736
- **发表**: 2026-11-24
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112736 | 📄 [LOCAL_10.1016_j.compag.2026.112736.pdf](papers/LOCAL_10.1016_j.compag.2026.112736.pdf)
## 一句话概括
研究以MIC筛选气象和土壤输入、用鲸鱼优化算法调参XGBoost，估计新疆膜下滴灌棉花小时实际蒸散；同季619个留出观测上R²为0.922、RMSE为0.064 mm/h。

## 问题与动机
日尺度蒸散掩盖了棉田用水的日内峰值，而膜覆盖和局部滴灌改变水热过程，常规参考蒸散与作物系数法需要相应校准。作者希望在有限环境输入下准确估计小时实际蒸散，同时识别变量增加的收益及高蒸散、灌水期间的误差边界。

## 方法
以大型称重蒸渗仪小时ET为参考，同步汇总气象与多深度土壤温湿数据；用Spearman和最大信息系数MIC分析候选关联，开发集内以带24 h间隔的五折扩展窗口验证选择输入和参数。最终选取太阳辐射、最低和最高气温、相对湿度、风速及土温6变量，用WOA优化XGBoost，并与XGBoost、SVR、WOA-SVR及开发集校准有效Kc的FAO-56基线比较，利用SHAP和残差分组解释模型。

## 实验与结果
试验在新疆石河子大学节水灌溉试验站2019年膜下滴灌棉田进行，6月4日至10月10日数据固定分为2476个开发观测和619个留出观测。WOA-XGBoost留出R²为0.922、MAE为0.038 mm/h、RMSE为0.064 mm/h、MAPE为0.221；原始XGBoost R²为0.914，优化后RMSE下降5.88%。将土温加入形成6变量方案，相对前一方案开发集交叉验证RMSE下降20.69%；辐射、土温和最低气温合计约占平均绝对SHAP重要性的90%。

## 贡献与局限
贡献是构建兼顾输入精简、优化和解释的小时ET估计流程，并明确调参收益及误差分布。外层留出来自同一季节，不能视为未来季节预报验证；高ET存在低估，白天和灌水日误差更大。原文指出仅单点单季、未纳入叶面积和物候状态，其他土壤、年份、品种和灌溉制度下的迁移需验证；提前灌溉决策还需要独立的预测与决策框架。

---
DOI: 10.1016/j.compag.2026.112736 | 📄 [LOCAL_10.1016_j.compag.2026.112736.pdf](papers/LOCAL_10.1016_j.compag.2026.112736.pdf)
