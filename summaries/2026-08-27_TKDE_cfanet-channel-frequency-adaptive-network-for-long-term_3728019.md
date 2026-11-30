# CFANet: Channel-Frequency Adaptive Network for Long-Term Time Series Forecasting 总结

## 基本信息
- **标题**: CFANet: Channel-Frequency Adaptive Network for Long-Term Time Series Forecasting
- **作者**: Xu Luo、Xinzheng Niu、Haolin Wang 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-27
- **日期来源**: Date of publication 27 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3728019 | 📄 [LOCAL_10.1109_tkde.2026.3728019.pdf](papers/LOCAL_10.1109_tkde.2026.3728019.pdf)
## 一句话概括
CFANet 通过通道专属频域滤波与可学习频率权重,改进长期时间序列预测。

## 问题与动机
通道共享且静态的频域处理忽略不同变量的频谱差异和演变,限制长期依赖建模。

## 方法
为各通道学习不同频率响应,并端到端优化频率权重;结合周期分解和自适应滤波提取长期结构。

## 实验与结果
9个数据集72种场景中50种取得最优表现,相对先进基线平均误差下降9.8%,异质频谱数据尤为受益。

## 贡献与局限
每个数据集只选单一主周期,难以覆盖多周期;滤波权重在推理时固定,尚不能在线适应频谱漂移。

---
DOI: 10.1109/tkde.2026.3728019 | 📄 [LOCAL_10.1109_tkde.2026.3728019.pdf](papers/LOCAL_10.1109_tkde.2026.3728019.pdf)
