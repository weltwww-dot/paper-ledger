# AS-DQCNN: Angle superposition-augmented decreasing quantum convolutional neural network for image classification 总结

## 基本信息
- **标题**: AS-DQCNN: Angle superposition-augmented decreasing quantum convolutional neural network for image classification
- **作者**: Yanyan Feng、Yan Li、Jie Li 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-12
- **日期来源**: Available online 12 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109741 | 📄 [LOCAL_10.1016_j.neunet.2026.109741.pdf](papers/LOCAL_10.1016_j.neunet.2026.109741.pdf)
## 一句话概括
AS-DQCNN 以渐减量子卷积结构和角度叠加缓解图像特征丢失及一对其余分类的类别失衡。

## 问题与动机
传统量子池化快速减少可用特征,将二分类器扩展为多类时,负类集合又会明显大于正类。

## 方法
渐减参数量子电路减缓特征压缩,角度叠加构造平衡的合成负类,再以多个二分类器完成一对其余识别。

## 实验与结果
在 MNIST 和 Fashion-MNIST 的二分类及多分类测试中,加入角度叠加后 Top-1 准确率分别改善 3.45% 与 7.24%,并检验电路复杂度和噪声敏感性。

## 贡献与局限
将类别平衡机制融入量子分类结构;证据限于小型图像基准与所测噪声设置,不能直接推断硬件量子优势或大规模图像适用性。

---
DOI: 10.1016/j.neunet.2026.109741 | 📄 [LOCAL_10.1016_j.neunet.2026.109741.pdf](papers/LOCAL_10.1016_j.neunet.2026.109741.pdf)
