# Wheat yield prediction using machine learning, proximal sensing, nitrogen and climate data for Oklahoma 总结

## 基本信息
- **标题**: Wheat yield prediction using machine learning, proximal sensing, nitrogen and climate data for Oklahoma
- **作者**: Meryem Maatougui、Steve Phillips、Samson Olaniyi Abiola 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号148
- **发表**: 2026-09-25
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC 4.0，仅留本地不公开入库）
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10462-2
- **PDF**: [PA_2026_public_s11119-026-10462-2.pdf](papers/PA_2026_public_s11119-026-10462-2.pdf)

## 一句话概括
本文融合近地 NDVI、施氮、土壤和决策前气象信息预测俄克拉荷马雨养冬小麦产量，CatBoost 在独立测试中达到 R²=0.81，明显优于仅依赖季内产量指数 INSEY 的预测。

## 问题与动机
追氮必须在产量潜力完全显现前决定，过量和不足都会造成损失。当地常用 INSEY 以冠层反射和生长时间归一化估产，却未直接利用土壤、前期气候或底施氮信息；本文检验在严格限定追肥决策前可获得输入的情况下，多源机器学习是否能提供更可靠的季内产量预测。

## 方法
将 GreenSeeker 测得的 Feekes 3—4、5—6 阶段 NDVI，与出苗前氮肥用量、土壤质地及 Oklahoma Mesonet 的 10 月至翌年 3 月气象变量整合，比较 RF、SVR、XGBoost 和 CatBoost。以 INSEY、普通最小二乘、线性混合模型及广义加性模型作为参照，通过变量筛选形成 11 特征模型，识别温度、蒸散、水分平衡和早期冠层信号的预测作用。

## 实验与结果
使用俄克拉荷马州立大学 2014—2024 年、七县八个试验地点的 57 个地点—年份雨养冬小麦氮响应数据；各地点—年份采用四重复随机完全区组，出苗前氮量为 0—168 kg N/ha。CatBoost 独立测试 R²=0.81、RMSE=0.62 t/ha、MAE=0.42 t/ha；INSEY 的 R²约 0.12，加入地点截距后为 0.37。2—3 月温度、蒸散、水分平衡、底氮与早期 NDVI 是最终模型的重要预测因子。

## 贡献与局限
研究以真实追肥时间约束评价多源模型，给出可对接既有氮肥推荐流程的精简特征组合，且气象数据无需额外仪器采集。作者指出按自然月汇总气象未对齐不同播种日期，应改用播后时间或发育阶段；研究仅覆盖俄克拉荷马雨养环境，推广到南部大平原其他环境前仍需外部验证。估产改进本身也不等同于已实证获得节氮或增产收益。

---
DOI: 10.1007/s11119-026-10462-2 | 📄 [PA_2026_public_s11119-026-10462-2.pdf](papers/PA_2026_public_s11119-026-10462-2.pdf)
