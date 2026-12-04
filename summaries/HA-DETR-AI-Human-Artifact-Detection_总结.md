## 基本信息
- **标题**: Human-Artifact Detection Transformer for AI-Generated Images
- **作者**: Shibo Guo, Qishuai Ding, Guorui Feng
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-25
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.neunet.2026.109961
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109961.pdf](papers/LOCAL_10.1016_j.neunet.2026.109961.pdf)
- **代码**: https://github.com/LvHanxiu/HADETR

## 一句话概括
提出 HA-DETR，定位 AI 生成人像中的手指、肢体和整体结构缺陷，并建立 HBGD 人体生成缺陷数据集。

## 问题与动机
人体生成伪影边界模糊、尺度跨度大，局部异常需要结合整体解剖结构才能判断。通用检测器既容易遗漏细微缺陷，又会产生冗余计算，现有专用数据的标注一致性和样本分布也有不足。

## 方法
在 RT-DETR 上引入 HAREConv，以非对称通道分配和训练时多分支、推理时重参数化减少冗余；HMDFET 的双极注意力同时刻画正常人体结构与异常偏离。ACR-FPN 再通过横纵轴注意力分解和跨尺度门控融合，适配条带状及矩形缺陷，在局部敏感性和全局上下文之间取得平衡。

## 实验与结果
在 HBGD、HAD、AbHuman 上与 RT-DETR、HumanRefiner、YOLO 等比较，HBGD 的 mAP50 为 66.24%，RT-DETR 为 62.02%，计算量由 56.9 降至 41.5 GFLOPs。HAD 上 mAP50 为 28.81%；AbHuman 上为 39.90%，低于 HumanRefiner 的 42.61%，但召回率更高且参数量更少。

## 贡献与局限
构建面向人体伪影定位的高效检测架构，并提供含 3000 张 SDXL 图像、超过 9200 个标注实例的 HBGD 基准。跨数据集仍有明显性能下降，伪影融入背景时会漏检，严重遮挡又易引发误检；结果支持缺陷区域定位，不能直接视作通用图像真伪鉴别能力。

---
DOI: 10.1016/j.neunet.2026.109961
