# Boosting RVFL networks: An outlier-resistant learning framework 总结

## 基本信息
- **标题**: Boosting RVFL networks: An outlier-resistant learning framework
- **作者**: Anuradha Kumari, M. Tanveer, P.N. Suganthan 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-01
- **日期来源**: Available online 1 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109681 | 📄 [LOCAL_10.1016_j.neunet.2026.109681.pdf](papers/LOCAL_10.1016_j.neunet.2026.109681.pdf)
## 一句话概括
AD-RVFL 把有界损失的 AdaBoost 与随机向量函数连接网络结合,降低异常值对分类及回归学习的干扰。

## 问题与动机
标准 AdaBoost 的指数损失会不断强化难样本,也可能放大噪声与离群点。RVFL 具有解析训练优势,但单模型仍受异常值影响,传统模糊权重方案又依赖函数选择。

## 方法
分类器以有界指数损失限制极端样本影响,通过重加权训练一系列 RVFL 基学习器;CAD-RVFL 使用普通指数损失作为对照。回归扩展 AD-RVFL-R 用相对误差阈值划分困难样本,保留解析求解输出层的效率。

## 实验与结果
在真实分类、回归数据与 EEG 分类中比较,并检验不同异常污染强度。分类 Wilcoxon 检验相对8种基线均达到显著差异,其中对普通 RVFL 的 p<0.00001;Nemenyi 检验对 Total-Var-RVFL 则未达显著,说明优势并非所有统计检验均一致。

## 贡献与局限
贡献是将稳健损失与快速随机网络集成,并区分分类和回归更新。分类版本限于二分类;多轮 boosting 增加总计算量,超大数据的可扩展性仍有限,回归表格也存在部分数据集未优于基线的情况。

---
DOI: 10.1016/j.neunet.2026.109681 | 📄 [LOCAL_10.1016_j.neunet.2026.109681.pdf](papers/LOCAL_10.1016_j.neunet.2026.109681.pdf)
