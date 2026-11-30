# MIMOT: Mamba-based inter-trajectory interaction for multi-object tracking 总结

## 基本信息
- **标题**: MIMOT: Mamba-based inter-trajectory interaction for multi-object tracking
- **作者**: Biao Liu、Yanxin Wu、Jiaqi Yang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-14
- **日期来源**: Available online 14 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109766 | 📄 [LOCAL_10.1016_j.neunet.2026.109766.pdf](papers/LOCAL_10.1016_j.neunet.2026.109766.pdf)
## 一句话概括
MIMOT 用几何感知 Mamba 汇聚邻近轨迹,为在线多目标跟踪提供更准确的运动预测。

## 问题与动机
只使用目标自身历史,难以处理遮挡、检测缺失和群体互动引发的非线性运动。

## 方法
融合连续与跨步采样历史,依据相对几何组织邻域的双向 Mamba 扫描,再用码本条件状态空间解码器预测残差框更新;保持 YOLOX 与 ByteTrack 风格关联。

## 实验与结果
不使用外观特征,在 DanceTrack、SportsMOT、MOT17 官方测试集 HOTA 分别为 58.1、74.2、62.1;消融显示收益主要来自关联准确度。

## 贡献与局限
以邻域线性聚合成本显式建模轨迹互动;固定图像空间邻域和仅凭运动/几何的判断,在身份高度歧义场景仍有限。

---
DOI: 10.1016/j.neunet.2026.109766 | 📄 [LOCAL_10.1016_j.neunet.2026.109766.pdf](papers/LOCAL_10.1016_j.neunet.2026.109766.pdf)
