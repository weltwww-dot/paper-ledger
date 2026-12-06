## 基本信息
- **标题**: Sketch and paint: A structural–temporal aware refinement network for fine-grained crop mapping on satellite image time series
- **作者**: Wei Cui, Kaimin Sun, Yu Duan et al.
- **期刊 / 会议**: ISPRS Journal of Photogrammetry and Remote Sensing 2026
- **发表**: 2026-09-18
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.isprsjprs.2026.09.009
- **PDF**: [LOCAL_10.1016_j.isprsjprs.2026.09.009.pdf](papers/LOCAL_10.1016_j.isprsjprs.2026.09.009.pdf)
- **代码**: https://github.com/cuiwei118/STAR

## 一句话概括
受人类“先勾勒轮廓再填色细化”认知启发，提出结构-时序解耦细化网络 STAR，在多国卫星影像时间序列（SITS）精细作物分类中同时缓解类间边界模糊与类内物候异质性难题。

## 问题与动机
基于 Sentinel-2 等中分辨率卫星影像时间序列的精细作物制图在破碎农田景观中面临两大相互交织的挑战：一是播期、品种与管理差异引发的类内物候异步与相似作物时序重叠；二是小地块混合像元及深层特征扩散导致的类间边界退化与椒盐噪声。现有时空联合或常规分解网络仍难以在锐化细窄田埂边界的同时保持地块内部语义一致性。

## 方法
提出端到端顺序解耦架构 STAR，串联三个互补模块：（1）结构先验注入模块（SPI）在浅层显式提取高频几何边界线索以锚定像素级田块轮廓，抑制深层语义扩散造成的边界侵蚀；（2）解耦物候编码器（DPE）独立建模逐像素生长轨迹，降低相似物候作物间的光谱串扰并提升时序可分性；（3）空间一致性细化模块（SCR）在结构约束区域内引入局部窗口空间上下文，在不破坏边界完整性的前提下增强地块内部语义连贯性。

## 实验与结果
在法国 PASTIS（60,825 样本）、德国（35,444 样本）、南非及跨年 T31TFM-1618 四个公开 Sentinel-2 SITS 数据集上，与 UNET2D-CLSTM、FPN-CLSTM、UNET3D、UNET3Df、U-TAE、TSViT、SITSMamba、DBL 等 10 种代表方法对比。STAR 在三大主基准上均获最优：PASTIS 达 OA=84.08%、mIoU=66.60%（较次优 TSViT 提升 +0.77% OA、+1.74% mIoU）；德国集达 OA=95.93%、mIoU=87.65%（超 TSViT +2.49% mIoU）；南非集达 OA=70.99%、mIoU=54.15%（超 TSViT +2.48% OA、+2.81% mIoU）。同时计算更高效（232.76 GFLOPs，较 TSViT 降低 15.59%，端到端推理仅 66.38 s）；在 PASTIS 四区跨区域迁移中平均达 OA=78.41%、mIoU=52.27%，在 T31TFM-1618 跨年迁移（2017↔2018）中分别达 mIoU=25.19% 与 26.26%，均领先 TSViT 和 DBL。

## 贡献与局限
研究提出了“结构先验锚定—逐像素物候解耦—空间一致性细化”的新型 SITS 作物制图范式并开源代码，消融实验定量验证了 SPI 提升边界 F1（+3.11%–3.48%）、DPE 强化相似冬作物区分及 SCR 抑制内部噪声的协同收益。局限在于目前仅基于纯监督范式与单一光学多光谱模态优化，尚未融合 SAR 应对多云干扰，在无监督域自适应（跨年/跨区）及预测不确定性量化方面仍有待扩展。

---
DOI: 10.1016/j.isprsjprs.2026.09.009
