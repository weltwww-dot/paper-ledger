# Spectral-temporal dual view graph convolutional networks: A deep learning framework for dynamic bipartite graphs 总结

## 基本信息
- **标题**: Spectral-temporal dual view graph convolutional networks: A deep learning framework for dynamic bipartite graphs
- **作者**: Zhezhe Xing, Yuxin Ye, Ziheng Li 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-25
- **日期来源**: Available online 25 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109672 | 📄 [LOCAL_10.1016_j.neunet.2026.109672.pdf](papers/LOCAL_10.1016_j.neunet.2026.109672.pdf)
## 一句话概括
提出谱域与时域双视图模型 ST-DYB,同时表示动态二部图的长期结构规律和短期偏好变化。

## 问题与动机
用户—物品等动态二部图既有异质节点,又有稀疏和突变交互。单独依赖时间注意力容易漏掉稳定的长期结构,频域建模又难以保留个体偏好的快速变化。

## 方法
宏观分支利用图卷积和频域变换抽取长期结构模式;微观分支在同类二跳邻居形成的 monophily 子图上,用图注意力与时间注意力学习短期偏好。可学习融合权重随节点类型和交互稀疏度调整两种表示的贡献。

## 实验与结果
在 Amazon-Beauty、Yelp、ML-10M 的链接预测及 ML-10M、OAG-ML 的节点分类上比较多类图模型。链接预测 Micro ROC-AUC 分别为 95.38±0.5、92.71±0.7、95.72±0.8;移除微观分支后分别降至 89.93、90.52、91.01,支持两种时间尺度互补的解释。

## 贡献与局限
贡献在于把长期结构与短期同类偏好明确分开,再按节点自适应融合。双分支增加计算成本,文中训练开销虽低于 DySAT,却高于更简单的方法;超大规模和更长历史序列的实际部署仍需检验。

---
DOI: 10.1016/j.neunet.2026.109672 | 📄 [LOCAL_10.1016_j.neunet.2026.109672.pdf](papers/LOCAL_10.1016_j.neunet.2026.109672.pdf)
