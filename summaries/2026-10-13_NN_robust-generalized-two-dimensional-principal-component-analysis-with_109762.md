# Robust generalized two-dimensional principal component analysis with optimal bias learning 总结

## 基本信息
- **标题**: Robust generalized two-dimensional principal component analysis with optimal bias learning
- **作者**: Xinyu Xia、Hu Yang
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-13
- **日期来源**: Available online 13 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109762 | 📄 [LOCAL_10.1016_j.neunet.2026.109762.pdf](papers/LOCAL_10.1016_j.neunet.2026.109762.pdf)
## 一句话概括
RG2DPCA-OB 在矩阵空间联合学习投影、重建和偏置,提高二维 PCA 对噪声与遮挡的稳健性。

## 问题与动机
经典均值中心化易受异常值影响,已有稳健方法也难兼顾判别特征和图像可恢复性。

## 方法
分离投影与恢复矩阵,以自适应偏置替代样本均值;广义范数、行稀疏约束和截断重加权抑制严重污染样本,并交替优化。

## 实验与结果
多图像数据集噪声测试中,相对最佳比较方法分类精度平均提高约 0.44 个百分点,重建误差平均降低约 1.28%;证明目标值单调下降和收敛。

## 贡献与局限
保留图像矩阵结构并兼顾分类与恢复;改进幅度需结合数据集判断,手工超参数与额外迭代成本仍是局限。

---
DOI: 10.1016/j.neunet.2026.109762 | 📄 [LOCAL_10.1016_j.neunet.2026.109762.pdf](papers/LOCAL_10.1016_j.neunet.2026.109762.pdf)
