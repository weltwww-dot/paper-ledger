## 基本信息
- **标题**: SAF-CropNet: Spatially adaptive fusion of SAR and optical imagery for semantic segmentation in operational cropland mapping across regions
- **作者**: Minghui Chang, Shuaifeng Peng, Tao Xu et al.
- **期刊 / 会议**: ISPRS Journal of Photogrammetry and Remote Sensing 2026
- **发表**: 2026-09-17
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.isprsjprs.2026.08.029
- **PDF**: [LOCAL_10.1016_j.isprsjprs.2026.08.029.pdf](papers/LOCAL_10.1016_j.isprsjprs.2026.08.029.pdf)
- **代码**: https://github.com/xixi-Jiang/SAF-CropNet

## 一句话概括
提出轻量级空间自适应 SAR-光学融合语义分割网络 SAF-CropNet 及跨中德法七区的多源耕地基准数据集 MFCS，在保持低计算开销的同时显著提升异质农业景观耕地提取精度与小样本跨域适应能力。

## 问题与动机
光学与合成孔径雷达（SAR）遥感影像在耕地提取中具有互补优势，但两类模态在云雾遮挡、相干斑噪声、水体/居民区混杂以及破碎小农地块与大型机械化农田等不同场景下的局部有效贡献存在显著空间变化。现有直接通道拼接或静态融合方法难以抑制局部失效模态的误差传播，且多数研究缺乏严格的空间分块验证及跨区域、跨传感器泛化评测。

## 方法
构建 SAF-CropNet 架构：先经双分支编码器分别提取 SAR 结构特征与光学光谱-纹理特征；再通过成对互逆跨模态选择调制器（PRISM）进行高低频分解与差分/乘积交互，兼顾地块内部连续性与边缘细节；继而利用单向反对角扫描的上下文状态空间建模模块（CSSM）以线性复杂度捕获长距离地块组织上下文；最后由空间自适应融合头逐像素估计 SAR、光学与上下文三分支贡献权重并完成轻量解码，同时配套分层小样本目标域微调策略应对跨区分布偏移。

## 实验与结果
在新建覆盖中国、德国、法国 7 个典型农业区、集成 GF-1/GF-3（4 m）与 Sentinel-1/2（10 m）影像的 MFCS 基准上，与 RF、HGB 及 ResUNet、Early/Late-Fusion U-Net、Attention U-Net、DeepLabV3+-Light、UNetFormer、FTransUNet、SegMamba、FusionMamba 等 12 个基线对比。区内五折交叉验证下，SAF-CropNet 取得最优平均 F1=0.8550±0.0577、mIoU=0.8068±0.0531、OA=0.9140±0.0386（优于最强基线 Attention U-Net 约 0.0108 F1，远高于 RF 0.6309 与 HGB 0.6329），同时仅含 3.38 M 参数与 6.21 GFLOPs（256×256 输入，吞吐 194.01 patches/s）。留一区跨区域迁移中，分层小样本微调将平均 F1 从零样本的 0.4986 提升至 0.7698；但在跨洲（中国↔欧洲零样本 F1 为 0.5068/0.4115）与跨传感器（GF1/3→S1/2 F1=0.1197，反向 0.3521）复合域偏移下零样本精度明显下降。

## 贡献与局限
该工作开源了跨国多源 SAR-光学耕地分割基准 MFCS 与轻量高效架构 SAF-CropNet，证明了空间自适应权重与状态空间长程建模在异质耕地制图中的精度-效率平衡优势。局限在于面对传感器特性、空间分辨率、景观结构与标签规范叠加的严重复合域偏移时零样本迁移能力仍受限，且在推理期遭遇双模态联合噪声（F1 降至 0.4008）或单模态完全缺失（去光学 0.3390、去 SAR 0.2165）时会出现明显漏检。

---
DOI: 10.1016/j.isprsjprs.2026.08.029
