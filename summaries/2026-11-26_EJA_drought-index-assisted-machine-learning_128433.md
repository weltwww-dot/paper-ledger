# A drought-index-assisted machine learning framework for regional vineyard yield forecasting under mediterranean water stress 总结

## 基本信息
- **标题**: A drought-index-assisted machine learning framework for regional vineyard yield forecasting under mediterranean water stress
- **作者**: Zihao Wang、Qi Gao、Michele Crosetto
- **期刊 / 会议**: European Journal of Agronomy 2026
- **卷期 / 文章号**: 183，文章号128433
- **发表**: 2026-11-26
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.eja.2026.128433 | 📄 [EJA_2026_drought-index-assisted-machine-learning_128433.pdf](papers/EJA_2026_drought-index-assisted-machine-learning_128433.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
CVYF 将物理土壤水分亏缺与分生育期学习的植被敏感权重结合，辅助机器学习预测加泰罗尼亚葡萄产量，在区域留年验证中达到 R²=0.839、RRMSE=12.5%，但难以捕捉冠层仍绿时的生殖器官病害损失。

## 问题与动机
地中海葡萄园干旱加剧，而水分与产量关系会随生育期和灌溉管理变化。纯经验或遥感模型难以解释这种动态，许多研究也未把水分信息本身的价值与学习算法差异分开。本文希望构建可解释的干旱辅助预测框架，并通过同一验证协议下的消融区分各输入与算法的作用。

## 方法
融合 Sentinel-1/2、降尺度30 m表层土壤水分、定量遥感产品、地块灌溉申报和 comarca 级历史产量，形成时空连续数据立方体。混合干旱胁迫指数以逐年变化的最优水分状态衡量物理亏缺，并在四个季节窗口分别学习预期植被活动敏感权重；结合灌溉属性输入 LightGBM，并与 XGBoost、LSTM、随机森林及不同干旱指数替代方案比较。

## 实验与结果
研究覆盖西班牙加泰罗尼亚9个葡萄种植 comarca，使用2017–2023年数据做留一年交叉验证。在年内第240天，完整 CVYF 平均 R²=0.839、RRMSE=12.5%，优于仅遥感基线的0.626、18.8%和历史产量趋势基线的0.554、23.6%。Gramona 单一酒庄的独立田块尺度验证为 R²=0.62、RRMSE=20.9%；留区域验证 R²=0.734。山地地区 R²=0.433，平原为0.882，反映明显空间差异。

## 贡献与局限
贡献是以物理亏缺和物候敏感权重连接水分状态与产量，并用输入、指数和算法消融明确性能来源。作者指出区域产量记录限制了地块级应用，外部田块验证仅来自一处酒庄，跨地区和品种的迁移仍需检验。2020年霜霉病主要损害生殖器官而冠层仍旺盛，框架未能预测其减产，说明当前更接近水分受限产量潜力，实际收获损失还需专门植保观测。

---
DOI: 10.1016/j.eja.2026.128433 | 📄 [EJA_2026_drought-index-assisted-machine-learning_128433.pdf](papers/EJA_2026_drought-index-assisted-machine-learning_128433.pdf)
