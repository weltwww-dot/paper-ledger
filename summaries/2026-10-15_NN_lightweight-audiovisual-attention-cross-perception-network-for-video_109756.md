# Lightweight audiovisual attention cross-perception network for video saliency prediction 总结

## 基本信息
- **标题**: Lightweight audiovisual attention cross-perception network for video saliency prediction
- **作者**: Liuxin Bao、Zhongyang Hu、Yingjie Jin 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-15
- **日期来源**: Available online 15 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109756 | 📄 [LOCAL_10.1016_j.neunet.2026.109756.pdf](papers/LOCAL_10.1016_j.neunet.2026.109756.pdf)
## 一句话概括
LAAC-Net 以轻量双流编码和视听交叉注意力预测视频中的人类注视显著区域。

## 问题与动机
声音有助于定位视觉语义,但音视频融合可能增加开销并混淆模态信息。

## 方法
将 MobileOne 扩展到三维视觉输入,双流提取视听特征;ACPF 以自注意力及交叉注意力建模相关性,MLDP 膨胀卷积汇聚多尺度时空信息。

## 实验与结果
在六个视听眼动数据集上比较轻量方法,获得较好的显著性预测;参数数少于最快比较模型,同时保持相近推理速度。

## 贡献与局限
实现资源开销与视听融合的折中;优势应限定为文中轻量基线,不代表超越所有大型显著性模型,复杂噪声和真实设备适用性仍需验证。

---
DOI: 10.1016/j.neunet.2026.109756 | 📄 [LOCAL_10.1016_j.neunet.2026.109756.pdf](papers/LOCAL_10.1016_j.neunet.2026.109756.pdf)
