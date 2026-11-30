# Latent-space feature reconstruction-enhanced semantic segmentation for agricultural field roads under visual degradation 总结

## 基本信息
- **标题**: Latent-space feature reconstruction-enhanced semantic segmentation for agricultural field roads under visual degradation
- **作者**: Qi Zhang、Jie Zhou、Yuxing Chu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112474
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112474 | 📄 [LOCAL_10.1016_j.compag.2026.112474.pdf](papers/LOCAL_10.1016_j.compag.2026.112474.pdf)
## 一句话概括
研究提出LDRSeg，在潜在特征空间重建受污染的语义信息，改善强光、弱光和镜头积尘下的农田道路分割。

## 问题与动机
跨田转运道路边界弱、干扰多，视觉退化容易破坏可通行区域识别。真实清晰与退化图像难以严格配对，像素级修复也未必有利于语义判断。

## 方法
先通过保持几何与语义一致的生成式增强构造退化图像。再微调预训练扩散网络，对编码器中间特征进行单步重建，配合清晰预训练、特征重建和下游适应三阶段训练。

## 实验与结果
真实退化场景平均mIoU达到75.80%，较SegMAN提高3.17个百分点。重尘场景mIoU由69.02%升至74.21%，mIoU相对退化误差降至4.20%。

## 贡献与局限
该方案将退化校正直接融入语义特征，并在U-Net和SegFormer上验证了适用性。计算开销增加，嵌入式部署及更广地域、季节和天气下的泛化仍待验证。

---
DOI: 10.1016/j.compag.2026.112474 | 📄 [LOCAL_10.1016_j.compag.2026.112474.pdf](papers/LOCAL_10.1016_j.compag.2026.112474.pdf)
