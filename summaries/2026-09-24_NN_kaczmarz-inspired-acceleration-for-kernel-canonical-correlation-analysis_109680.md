# Kaczmarz-inspired acceleration for kernel canonical correlation analysis: Theory, algorithms, and its applications to information retrieval 总结

## 基本信息
- **标题**: Kaczmarz-inspired acceleration for kernel canonical correlation analysis: Theory, algorithms, and its applications to information retrieval
- **作者**: Qian Zuo, Lu Zhang, Xin Liao 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-24
- **日期来源**: Available online 24 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109680 | 📄 [LOCAL_10.1016_j.neunet.2026.109680.pdf](papers/LOCAL_10.1016_j.neunet.2026.109680.pdf)
## 一句话概括
将残差驱动的 Kaczmarz 选行策略用于 KCCA,在保留检索质量的同时减少迭代与求解耗时。

## 问题与动机
核典型相关分析能捕获跨模态非线性关联,但大矩阵分解开销较高。其 SVD 改写系统具有正交归一行,使传统按行范数采样退化为均匀采样,未利用不同方程的当前误差。

## 方法
KCCA-GRK 根据残差构造贪心随机选行,KCCA-MWRK 采用确定性的最大加权残差选行,恢复有信息的更新选择。作者针对 KCCA 系统推导收敛上界及充分迭代次数,避免重复计算伪逆。

## 实验与结果
在 1 个合成数据及 4 个真实数据集上评估跨语言文档和图像检索。IAPR TC-12、潜在维度为10时,KCCA-RK 平均耗时 0.7266秒,GRK 与 MWRK 为0.1437、0.0547秒;三者 AROC 同为0.8056,说明主要收益是效率而非检索精度。

## 贡献与局限
贡献是针对 KCCA 结构适配成熟选行规则,并补上理论与检索验证。方法仍依赖核函数、核参数、停止阈值和潜在维度;没有消除核矩阵构建及存储成本,稀疏和广义 CCA 扩展有待研究。

---
DOI: 10.1016/j.neunet.2026.109680 | 📄 [LOCAL_10.1016_j.neunet.2026.109680.pdf](papers/LOCAL_10.1016_j.neunet.2026.109680.pdf)
