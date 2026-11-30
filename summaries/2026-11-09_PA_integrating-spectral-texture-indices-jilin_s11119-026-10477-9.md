# Integrating spectral and texture indices from Jilin-1 imagery with soil and fertilization data to predict plot-level sugarcane yield, millable stalk population and Brix 总结

## 基本信息
- **标题**: Integrating spectral and texture indices from Jilin-1 imagery with soil and fertilization data to predict plot-level sugarcane yield, millable stalk population and Brix
- **作者**: Yun Zhang、Guangtao Xu、Dan Li 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号176
- **发表**: 2026-11-09
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10477-9 | 📄 [LOCAL_10.1007_s11119-026-10477-9.pdf](papers/LOCAL_10.1007_s11119-026-10477-9.pdf)
## 一句话概括
研究融合吉林一号光谱与纹理、土壤及施肥信息预测甘蔗产量、有效茎数和Brix，最佳产量交叉验证R²为0.66；纹理带来补充信息，但糖度预测解释力仍有限。

## 问题与动机
甘蔗产量和有效茎数的人工调查成本较高，成熟期Brix测量也需要取汁。单纯植被指数容易在高覆盖冠层饱和，米级影像中的行结构、空隙和阴影又包含额外信息。研究希望检验吉林一号高分辨率纹理与土壤、施肥背景能否改善小区尺度多性状预测，并确定适合的生育阶段和纹理窗口。

## 方法
从苗期、分蘖期、伸长期和成熟期影像计算GNDVI、CVI、GDVI等植被指数，以及NDTI、EVTI和新构建的双差比值纹理指数DDRTI，优化纹理窗口大小。融合土壤化学性质和施肥信息，比较岭回归、GPR、SVR及CatBoost，以交叉验证R²、RMSE和RPD评价，并用SHAP解释特征贡献。

## 实验与结果
广东遂溪湛江研究基地以粤糖03373开展2024年新植蔗、2025年第一年宿根蔗试验，32个100 m²小区，4档氮量×2档钙镁肥、各4次重复。分蘖期光谱与纹理联合预测产量R²为0.65、RMSE为15.06 t/ha，再加土壤和施肥信息后为0.66及14.74 t/ha。成熟期有效茎数最佳R²为0.63、RMSE为6602茎/ha；Brix最佳R²为0.44、RMSE为0.53 °Bx。SVR在该数据中整体最优，SHAP显示植被指数贡献主导，DDRTI对产量和Brix的贡献高于另两种纹理指数。

## 贡献与局限
贡献是验证高分辨率卫星纹理和管理背景对甘蔗多性状估计的补充价值，并提出DDRTI。局限包括样本和地点有限、只采用静态土壤背景、缺乏区域连续高质量土壤数据；茎内糖分垂直梯度削弱单部位Brix参考值的代表性。传感器辐射偏差可能被比值纹理放大，小区均值也未解析内部背景差异。Brix精度较低，跨环境推广和纹理的物理机制均需进一步研究。

---
DOI: 10.1007/s11119-026-10477-9 | 📄 [LOCAL_10.1007_s11119-026-10477-9.pdf](papers/LOCAL_10.1007_s11119-026-10477-9.pdf)
