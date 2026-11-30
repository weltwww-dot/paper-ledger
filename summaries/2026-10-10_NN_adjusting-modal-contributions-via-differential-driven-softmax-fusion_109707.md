# Adjusting modal contributions via differential-driven SoftMax fusion for RGB-IR object detection 总结

## 基本信息
- **标题**: Adjusting modal contributions via differential-driven SoftMax fusion for RGB-IR object detection
- **作者**: Hang Yu, Jun Zhang, Rui Ding 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-10
- **日期来源**: Available online 10 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109707 | 📄 [LOCAL_10.1016_j.neunet.2026.109707.pdf](papers/LOCAL_10.1016_j.neunet.2026.109707.pdf)
## 一句话概括
Diff-Fusion 用模态差异产生逐空间互补权重,在紧凑适配模块上改善 RGB—红外目标检测。

## 问题与动机
光照、天气和目标状态会改变两类传感器的可靠性,固定拼接或全局融合容易浪费局部互补信息。复杂 Transformer 融合又增加计算负担,需要更明确而轻量的模态贡献控制。

## 方法
冻结预训练编码器,用独立 DE-Adapter 提取 RGB 纹理与红外轮廓。ADFF 在共享语义通道参照下生成可比较的空间响应,再把有符号模态差通过互补 SoftMax 门控转为权重,对完整特征做加权融合。

## 实验与结果
FLIR、LLVIP、M3FD 上报告 mAP分别为50.6%、71.4%、54.0%。适配与融合新增约3.0M参数,完整推理模型45.0M、联合训练参数21.5M;论文明确部分主表基线来自原文或公开表格,各自协议未统一,另用受控模块实验补充比较。

## 贡献与局限
贡献是模态专用适配与显式空间相对加权,消融支持二者作用。小目标、遮挡和拥挤场景仍有漏检;新增模块参数少不能等同完整检测器很小,跨论文主表也不能视为严格重实现比较。

---
DOI: 10.1016/j.neunet.2026.109707 | 📄 [LOCAL_10.1016_j.neunet.2026.109707.pdf](papers/LOCAL_10.1016_j.neunet.2026.109707.pdf)
