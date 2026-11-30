# Enhanced P300-based brain-computer interface decoding via region-weighted multiscale temporal-spatial representation learning method 总结

## 基本信息
- **标题**: Enhanced P300-based brain-computer interface decoding via region-weighted multiscale temporal-spatial representation learning method
- **作者**: Shurui Li、Ian Daly、Ke Qin 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-14
- **日期来源**: Available online 14 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109768 | 📄 [LOCAL_10.1016_j.neunet.2026.109768.pdf](papers/LOCAL_10.1016_j.neunet.2026.109768.pdf)
## 一句话概括
RWMTS-Net 以脑区加权和多尺度时空建模,提高 P300 脑机接口的字符识别。

## 问题与动机
固定时间滤波和同质电极处理难以应对低信噪比 P300,也忽视脑区功能差异及局部与整体关联。

## 方法
按生理位置划分电极脑区,多尺度模块学习 ERP 时空动态,自适应通道注意力连接局部脑区与全局特征。

## 实验与结果
受试者依赖训练下,在公开与自采数据集的平均字符识别率为 98.93% 和 91.79%,同时比较信息传输率、AUC 和方差。

## 贡献与局限
针对 P300 结构设计有效表征;每人需收集 600 次 EEG 试次校准,其他 EEG 范式和跨受试者泛化尚未验证。

---
DOI: 10.1016/j.neunet.2026.109768 | 📄 [LOCAL_10.1016_j.neunet.2026.109768.pdf](papers/LOCAL_10.1016_j.neunet.2026.109768.pdf)
