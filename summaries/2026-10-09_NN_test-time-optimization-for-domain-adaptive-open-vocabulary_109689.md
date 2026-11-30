# Test-time optimization for domain adaptive open vocabulary segmentation 总结

## 基本信息
- **标题**: Test-time optimization for domain adaptive open vocabulary segmentation
- **作者**: Ulindu De Silva, Didula Samaraweera, Sasini Wanigathunga 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-09
- **日期来源**: Available online 9 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109689 | 📄 [LOCAL_10.1016_j.neunet.2026.109689.pdf](papers/LOCAL_10.1016_j.neunet.2026.109689.pdf)
## 一句话概括
Seg-TTO 在每张测试图像上调整文本表示并聚合空间视觉特征,改善专业领域的零样本开放词汇分割。

## 问题与动机
开放词汇模型在自然图像上有效,面对医学、农业等专业概念和图像域偏移时仍落后于监督方案。把图像级分类的测试优化直接移到像素任务,会忽略一图多类与空间结构。

## 方法
冻结所有预训练主干和解码器,为每类学习多个文本嵌入,以像素级自监督目标选择视图并进行保持局部性的视觉聚合。优化状态逐图重置,不从上一张测试图累积适配,也不使用目标域训练集。

## 实验与结果
MESS 的22项任务中,CAT-Seg-B、CAT-Seg-L、CLIP-DINOiser 平均 mIoU 分别提高1.8、2.6、1.6;两个 CAT-Seg 版本均在20项改善。默认设置下 CAT-Seg-L 从0.5增至1.5秒/图,表明精度提升伴随约3倍推理开销。

## 贡献与局限
贡献是面向像素结构的可插拔测试优化与跨专业域验证。额外视图和逐图优化限制吞吐率;减少视图可调节成本但不能消除开销,且并非全部22项任务都改善。

---
DOI: 10.1016/j.neunet.2026.109689 | 📄 [LOCAL_10.1016_j.neunet.2026.109689.pdf](papers/LOCAL_10.1016_j.neunet.2026.109689.pdf)
