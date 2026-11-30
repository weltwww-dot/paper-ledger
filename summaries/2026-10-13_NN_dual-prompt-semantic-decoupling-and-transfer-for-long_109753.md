# Dual-prompt semantic decoupling and transfer for long-tailed recognition 总结

## 基本信息
- **标题**: Dual-prompt semantic decoupling and transfer for long-tailed recognition
- **作者**: Xiaohua Chen、Yue Wang、Yanbiao Ma
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-13
- **日期来源**: Available online 13 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109753 | 📄 [LOCAL_10.1016_j.neunet.2026.109753.pdf](papers/LOCAL_10.1016_j.neunet.2026.109753.pdf)
## 一句话概括
DSDT 用双提示分离类别判别线索与共享背景,并将头部类别的上下文迁移给尾部类别。

## 问题与动机
尾部样本少,模型容易把类别与偶然背景绑定;仅重新平衡样本难以消除这种表征纠缠。

## 方法
判别提示强化类间差异,上下文提示学习纹理和背景;依据语义相似性迁移头部上下文原型,扩充尾部背景多样性。

## 实验与结果
在 CIFAR-100-LT、ImageNet-LT、iNaturalist 2018 三个长尾基准比较整体与尾部识别表现,消融检验解耦与上下文迁移作用。

## 贡献与局限
把背景知识作为可转移资源改善尾类;仍依赖预训练视觉表征和头尾语义匹配,跨域背景变化下是否持续有效需单独检验。

---
DOI: 10.1016/j.neunet.2026.109753 | 📄 [LOCAL_10.1016_j.neunet.2026.109753.pdf](papers/LOCAL_10.1016_j.neunet.2026.109753.pdf)
