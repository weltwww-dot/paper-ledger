# Doubly Constrained Fair Clustering for General $p$-Norms 总结

## 基本信息
- **标题**: Doubly Constrained Fair Clustering for General $p$-Norms
- **作者**: Lunhao Zhang、Pengzhi Gao、Peng Zhang
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-06
- **日期来源**: Date of publication 6 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3720825 | 📄 [LOCAL_10.1109_tkde.2026.3720825.pdf](papers/LOCAL_10.1109_tkde.2026.3720825.pdf)
## 一句话概括
把同时约束簇内群体代表性和中心多样性的公平聚类,推广到一般 p 范数目标。

## 问题与动机
既有双公平约束算法主要针对 k-center,无法直接覆盖 k-median、k-means 等常见聚类目标。

## 方法
使用最小费用网络流选择中心,给出多项式时间近似算法:满足中心多样性约束,群体公平约束允许加性3的违反。

## 实验与结果
提供 O(Δ^(1/p)) 近似保证;实验聚焦 p=2 的 k-means,同时施加两类公平约束的成本接近仅考虑群体公平的算法。

## 贡献与局限
理论界与最大簇大小有关,且群体公平并非严格满足;更紧近似界和额外公平约束仍待探索。

---
DOI: 10.1109/tkde.2026.3720825 | 📄 [LOCAL_10.1109_tkde.2026.3720825.pdf](papers/LOCAL_10.1109_tkde.2026.3720825.pdf)
