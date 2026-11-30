# Enhancing action quality assessment via multi-level action difference learning 总结

## 基本信息
- **标题**: Enhancing action quality assessment via multi-level action difference learning
- **作者**: Huangbiao Xu、Xiao Ke、Rui Xu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-12
- **日期来源**: Available online 12 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109749 | 📄 [LOCAL_10.1016_j.neunet.2026.109749.pdf](papers/LOCAL_10.1016_j.neunet.2026.109749.pdf)
## 一句话概括
MADL 从全局、时间和空间三个层级比较动作差异,改善细粒度动作质量评估。

## 问题与动机
全局池化会平均掉区别优劣的局部姿态与时序细节,不同视频执行节奏也使比较错位。

## 方法
时间对齐视频编码器动态匹配上下文,全球引导特征细化模块增强局部表示,再执行由粗到细的多层差异对比。

## 实验与结果
FineDiving、MTL-AQA、JIGSAWS、Rhythmic Gymnastics、Fis-V 五个基准覆盖短期和长期动作;标准跳水视频测得推理时间 22.36 ms。

## 贡献与局限
多层比较提升质量判别,但细粒度互动增加 FLOPs;测得速度属于特定标准视频和环境,不能泛化为所有长视频都实时。

---
DOI: 10.1016/j.neunet.2026.109749 | 📄 [LOCAL_10.1016_j.neunet.2026.109749.pdf](papers/LOCAL_10.1016_j.neunet.2026.109749.pdf)
