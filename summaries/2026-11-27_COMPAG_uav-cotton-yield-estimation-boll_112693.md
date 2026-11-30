# UAV-based cotton yield estimation using boll detection priors and attention-based interpretability 总结

## 基本信息
- **标题**: UAV-based cotton yield estimation using boll detection priors and attention-based interpretability
- **作者**: Zhi Wang、Kai Ma、Mian Chen 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112693
- **发表**: 2026-11-27
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112693 | 📄 [LOCAL_10.1016_j.compag.2026.112693.pdf](papers/LOCAL_10.1016_j.compag.2026.112693.pdf)
## 一句话概括
YOLO-Cotton 检测棉铃并生成空间先验，BollPrior-MILNet 将其融入局部图像与小区特征，在91个空间留出小区上达到平均 R²=0.757。

## 问题与动机
传统无人机棉花估产主要使用冠层颜色、纹理等间接表型，或把棉铃检测压缩为小区总数，容易遗漏与产量形成直接相关的局部棉铃分布。研究要检验显式器官先验能否参与图像特征学习和注意力分配，并提高吐絮期估产与结果解释能力。

## 方法
YOLO-Cotton 从 RGB 影像检测开放棉铃，转换为掩膜、密度图和小区指标。BollPrior-MILNet 联合 RGB—掩膜局部图块及表格特征，把密度先验分别注入图块采样、Transformer token 表示和门控注意力聚合，再输出籽棉单位面积产量；通过空间分块比较、消融、参数敏感性和注意力分析评估各部分贡献。

## 实验与结果
2024年在河南安阳中国农科院棉花所原址种植基地获取多时相无人机影像，从覆盖范围内保留452个有效小区，361个用于模型开发、91个用于独立空间测试。五次独立运行的完整模型平均 R²=0.757，RMSE=288.63 kg/ha，MAE=214.87 kg/ha，在所比较模型中平均表现最佳。控制比较显示密度先验提高了高密度图块的相对注意力，预测也捕捉了观测产量的主要空间集聚格局。

## 贡献与局限
研究将棉铃器官信息从总量统计推进到局部图像学习与多尺度聚合，并提供先验影响注意力的证据。数据仅来自同地点同一年，空间留出未按种质材料完全隔离，不能证明跨年、跨地点或未知材料泛化；产量按统一名义面积且单次称重获得，标签不确定性未量化。检测和阈值掩膜误差会向下游传播，两次吐絮期棉铃观测也不足以支持更早预测。

---
DOI: 10.1016/j.compag.2026.112693 | 📄 [LOCAL_10.1016_j.compag.2026.112693.pdf](papers/LOCAL_10.1016_j.compag.2026.112693.pdf)
