# STC-SAP: A semantic-aware differentially private protection method for spatio-temporal correlations 总结

## 基本信息
- **标题**: STC-SAP: A semantic-aware differentially private protection method for spatio-temporal correlations
- **作者**: Hui Wang、Ruike Guan、Kun Liu 等
- **期刊 / 会议**: Computers & Security 2026
- **卷期 / 文章号**: 173，文章号105254
- **发表**: 2026-11-20
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105254

## 一句话概括
论文面向位置服务中的轨迹发布，将时空关联与地点语义共同纳入差分隐私保护，在削弱轨迹关联的同时尽量保留合理的活动语境。

## 问题与动机
单独扰动坐标仍可能暴露移动规律，过强扰动又会破坏轨迹用途。如何区分不同位置的隐私风险，兼顾位置准确性、语义合理性与关联隐私？

## 方法
以两层自适应网格描述空间密度，通过网格间转移建立时空关联模型。结合兴趣点语义敏感度识别敏感位置并差异化分配隐私预算。敏感位置采用带语义约束的指数机制，其他位置采用平面拉普拉斯扰动。

## 实验与结果
在GeoLife与T-drive上，与TDSF、PSAS和LCDP按相同总隐私预算比较，统一使用OpenStreetMap语义标签，各实验独立运行10次取均值。正文报告语义合理性和关联保护强度最佳，位置均方根误差与TDSF相近、优于另两项。耗时略高于TDSF，低于LCDP和PSAS。关联保护强度衡量转移矩阵变化，并非实际攻击成功率。

## 贡献与局限
贡献是将语义保留与关联扰动联合设计，展示隐私、可用性和开销的折中。验证限于所测数据与指标，动态分布和更复杂关联仍属后续工作。

---
DOI: 10.1016/j.cose.2026.105254
