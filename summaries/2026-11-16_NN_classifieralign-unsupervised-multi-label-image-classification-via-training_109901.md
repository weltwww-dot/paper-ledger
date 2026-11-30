# ClassifierAlign: Unsupervised multi-label image classification via training-free vision-language classifier alignment 总结

## 基本信息
- **标题**: ClassifierAlign: Unsupervised multi-label image classification via training-free vision-language classifier alignment
- **作者**: Xili Deng、Yi Zhao、Nanqing Liu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-16
- **日期来源**: Available online 16 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109901 | 📄 [LOCAL_10.1016_j.neunet.2026.109901.pdf](papers/LOCAL_10.1016_j.neunet.2026.109901.pdf)
## 一句话概括
ClassifierAlign 将多目标图像分解为实例,在冻结模型下把视觉分类器与文字分类器对齐。

## 问题与动机
整图表征容易混合多个目标,而图像与文本的表示差异也会使单纯用文本分类器的预测不稳定。

## 方法
利用 SAM2 提取目标掩膜,在基础视觉特征空间构造实例分类器,用 CLIP 文字原型提供语义先验,再把实例预测汇总为多标签分数。分类阶段不微调基础模型。

## 实验与结果
在 VOC12、VOC07、COCO 和 NUS-WIDE 四个多标签基准中,完整方法的 mAP 分别为 91.9、92.1、75.9、48.7。COCO 上较无监督对照的 70.3 高 5.6 点。

## 贡献与局限
证明了实例分解和跨模态对齐可在免微调条件下组合。依赖多套基础模型,推理仍有内存和计算开销,目标拥挤、遮挡或类别依赖全图上下文时,掩膜分解效果有限。

---
DOI: 10.1016/j.neunet.2026.109901 | 📄 [LOCAL_10.1016_j.neunet.2026.109901.pdf](papers/LOCAL_10.1016_j.neunet.2026.109901.pdf)
