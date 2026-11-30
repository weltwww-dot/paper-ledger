# AGW-SSDN: A lightweight Gabor-guided spectral–spatial network for crop-weed segmentation 总结

## 基本信息
- **标题**: AGW-SSDN: A lightweight Gabor-guided spectral–spatial network for crop-weed segmentation
- **作者**: Khanh Duy Bui、Huu Du Nguyen
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112701
- **发表**: 2026-11-22
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112701 | 📄 [LOCAL_10.1016_j.compag.2026.112701.pdf](papers/LOCAL_10.1016_j.compag.2026.112701.pdf)
- **代码**: https://github.com/khanhduybui/AGW-SSDN

## 一句话概括
AGW-SSDN 用可学习 Gabor 滤波、频谱与空间上下文及边缘引导解码分割作物和杂草，在五个数据集上平均 mIoU 达83.36%，但完整分辨率推理仍低于实时帧率。

## 问题与动机
精准除草需要像素级区分作物、杂草和背景，但二者外观相似，杂草像素稀少且边界细薄、遮叠严重。通用网络或仅依赖局部多尺度卷积的方法难以同时保留方向纹理、全局上下文和精细边界，研究因此设计紧凑的频谱—空间协同网络，并处理类别不平衡。

## 方法
在编码器—解码器中以 Adaptive Gabor Wavelet（AGW）stem 学习方向和纹理，紧凑稠密编码器提取层级特征，Cascaded Spectral–Spatial Aggregator（CSSA）结合局部多尺度处理与 Adaptive Fourier Neural Operator（AFNO）全局频谱建模。Edge-Guided Aggregation（EGA）解码器利用浅层轮廓重建细节，训练配合偏向杂草的切块采样、植物与背景及作物与杂草界面监督、辅助头和特征去相关损失。

## 实验与结果
在 Peanut、BoniRob、Rice、Carrot 四个公共基准和新增 Mustard Greens 数据集进行各数据集内部评价。Peanut 为400张花生图像，BoniRob 使用400张甜菜标注图，Rice 为224张；新增芥菜数据来自越南海防单地点约20日龄植株的100张手机俯视图。五数据集平均 mIoU=83.36%，最强基线 DeepLabV3+ 为81.80%，模型在该协议下均取得最高总体 mIoU。推理参数6.01 M，峰值 GPU 显存为比较模型中最低；NVIDIA T4 上完整影像滑窗推理仅约1.58–4.09张/s。

## 贡献与局限
贡献是把方向敏感特征、全局频谱交互和边缘引导放在同一轻量流程，并发布代码、固定划分及芥菜影像标注。作者强调只做各数据集内部的单次训练、固定图像级划分，未量化随机运行差异或跨田块、地点、品种和相机泛化；新增数据也仅覆盖单地点、单生育期。部分数据集的杂草单类 IoU 仍略低于 DeepLabV3+，且完整图像处理未达实时，需农业边缘设备上的直接优化和验证。

---
DOI: 10.1016/j.compag.2026.112701 | 📄 [LOCAL_10.1016_j.compag.2026.112701.pdf](papers/LOCAL_10.1016_j.compag.2026.112701.pdf)
