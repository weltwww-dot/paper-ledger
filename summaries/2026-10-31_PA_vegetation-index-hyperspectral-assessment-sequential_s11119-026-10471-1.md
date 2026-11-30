# Vegetation index-based hyperspectral assessment of sequential herbicide combinations on maize physiology and weed response under controlled maize–weed system 总结

## 基本信息
- **标题**: Vegetation index-based hyperspectral assessment of sequential herbicide combinations on maize physiology and weed response under controlled maize–weed system
- **作者**: Sk Asraful Ali、Ramanjit Kaur、Sudhir Kumar 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号171
- **发表**: 2026-10-31
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10471-1 | 📄 [LOCAL_10.1007_s11119-026-10471-1.pdf](papers/LOCAL_10.1007_s11119-026-10471-1.pdf)
- **代码**: https://github.com/sudhirnpf/1

## 一句话概括
研究利用400—1000 nm高光谱植被指数与PCA、分类模型，在受控玉米—杂草混合冠层中识别序贯除草剂处理的早期响应，随机森林ROC-AUC达0.981±0.020；该结果体现光谱响应可分性，尚不能独立证明农艺防效。

## 问题与动机
除草剂施用后早期生理变化往往先于肉眼症状，延迟判断会错过管理窗口。高光谱可能提前捕捉叶绿素、红边和结构变化，但混合冠层信号既可能来自杂草受抑，也可能来自玉米药害。研究探索能否用这些信号快速区分不同药剂程序，并评估其诊断潜力。

## 方法
设置pyroxasulfone或atrazine苗前处理，分别序贯halosulfuron methyl或tembotrione苗后处理，并设未施药有草对照。使用LemnaTec-Scanalyzer 3D及Headwall VNIR传感器，在苗后施药前及施药后2、4、6、9天成像，提取色素、结构、胁迫与水分指数；以PCA、相关和层次聚类分析响应，再用前3个主成分训练逻辑回归、随机森林和线性SVM，采用分层五折验证。

## 实验与结果
盆栽试验位于印度新德里ICAR-IARI植物表型中心，使用Pusa HQPM-5 Improved玉米和禾本科、阔叶杂草组成的系统，5个处理各6次重复。施药后4天，含tembotrione处理已表现明显指数下降，pyroxasulfone序贯tembotrione最突出；halosulfuron methyl组更接近对照。GDVI、GNDVI、NDRE、mNDVI705和mRESR较敏感，前2个主成分解释超过90%变异，前3个解释96.05%；随机森林ROC-AUC为0.981±0.020。

## 贡献与局限
贡献是将多时相高光谱指数与轻量分类结合，提供肉眼症状出现前的处理响应识别证据。原文明确未纳入杂草生物量降低、作物药害评分、SPAD或叶绿素实测及产量等独立农艺终点，指数下降不能区分杂草抑制与作物伤害。结果属于受控条件下的探索性概念验证，进入无人机和田间决策系统前需更大异质数据及生理、农艺验证。

---
DOI: 10.1007/s11119-026-10471-1 | 📄 [LOCAL_10.1007_s11119-026-10471-1.pdf](papers/LOCAL_10.1007_s11119-026-10471-1.pdf)
