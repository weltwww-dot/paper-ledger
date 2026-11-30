# A Conditional GAN for Tabular Data Generation With Probabilistic Sampling of Latent Subspaces 总结

## 基本信息
- **标题**: A Conditional GAN for Tabular Data Generation With Probabilistic Sampling of Latent Subspaces
- **作者**: Leonidas Akritidis、Panayiotis Bozanis
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-09-02
- **日期来源**: Date of publication 2 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3729905 | 📄 [LOCAL_10.1109_tkde.2026.3729905.pdf](papers/LOCAL_10.1109_tkde.2026.3729905.pdf)
## 一句话概括
ctdGAN 将类别与潜在子空间共同作为生成条件,缓解表格分类中的类别不平衡。

## 问题与动机
现有表格 GAN 容易在任意区域生成少数类样本,也常把类别标签当普通离散变量,削弱按类别采样的效果。

## 方法
先聚类划分数据子空间,再依照目标类别的簇分布进行概率采样;损失同时惩罚簇和类别预测错误,并使用逐簇缩放保留多峰结构。

## 实验与结果
在14个不平衡基准数据集上,生成样本保真度与下游分类性能得到改善,整体分类表现优于所比较方法。

## 贡献与局限
初始聚类增加计算成本且不同聚类算法影响效果;逐簇 min–max 归一化对离群点敏感;部分比较方法在个别数据集上仍更优,合成效用也不等于形式化隐私保证。

---
DOI: 10.1109/tkde.2026.3729905 | 📄 [LOCAL_10.1109_tkde.2026.3729905.pdf](papers/LOCAL_10.1109_tkde.2026.3729905.pdf)
