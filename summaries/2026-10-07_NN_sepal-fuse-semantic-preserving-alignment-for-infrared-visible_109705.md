# SEPAL-Fuse: Semantic-preserving alignment for infrared–visible image fusion 总结

## 基本信息
- **标题**: SEPAL-Fuse: Semantic-preserving alignment for infrared–visible image fusion
- **作者**: Xianshuai Li, Shuqing Liang, Jian Zhang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-07
- **日期来源**: Available online 7 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109705 | 📄 [LOCAL_10.1016_j.neunet.2026.109705.pdf](papers/LOCAL_10.1016_j.neunet.2026.109705.pdf)
## 一句话概括
SEPAL-Fuse 通过语义与视觉子空间解耦及局部对比对齐,使红外—可见光融合同时支持观感和下游视觉任务。

## 问题与动机
融合图像看起来更清楚,不一定让检测与分割更准确。任务监督太弱难以传递语义,直接注入或蒸馏又可能压制融合网络自身特征,因此需要可控制的语义交互。

## 方法
先用专门损失分离视觉与语义表示,仅在语义子空间连接任务网络。根据任务特征的 Shannon 熵选择相关局部块,以同空间位置为正对、异位置为负对进行对比学习,减少语义对齐对纹理保留的干扰。

## 实验与结果
在 MSRS、M3FD、RoadScene 上评估融合,并用预训练 YOLOv8 检测。MSRS mAP为0.8798,KDFuse为0.8571;M3FD分别为0.4077与0.3759。RoadScene综合排序第一,但并非每个单独质量指标均最优。

## 贡献与局限
贡献是以受限子空间的对比学习连接融合与任务语义,并通过消融检验两模块互补。结果依赖所选任务网络和配对图像,文中没有系统验证严重错位、未见传感器域或开放环境部署的稳定性。

---
DOI: 10.1016/j.neunet.2026.109705 | 📄 [LOCAL_10.1016_j.neunet.2026.109705.pdf](papers/LOCAL_10.1016_j.neunet.2026.109705.pdf)
