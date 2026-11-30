# PATE-TDPM: Differentially Private Tabular Data Synthesis on Long-Tailed Distribution 总结

## 基本信息
- **标题**: PATE-TDPM: Differentially Private Tabular Data Synthesis on Long-Tailed Distribution
- **作者**: Gang Zhang、Ruinan Li、Yanghao Zhou 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-03
- **日期来源**: Date of publication 3 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1109/tkde.2026.3719747 | 📄 [LOCAL_10.1109_tkde.2026.3719747.pdf](papers/LOCAL_10.1109_tkde.2026.3719747.pdf)
## 一句话概括
PATE-TDPM 结合扩散模型和教师集成隐私聚合,合成长尾分布的差分隐私表格数据。

## 问题与动机
少数类别分析价值高,但既有 GAN 和 DP-SGD 的训练偏差、梯度裁剪及噪声可能损伤尾类表示。

## 方法
针对表格异质变量结合两类扩散过程,以 PATE 教师集成保护训练信息,给出差分隐私理论分析。

## 实验与结果
真实数据的线性和非线性任务中,在严格 DP 约束下更好保留长尾结构,合成数据效用优于所比较方法。

## 贡献与局限
隐私预算随训练轮数累积,预算分配和效率仍待改善;DPSGD 长尾建模也是未解决方向。

---
DOI: 10.1109/tkde.2026.3719747 | 📄 [LOCAL_10.1109_tkde.2026.3719747.pdf](papers/LOCAL_10.1109_tkde.2026.3719747.pdf)
