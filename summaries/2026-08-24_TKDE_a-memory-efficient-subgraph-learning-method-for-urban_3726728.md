# A Memory-Efficient SubGraph Learning Method for Urban Spatio-Temporal Forecasting 总结

## 基本信息
- **标题**: A Memory-Efficient SubGraph Learning Method for Urban Spatio-Temporal Forecasting
- **作者**: Wenchao Weng、Hanyu Jiang、Mei Wu 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-24
- **日期来源**: IEEE 正式 PDF 首页 Date of publication
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3726728 | 📄 [LOCAL_10.1109_tkde.2026.3726728.pdf](papers/LOCAL_10.1109_tkde.2026.3726728.pdf)
## 一句话概括
SGL 将城市时空图分解为可学习子图,并支持多 GPU 计算,以降低预测显存需求。

## 问题与动机
模型复杂化和城市网络扩张使完整时空图难以装入单卡,限制现有预测模型部署。

## 方法
SGPM 以可学习记忆向量选择相似节点形成子图;SGFAM 平均聚合重复节点表示;SGDC 把子图分组分配给多卡。

## 实验与结果
4个不同规模交通网络数据集上保持预测性能,平均 GPU 显存开销最多降低56.4%。

## 贡献与局限
子图划分和多卡执行带来额外组织开销;已验证范围主要是交通预测,其他城市任务仍待检验。

---
DOI: 10.1109/tkde.2026.3726728 | 📄 [LOCAL_10.1109_tkde.2026.3726728.pdf](papers/LOCAL_10.1109_tkde.2026.3726728.pdf)
