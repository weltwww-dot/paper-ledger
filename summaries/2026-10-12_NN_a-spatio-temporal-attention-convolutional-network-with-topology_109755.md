# A spatio-temporal attention convolutional network with topology-preserving channel embedding and transformer for EEG decoding 总结

## 基本信息
- **标题**: A spatio-temporal attention convolutional network with topology-preserving channel embedding and transformer for EEG decoding
- **作者**: Wenqi Sun、Shuo Fu、Jinhua Zhang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-12
- **日期来源**: Available online 12 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109755 | 📄 [LOCAL_10.1016_j.neunet.2026.109755.pdf](papers/LOCAL_10.1016_j.neunet.2026.109755.pdf)
## 一句话概括
E-STACNet 将保持电极拓扑的通道嵌入与时间注意力结合,用同一网络解码运动想象和情绪 EEG。

## 问题与动机
EEG 非平稳且个体差异大,忽略电极位置或长时间依赖会损失重要时空信息。

## 方法
通道注意力使用拓扑保持嵌入,卷积提取局部时间与空间特征,多头自注意力突出关键时间信息,最后进行分类。

## 实验与结果
BCI IV 2a 和 Giga DB 平均准确率分别为 88.00% 与 80.62%;DEAP 的效价/唤醒分类为 96.49%/96.46%,并做模块消融和通道可视化。

## 贡献与局限
统一拓扑和时序建模,覆盖两个 EEG 范式;公开数据集高准确率不能直接证明跨受试者或临床在线泛化,注意力权重也只是模型解释线索。

---
DOI: 10.1016/j.neunet.2026.109755 | 📄 [LOCAL_10.1016_j.neunet.2026.109755.pdf](papers/LOCAL_10.1016_j.neunet.2026.109755.pdf)
