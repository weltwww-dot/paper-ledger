# Estimation of leaf nitrogen content of typical fruit trees in arid regions based on fusion of UAV multispectral information and texture features 总结

## 基本信息
- **标题**: Estimation of leaf nitrogen content of typical fruit trees in arid regions based on fusion of UAV multispectral information and texture features
- **作者**: Ran Pang、Mamat Sawut、Eniwar Sidik 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号157
- **发表**: 2026-10-05
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10465-z | 📄 [LOCAL_10.1007_s11119-026-10465-z.pdf](papers/LOCAL_10.1007_s11119-026-10465-z.pdf)
## 一句话概括
基于 SHAP 筛选的无人机光谱—纹理融合改善了干旱区核桃、枣和杏叶氮估计，混合树种模型验证 R² 为0.64±0.06。

## 问题与动机
干旱果园需要快速监测叶片氮浓度来支持精准施肥，但单一光谱受树种、冠层结构与土壤背景影响，容易出现相似光谱对应不同对象的反演歧义。研究希望用纹理补充结构信息，同时解释不同树种的有效预测特征及其融合收益。

## 方法
用 DJI Phantom 4 Multispectral 获取果园影像，构建8个光谱指数和40个纹理特征，采用 SHAP 量化并筛选重要特征。比较 KNN、岭回归和 SVM，构建分树种与混合树种模型，通过200次分层重复划分评估稳定性；以冠层掩膜排除非树冠区域后进行叶氮制图，地面叶样采用微量凯氏定氮法获取参考值。

## 实验与结果
研究位于新疆渭干河—库车河三角洲绿洲，影像采于2023年9月5日，共采集150株样本树，核桃、枣、杏各50株。核桃融合模型相对单光谱模型的验证 R² 从0.54提高至0.66，RMSE 从2.05降至1.78 g/kg，RPD 从1.56升至1.80。枣的验证 R²=0.72±0.08、RMSE=2.08±0.31 g/kg；混合树种 R²=0.64±0.06、RMSE=2.15±0.18 g/kg、RPD=1.71±0.15。

## 贡献与局限
研究展示了可解释特征筛选与光谱—纹理融合在干旱混合果园氮诊断中的价值，并揭示核桃偏重近红外纹理、枣偏重土壤调整指数的差异。样本主要来自极干旱地区的单一生长季，各树种数量有限、空间覆盖不同，尚缺跨地区、跨年和空间独立验证；KNN 的优势仅适用于当前样本和特征条件，混合模型也主要支持近似估计。

---
DOI: 10.1007/s11119-026-10465-z | 📄 [LOCAL_10.1007_s11119-026-10465-z.pdf](papers/LOCAL_10.1007_s11119-026-10465-z.pdf)
