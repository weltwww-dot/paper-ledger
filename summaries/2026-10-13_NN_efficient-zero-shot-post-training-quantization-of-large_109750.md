# Efficient zero-shot post-training quantization of large language models 总结

## 基本信息
- **标题**: Efficient zero-shot post-training quantization of large language models
- **作者**: Sami Ul Haq、Aiman H. El-Maleh、Ali Alsuwaiyan
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-13
- **日期来源**: Available online 13 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109750 | 📄 [LOCAL_10.1016_j.neunet.2026.109750.pdf](papers/LOCAL_10.1016_j.neunet.2026.109750.pdf)
## 一句话概括
HGQ 与 AGVQ 无需校准数据即可量化大模型,分别利用权重统计和局部向量码本处理压缩。

## 问题与动机
现有训练后量化常依赖昂贵校准或不易部署的混合精度,而内存带宽和权重体积制约本地推理。

## 方法
HGQ 用双标尺区分离群与常见权重,AGVQ 通过局部码本保留权重子向量几何;统一精度并采用融合重建内核。

## 实验与结果
覆盖 125M–13B 的 Llama、OPT、BLOOM;Llama-2-13B 量化由超过 30 分钟降至 20 秒内,AGVQ 约节省 74% 内存,HGQ 在 24GB GPU 解码吞吐为 FP16 的 1.28 倍。

## 贡献与局限
无需外部校准且量化速度快;约百倍是量化流程加速而非生成速度,推理收益依赖融合内核、硬件及任务精度权衡。

---
DOI: 10.1016/j.neunet.2026.109750 | 📄 [LOCAL_10.1016_j.neunet.2026.109750.pdf](papers/LOCAL_10.1016_j.neunet.2026.109750.pdf)
