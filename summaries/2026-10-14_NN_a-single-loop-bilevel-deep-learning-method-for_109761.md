# A single-loop bilevel deep learning method for optimal control of obstacle problems 总结

## 基本信息
- **标题**: A single-loop bilevel deep learning method for optimal control of obstacle problems
- **作者**: Yongcun Song、Shangzhi Zeng、Jin Zhang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-14
- **日期来源**: Available online 14 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109761 | 📄 [LOCAL_10.1016_j.neunet.2026.109761.pdf](papers/LOCAL_10.1016_j.neunet.2026.109761.pdf)
## 一句话概括
用单循环双层深度学习求解带障碍约束的最优控制,减少反复求解内层子问题的成本。

## 问题与动机
障碍问题同时具有非光滑、非线性和上下层嵌套结构,网格方法在高维或复杂域中代价高。

## 方法
以嵌入约束的神经网络表示状态和控制,S2-FOBA 只使用一阶信息进行单循环随机双层优化,并分析收敛;可选地固定控制后恢复状态。

## 实验与结果
算例涵盖二维规则/不规则障碍、五维问题和复杂几何域,检验约束满足、精度及训练效率。

## 贡献与局限
保留控制问题的双层结构并减少嵌套优化;理论仍依赖给定条件,部分评估状态使用额外恢复步骤,不能将其成本与单循环训练混为一谈。

---
DOI: 10.1016/j.neunet.2026.109761 | 📄 [LOCAL_10.1016_j.neunet.2026.109761.pdf](papers/LOCAL_10.1016_j.neunet.2026.109761.pdf)
