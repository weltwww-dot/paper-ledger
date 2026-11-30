# GIPACount: Global interaction and prototype-guided aggregation network for exemplar-conditioned few-shot object counting 总结

## 基本信息
- **标题**: GIPACount: Global interaction and prototype-guided aggregation network for exemplar-conditioned few-shot object counting
- **作者**: Jinghui He, Bo Liu, Fan Cao 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-06
- **日期来源**: Available online 6 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109719 | 📄 [LOCAL_10.1016_j.neunet.2026.109719.pdf](papers/LOCAL_10.1016_j.neunet.2026.109719.pdf)
## 一句话概括
GIPACount 先用全局上下文生成样例条件原型,再以原型引导局部聚合,统计少量示例指定的新类别目标。

## 问题与动机
单向样例匹配可能忽略场景上下文,强特征融合又会稀释样例线索。计数数据类别偏差还可能诱使模型依赖场景捷径,而不是遵从用户给出的目标实例。

## 方法
全局交互模块把样例和图像上下文整理成原型 token,原型生成动态滤波器,在查询特征上聚合空间与通道证据并解码密度图。类别对比监督通过混合训练样本约束预测遵从样例,减少偏差捷径。

## 实验与结果
在 FSC-147 与 CARPK、PUCPR+、ShanghaiTech 跨数据迁移上评估,不对新类别额外重训。FSC-147 三样例设置下 CNN版本 GIPACount-R 测试 MAE为9.64、RMSE为48.31,LOCA对应10.79、56.97,支持其新类别计数能力。

## 贡献与局限
贡献是全局到局部的原型引导及类别偏差正则。视觉相似的非目标仍会误计,例如广告牌中的人物可能被算作真实行人;少数正样例不足以消除语义歧义,负样例和文本提示尚未纳入当前方案。

---
DOI: 10.1016/j.neunet.2026.109719 | 📄 [LOCAL_10.1016_j.neunet.2026.109719.pdf](papers/LOCAL_10.1016_j.neunet.2026.109719.pdf)
