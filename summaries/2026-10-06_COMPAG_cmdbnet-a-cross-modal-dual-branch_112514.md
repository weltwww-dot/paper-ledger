# CMDBNet: A cross-modal dual-branch network for dual-task monitoring of cotton aphid damage using UAV RGB and multispectral imaging 总结

## 基本信息
- **标题**: CMDBNet: A cross-modal dual-branch network for dual-task monitoring of cotton aphid damage using UAV RGB and multispectral imaging
- **作者**: Guowei Yu、Benxue Ma、Ying Xu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112514
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112514 | 📄 [LOCAL_10.1016_j.compag.2026.112514.pdf](papers/LOCAL_10.1016_j.compag.2026.112514.pdf)
## 一句话概括
研究融合无人机RGB与多光谱植被指数，在同一网络中同时分级棉蚜危害并估计卷叶株比例。

## 问题与动机
单模态信息难以同时表达棉花受害后的形态和光谱变化。既有方法常将危害分类与定量估计分开处理，未充分利用两类任务的互补信息。

## 方法
双分支分别编码RGB与植被指数，通过跨模态交互模块双向交换特征，再融合共享与专属表示。分类和回归使用各自损失共同训练，并以跨日期、田块、品种及年度数据检验迁移。

## 实验与结果
五个随机种子下，内部测试准确率为86.14±1.27%，卷叶株比例回归R²为0.90±0.01。留日期评估降至84.18±2.52%和0.85±0.02，2025年品种及施药管理变化时迁移表现进一步受限。

## 贡献与局限
贡献是面向同一虫害的定性与定量协同监测，以及中间层交互和末端融合设计。叶片受害特征在施药后可能持续存在，跨年泛化、不同光照与航高仍需验证。

---
DOI: 10.1016/j.compag.2026.112514 | 📄 [LOCAL_10.1016_j.compag.2026.112514.pdf](papers/LOCAL_10.1016_j.compag.2026.112514.pdf)
