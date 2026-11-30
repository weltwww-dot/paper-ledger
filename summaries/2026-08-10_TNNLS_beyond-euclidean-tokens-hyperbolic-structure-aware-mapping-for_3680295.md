# Beyond Euclidean Tokens: Hyperbolic Structure-Aware Mapping for Dual-Task Scene Parsing With Only Minimal Trainable Parameters 总结

## 基本信息
- **标题**: Beyond Euclidean Tokens: Hyperbolic Structure-Aware Mapping for Dual-Task Scene Parsing With Only Minimal Trainable Parameters
- **作者**: Jiawei Liu、Da Yang、Tingwei Feng
- **期刊 / 会议**: IEEE Transactions on Neural Networks and Learning Systems 2026
- **发表**: 2026-08-10
- **日期来源**: Date of publication 10 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tnnls.2026.3680295 | 📄 [LOCAL_10.1109_tnnls.2026.3680295.pdf](papers/LOCAL_10.1109_tnnls.2026.3680295.pdf)
## 一句话概括
HyperMapper 以双曲结构适配视觉基础模型,在保持深度估计能力的同时改善跨域语义分割。

## 问题与动机
域和视角变化会破坏语义类别层级,而欧氏表示难以维护父子类别校准,统一深度与语义解析仍有困难。

## 方法
利用双曲空间的负曲率建模层级关系,通过 token到特征映射结合几何先验;冻结 DepthAnything V2 主干并进行少参数适配。

## 实验与结果
合成到真实、恶劣天气和视觉损坏等基准中提高父类与子类 mIoU,并保持原有深度估计能力。

## 贡献与局限
更大或开放类别层级、动态曲率与全景解析尚属未来工作,当前结果不等于任意开放域泛化。

---
DOI: 10.1109/tnnls.2026.3680295 | 📄 [LOCAL_10.1109_tnnls.2026.3680295.pdf](papers/LOCAL_10.1109_tnnls.2026.3680295.pdf)
