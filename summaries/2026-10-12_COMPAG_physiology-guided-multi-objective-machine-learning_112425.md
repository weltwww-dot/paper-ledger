# Physiology-guided multi-objective machine learning for robust fructose prediction in Asian pear under interannual climate variability 总结

## 基本信息
- **标题**: Physiology-guided multi-objective machine learning for robust fructose prediction in Asian pear under interannual climate variability
- **作者**: Sun-Ho Kim、Su-Mi Seo、Won-Gi Choi 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112425
- **发表**: 2026-10-12
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112425
- **PDF**: [COMPAG_2026_public_j.compag.2026.112425.pdf](papers/COMPAG_2026_public_j.compag.2026.112425.pdf)

## 一句话概括
研究将生理启发的特征构造与多目标优化结合，预测亚洲梨果糖浓度并兼顾跨年份稳定性。

## 问题与动机
果糖积累受发育阶段、气候和前期糖状态共同影响。只优化平均误差，可能掩盖异常年份的预测失稳。

## 方法
使用单果园六年重复采样数据，以气象、物候及前十五天糖浓度为输入。将气候门控、Richards生长核与滞后糖特征组合后交给固定XGBoost，并用NSGA-III同时优化年度误差均值、最大值及标准差。

## 实验与结果
在留一年交叉验证的内部模型选择中，合并RMSE由55.53降至35.48毫克/克干重，降幅36.1%。年度RMSE的标准差降低70.4%，帕累托分析揭示准确率与稳健性的取舍。

## 贡献与局限
贡献是将生理特征约束与最差年份表现纳入同一预测框架。数据仅来自五株树，且相同交叉验证用于调参与报告，不能视为独立外部验证或生理因果证明。

---
DOI: 10.1016/j.compag.2026.112425 | 📄 [COMPAG_2026_public_j.compag.2026.112425.pdf](papers/COMPAG_2026_public_j.compag.2026.112425.pdf)
