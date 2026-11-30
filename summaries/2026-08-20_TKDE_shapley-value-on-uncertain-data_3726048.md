# Shapley Value on Uncertain Data 总结

## 基本信息
- **标题**: Shapley Value on Uncertain Data
- **作者**: Zhuofan Jia、Jian Pei
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-20
- **日期来源**: Date of publication 20 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3726048 | 📄 [LOCAL_10.1109_tkde.2026.3726048.pdf](papers/LOCAL_10.1109_tkde.2026.3726048.pdf)
## 一句话概括
将数据贡献者的 Shapley 值推广为随机变量,同时估计平均价值与抽样不确定性。

## 问题与动机
实际参与者通常贡献来自分布的随机样本,固定数据集假设掩盖了贡献估值随采样变化的风险。

## 方法
推导期望和方差及可行的闭式表达、无偏外层估计;提出独立采样、样本池重用和按参与者方差自适应分层的 Monte Carlo 方法。

## 实验与结果
合成与真实数据上能估计两个矩;源数据访问受限时,池化方法提高稳定性并保留期望精度。

## 贡献与局限
结论是精度与源访问成本的权衡,池化并非处处优于新鲜采样;随机客户端参与还会引入额外不确定性。

---
DOI: 10.1109/tkde.2026.3726048 | 📄 [LOCAL_10.1109_tkde.2026.3726048.pdf](papers/LOCAL_10.1109_tkde.2026.3726048.pdf)
