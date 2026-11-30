# Hypergraph-Structured Variational Inference for Next-Basket Recommendation 总结

## 基本信息
- **标题**: Hypergraph-Structured Variational Inference for Next-Basket Recommendation
- **作者**: Wen Yang、Ziyi Liu、Rui Zhou 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-04
- **日期来源**: Date of publication 4 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3720221 | 📄 [LOCAL_10.1109_tkde.2026.3720221.pdf](papers/LOCAL_10.1109_tkde.2026.3720221.pdf)
## 一句话概括
VarHG 用超图结构变分表示学习购物篮的多重意图,改善下一篮商品推荐。

## 问题与动机
固定物品与篮子向量难保留多样意图,直接在超图传播分布又会造成干扰和推断噪声。

## 方法
超图变分网络配合自适应链接权重与超边编码推断篮子意图,分布式序列模块建模偏好;判别器接受采样过滤噪声,锚点版 VarHG-E 降低成本。

## 实验与结果
真实购物数据实验表明推荐表现优于对照;效率版本验证锚点超图对计算开销的改善。

## 贡献与局限
多意图分布学习与采样增加模型复杂度;公开数据效果尚需在线购物行为和变化偏好的验证。

---
DOI: 10.1109/tkde.2026.3720221 | 📄 [LOCAL_10.1109_tkde.2026.3720221.pdf](papers/LOCAL_10.1109_tkde.2026.3720221.pdf)
