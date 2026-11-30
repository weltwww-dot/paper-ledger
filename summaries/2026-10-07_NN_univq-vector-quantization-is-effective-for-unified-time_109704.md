# UniVQ: Vector quantization is effective for unified time series forecasting 总结

## 基本信息
- **标题**: UniVQ: Vector quantization is effective for unified time series forecasting
- **作者**: Xiaoyuan Zhang, Ziwen Chen, Wei Liu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-07
- **日期来源**: Available online 7 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109704 | 📄 [LOCAL_10.1016_j.neunet.2026.109704.pdf](papers/LOCAL_10.1016_j.neunet.2026.109704.pdf)
## 一句话概括
UniVQ 把不同领域时间序列映射到统一离散潜空间,在紧凑表示上进行多预测跨度预测。

## 问题与动机
单数据集模型难以覆盖真实变化,多域预训练模型又面临分布异质和数据覆盖不足。作者利用不同领域局部变化模式的相似性,尝试共享离散表征而非单纯扩大预测模型。

## 方法
编码—解码结构配合有限状态量化建立统一代码空间,预测器在该空间推断未来表示,再恢复数值序列。统一预测头一次处理不同跨度,通过多领域预训练学习共享模式,同时保留时序变化。

## 实验与结果
主评估覆盖 Weather、Electricity 和4个ETT数据集,对比16类基线;文中报告零样本 MAE、MSE平均下降4.9%、27.7%,活跃参数37M。附加 Gift-Eval Solar 的96步预测中,MSE为0.413,Moirai-base为0.478;域内实验也进行了验证。

## 贡献与局限
贡献是把统一量化作为跨域共享机制,并同时检验零样本和域内预测。相同历史模式仍可能对应不同未来,离散统一不能消除这种不确定性;更广领域的数据覆盖与预测器扩展需要大量高质量预训练数据。

---
DOI: 10.1016/j.neunet.2026.109704 | 📄 [LOCAL_10.1016_j.neunet.2026.109704.pdf](papers/LOCAL_10.1016_j.neunet.2026.109704.pdf)
