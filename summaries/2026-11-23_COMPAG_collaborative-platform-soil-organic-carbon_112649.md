# A collaborative platform for soil organic carbon inference based on spatiotemporal remote sensing data 总结

## 基本信息
- **标题**: A collaborative platform for soil organic carbon inference based on spatiotemporal remote sensing data
- **作者**: José Manuel Aroca Fernández、José Francisco Díez-Pastor、Pedro Latorre-Carmona 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112649
- **发表**: 2026-11-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112649 | 📄 [LOCAL_10.1016_j.compag.2026.112649.pdf](papers/LOCAL_10.1016_j.compag.2026.112649.pdf)
- **代码**: https://github.com/JoseManuelAroca/Walgreen_C-E-A

## 一句话概括
WALGREEN 将土壤实测、卫星反射率和 AlphaEarth 嵌入接入统一 SaaS 流程，支持欧洲土壤有机碳模型的协作构建、比较与空间推断。

## 问题与动机
土壤有机碳关系到土壤健康和碳管理，但大范围实地采样昂贵，卫星数据与不同来源土壤观测的整理建模门槛也较高。研究希望建立可共享公共数据又能管理私有数据的平台，使使用者可以比较多种输入与算法，而非依赖某个固定模型。

## 方法
平台连接 Copernicus、Sentinel Hub 和 Google Earth Engine，提取 Sentinel-2、Landsat-8 数据并集成64维 AlphaEarth Foundations 嵌入，匹配 LUCAS2018 或用户 CSV 中的土壤观测。通过标准化、类别编码、特征筛选、随机搜索和嵌套交叉验证构建随机森林、Extra Trees、AdaBoost、梯度提升、Bagging 及投票回归等管线，输出折外预测、残差诊断与 SHAP 解释。

## 实验与结果
欧洲尺度实验比较 Sentinel、AlphaEarth 和二者融合，并考察两套输入 CSV 的影响。表3中第一套数据包含1449条耕地、949条草地和1205条林地观测，第二套相应为51、67和132条。表4中 AlphaEarth 在两套输入上的 R² 分别为0.33和0.30，Sentinel 为0.26和0.14；燕麦类别中 AlphaEarth 配合 AdaBoost 的 R² 达0.92、Pearson r 为0.96。这些表现分别对应具体数据与配置，不能当作平台统一精度。

## 贡献与局限
贡献是整合遥感访问、基础模型嵌入、异构土壤观测及可解释机器学习，形成可配置、可复现的协作服务。精度取决于参考观测的数量、质量和空间代表性，交叉验证不能完全排除空间依赖，也没有证明跨区域外推能力；更多维度不保证更好预测，SHAP 关联不代表因果。计算存储、外部服务配额和凭证，以及上传数据的所有权与访问治理仍限制规模化部署。

---
DOI: 10.1016/j.compag.2026.112649 | 📄 [LOCAL_10.1016_j.compag.2026.112649.pdf](papers/LOCAL_10.1016_j.compag.2026.112649.pdf)
