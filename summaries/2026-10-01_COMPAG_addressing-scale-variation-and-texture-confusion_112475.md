# Addressing scale Variation and texture confusion in strawberry phenology detection via a lightweight synergistic network 总结

## 基本信息
- **标题**: Addressing scale Variation and texture confusion in strawberry phenology detection via a lightweight synergistic network
- **作者**: Shilin Li、Shangjian Guo、Shujuan Zhang
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112475
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112475 | 📄 [LOCAL_10.1016_j.compag.2026.112475.pdf](papers/LOCAL_10.1016_j.compag.2026.112475.pdf)
## 一句话概括
研究构建轻量检测网络MTPNet，联合识别草莓花期至成熟期的五类目标，缓解小目标遗漏与相似阶段混淆。

## 问题与动机
草莓花朵、幼果与成熟果尺度差异明显，幼果和青果又具有相近外观。常规下采样会丢失细纹理，统一监督难以兼顾小目标与难分类样本。

## 方法
多分支空洞卷积与自适应融合扩大同层尺度感知。分组纹理增强模块保留细节、抑制冗余，并以目标尺度和分类难度动态调节损失权重。研究使用自建草莓数据及冬枣数据评估。

## 实验与结果
草莓数据的mAP@0.5达到95.4%，冬枣数据为96.3%。完整模型参数量为3.6M、计算量为7.9 GFLOPs，在精度和模型规模间取得较好平衡。

## 贡献与局限
方法为作物物候阶段的细粒度视觉检测提供了协同设计。极小花蕾和严重遮挡仍是难点，尚未开展移动端实测延迟与在线田间部署验证。

---
DOI: 10.1016/j.compag.2026.112475 | 📄 [LOCAL_10.1016_j.compag.2026.112475.pdf](papers/LOCAL_10.1016_j.compag.2026.112475.pdf)
