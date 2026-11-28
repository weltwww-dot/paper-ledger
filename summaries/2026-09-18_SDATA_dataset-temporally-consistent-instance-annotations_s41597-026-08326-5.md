# A Dataset of Temporally Consistent Instance Annotations for 4D Plant Phenotyping 总结

## 基本信息
- **标题**: A Dataset of Temporally Consistent Instance Annotations for 4D Plant Phenotyping
- **作者**: Jonas Bömer、Elias Marks、Facundo Ramón Ispizua Yamati 等
- **期刊 / 会议**: Scientific Data 2026
- **卷期 / 文章号**: 13，文章号1325
- **发表**: 2026-09-18
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1038/s41597-026-08326-5 | 📄 [SDATA_2026_dataset-temporally-consistent-instance-annotations_s41597-026-08326-5.pdf](papers/SDATA_2026_dataset-temporally-consistent-instance-annotations_s41597-026-08326-5.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://doi.org/10.60507/FK2/IS8YBZ

## 一句话概括
Sugar4D 提供48株、12个基因型甜菜在16个时点的768份点云及跨时点一致的叶片实例标注，并附经参考测量验证的形态参数，支持四维表型分割、配准和器官跟踪。

## 问题与动机
四维表型研究需要在多个生长阶段持续辨认同一片叶，但精细点级标注成本高，已有数据常缺完整实例标签或时间一致性，植株和基因型覆盖也有限。研究希望以系统采集、完整跨时标注和形态参数验证，为器官动态分析提供更可靠的公共数据基础。

## 方法
2021年9–12月在德国哥廷根甜菜研究所受控温室种植12个甜菜基因型，每个4株，使用地面 LiDAR 每周两次采集，持续8周。为点云提供逐点器官实例标注并维护同一叶片跨时间的身份，通过时序检查修正标签互换；自动提取58项植株和5项叶片形态参数，并用3D打印参考植株及破坏性叶片人工测量验证。

## 实验与结果
数据集包括768份点云、6778次叶片标注，对应675个独立叶片实例。植株参数通过参考模型15次重复扫描检验，部分简单几何参数 MAPE 低于2%、CV 低于1%，而部分叶片形状衍生参数 MAPE 超过75%。以450片叶的人工数据验证，叶长 MAE=1.92 cm、RMSE=2.30 cm、CCC=0.92；叶柄长 MAE=2.38 cm、CCC=0.56，叶宽 MAE=1.09 cm、CCC=0.47，显示不同性状的可靠性差异。

## 贡献与局限
贡献是发布具有完整跨时实例身份的甜菜点云，并同时提供形态参数、验证依据和加载可视化代码，使分割、跟踪与生长建模共享可复核资源。作者未量化点级标注精度或独立标注者一致性；叶面积因缺乏可靠人工参考而未验证，复杂形态参数也可能存在较大误差。数据来自受控温室的单一作物，使用者应依据参数验证结果判断具体分析的适用范围。

---
DOI: 10.1038/s41597-026-08326-5 | 📄 [SDATA_2026_dataset-temporally-consistent-instance-annotations_s41597-026-08326-5.pdf](papers/SDATA_2026_dataset-temporally-consistent-instance-annotations_s41597-026-08326-5.pdf)
