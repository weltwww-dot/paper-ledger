# A practical model and online tool to predict cover crop nitrogen content and carbon-to-nitrogen ratio via remote sensing 总结

## 基本信息
- **标题**: A practical model and online tool to predict cover crop nitrogen content and carbon-to-nitrogen ratio via remote sensing
- **作者**: N. Kaur、C. White、A. Lefever 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号146
- **发表**: 2026-09-25
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10434-6 | 📄 [PA_2026_practical-model-online-tool-predict_s11119-026-10434-6.pdf](papers/PA_2026_practical-model-online-tool-predict_s11119-026-10434-6.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
研究结合无人机或卫星植被指数、积温和物种组预测覆盖作物氮含量与碳氮比，并集成在线工具；独立地点—年份验证中，无人机NDRE模型的氮含量R²为0.82。

## 问题与动机
覆盖作物残体的总氮和碳氮比决定后茬作物氮素释放或固定过程，是调整施肥与终止覆盖作物时间的重要输入。现有遥感模型常限于少数禾本科作物，或要求较复杂的输入，难以直接为实践者采用。研究因此追求覆盖多种物种、输入简洁且可在线使用的预测工具。

## 方法
使用无人机与PlanetScope影像分别提取NDVI和NDRE，结合从1月1日起、以5℃为基温的生长度日及覆盖作物物种组，构建4类输入方案。比较随机森林与广义加性模型，进行十折交叉验证和独立地点—年份验证，再将校准后的随机森林集成到在线应用，支持田块平均值和空间分布预测。地面生物量经烘干、研磨及元素分析获得氮含量和碳氮比参考值。

## 实验与结果
2020—2025年在美国宾夕法尼亚州切萨皮克湾流域10个县采集260余份地上生物量样本，覆盖小黑麦、黑麦、小麦、十字花科、豆科及混播组合。无人机RedEdge-P影像空间分辨率为0.02 m，PlanetScope为3 m。十折验证中随机森林氮含量R²大于0.74、碳氮比R²大于0.86，整体高于广义加性模型。独立验证中，无人机NDRE氮含量R²为0.82；两种无人机方案的碳氮比R²均为0.52，优于卫星方案。

## 贡献与局限
贡献是以积温、物种和常见植被指数构建易用模型，将覆盖作物氮素监测转化为可供施肥工具调用的信息。独立验证中碳氮比表现明显弱于交叉验证，说明推广时需重视环境差异。原文指出样本主要代表当地流域的环境和管理，样方与卫星像元尺度不匹配、混合像元以及传感器波段和采集条件差异均会引入不确定性；应用到其他地区前需进一步校准验证。

---
DOI: 10.1007/s11119-026-10434-6 | 📄 [PA_2026_practical-model-online-tool-predict_s11119-026-10434-6.pdf](papers/PA_2026_practical-model-online-tool-predict_s11119-026-10434-6.pdf)
