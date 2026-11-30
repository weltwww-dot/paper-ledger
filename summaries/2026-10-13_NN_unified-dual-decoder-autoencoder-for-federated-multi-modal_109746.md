# Unified dual-decoder autoencoder for federated multi-modal clustering with arbitrary modality missingness 总结

## 基本信息
- **标题**: Unified dual-decoder autoencoder for federated multi-modal clustering with arbitrary modality missingness
- **作者**: Zhenhao Xu、Huazhu Chen、Weiwei Wang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-13
- **日期来源**: Available online 13 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109746 | 📄 [LOCAL_10.1016_j.neunet.2026.109746.pdf](papers/LOCAL_10.1016_j.neunet.2026.109746.pdf)
## 一句话概括
统一双解码自编码器让具有任意模态子集的联邦客户端协同完成多模态聚类。

## 问题与动机
真实客户端不只是单模态或完整多模态,任意缺模态会造成表示与全局聚合不一致。

## 方法
双解码分离共享与专属信息,模态 one-hot 指示和评估器引导融合适配不同子集;模拟缺模态并顺序传播参数,再以互信息指导全局加权。

## 实验与结果
四个多模态数据集的异构联邦设置比较聚类质量,实验支持在客户端任意缺模态情况下的有效性。

## 贡献与局限
统一客户端表示和缺失模拟;更复杂 non-IID 分布、模态数量增长带来的模拟成本及跨域真实应用仍需验证,不共享原始数据也不自动提供形式化隐私保证。

---
DOI: 10.1016/j.neunet.2026.109746 | 📄 [LOCAL_10.1016_j.neunet.2026.109746.pdf](papers/LOCAL_10.1016_j.neunet.2026.109746.pdf)
