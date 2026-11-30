# Learning Weakly Convex Sets in Metric Spaces 总结

## 基本信息
- **标题**: Learning Weakly Convex Sets in Metric Spaces
- **作者**: Eike Stadtländer、Tamás Horváth、Stefan Wrobel
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-08-03
- **日期来源**: Published online: 3 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07088-w | 📄 [ML_2026_public_s10994-026-07088-w.pdf](papers/ML_2026_public_s10994-026-07088-w.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
在一类满足弱凸与计算条件的度量空间中,可以用多项式时间找到与训练标签一致的假设。

## 问题与动机
凸假设的学习算法较成熟,非凸甚至不连通的假设在一般情况下难以高效搜索。

## 方法
把凸性放宽为带尺度参数的弱凸性,从正样本构成弱凸闭包结构,再用负样本排除冲突,证明在给定计算条件下的复杂度。

## 实验与结果
论文给出算法与复杂度证明,并展示在经典困难问题的限制版本及图顶点分类中的应用。结果以理论结论和构造为主。

## 贡献与局限
将弱凸集合学习推广到多个度量域。结论针对一致假设查找,效率取决于表示、距离及闭包操作,不能推广到任意非凸类别或含噪标签。

---
DOI: 10.1007/s10994-026-07088-w | 📄 [ML_2026_public_s10994-026-07088-w.pdf](papers/ML_2026_public_s10994-026-07088-w.pdf)
