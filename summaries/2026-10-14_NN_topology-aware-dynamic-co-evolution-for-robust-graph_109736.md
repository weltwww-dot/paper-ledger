# Topology-aware dynamic co-evolution for robust graph learning 总结

## 基本信息
- **标题**: Topology-aware dynamic co-evolution for robust graph learning
- **作者**: Tingting Zhang、Shuxia Lu、Mengru Wang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-14
- **日期来源**: Available online 14 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.neunet.2026.109736 | 📄 [LOCAL_10.1016_j.neunet.2026.109736.pdf](papers/LOCAL_10.1016_j.neunet.2026.109736.pdf)
## 一句话概括
TADC 让图拓扑与模型参数在闭环中共同优化,以提高图神经网络的抗结构扰动能力。

## 问题与动机
一次性全局图净化难以定位细微局部异常,深层网络还容易过平滑。

## 方法
先用结构语义一致性探针定位脆弱节点,再分通道处理可靠和可疑边;验证集指导的元梯度结合拓扑先验校准,持续修正图与网络。

## 实验与结果
多种图基准和扰动设置比较节点分类鲁棒性,强扰动及高扰动比例下优势更明显,并以消融分析各机制贡献。

## 贡献与局限
把防御改写为动态协同优化;可微多通道结构和元梯度带来额外计算成本,大规模图需要更轻量近似,验证集依赖也影响应用条件。

---
DOI: 10.1016/j.neunet.2026.109736 | 📄 [LOCAL_10.1016_j.neunet.2026.109736.pdf](papers/LOCAL_10.1016_j.neunet.2026.109736.pdf)
