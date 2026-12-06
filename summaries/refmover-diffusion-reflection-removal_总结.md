## 基本信息
- **标题**: <i>RefMover:</i> Diffusion-Based Single Image Reflection Removal With Language and Region Guidance
- **作者**: Zifeng Wang, Yuchen Hong, Tianyi Xu et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-07
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3731103
- **PDF**: [LOCAL_10.1109_tpami.2026.3731103.pdf](papers/LOCAL_10.1109_tpami.2026.3731103.pdf)

## 一句话概括
提出融合负向文本提示与区域掩码引导的扩散式单图去反光框架 RefMover，并构建真实反光数据集 COMRR 以弥合语义-空间与合成-真实鸿沟。

## 问题与动机
基于 8-bit sRGB 的单图像去反光（SIRR）高度病态，现有判别式或扩散式方法普遍受困于三大问题：缺乏细粒度交互控制导致语义-空间鸿沟、含反光输入直接作为条件造成“受污染条件”退化，以及合成训练数据与真实复杂反射分布不匹配。即使引入语义引导（如前作 L-DiffER），其双分支 ControlNet 架构仍计算冗重且容易在强反射区域产生伪影。

## 方法
RefMover 将双分支 ControlNet 精简为基于 Stable Diffusion 2.1（约 8.6 亿参数）改造的 9 通道拼接单 U-Net，结合 v-prediction 与 Zero Terminal SNR 提升动态范围保真度。针对条件污染，在 3 步 DPM-Solver++ 采样的中间步骤引入离散条件细化（DCR）更新条件潜变量，并外接零初始化的残差细化模块（RRM）恢复高频细节；针对可控交互，设计基于双无分类器引导的纯负向反射文本提示，以及基于随机掩码训练与 Differential Diffusion 潜空间融合的区域引导机制。同时采集 10,243 张真实纯反光图像构成 COMRR 数据集（含 30,729 组半合成场景、201 对对齐测试集 COMRR-Q 及 104 张复杂实拍集 COMRR-V）。

## 实验与结果
在跨越 SIR²（500 张）、REAL（20 张）、NATURE（20 张）与 COMRR-Q（201 张）共计 741 张真实测试图上，与 SZ23、DSRNet、ZF24、DSIT、RDNet、L-DiffER 等 9 种基线（含在本文训练集上微调的版本）对比 6 项全参考与无参考指标。RefMover 在 741 张图像加权平均上全面夺得全部 6 项指标第一：PSNR 达 27.45 dB（较次优 RDNet 的 25.17 dB 提升 2.28 dB，较 L-DiffER 提升 3.50 dB）、SSIM 0.9059、LPIPS 0.0702、CLIPIQA 0.4821、MANIQA 0.3809、MUSIQ 62.81；即便移除全部文本与空间引导（W/o T.&SG.），其 PSNR 仍达 25.98 dB、LPIPS 0.082，仍在 6 项指标中的 5 项超越所有对比基线。

## 贡献与局限
本文构建了高效可控的多指令扩散去反光架构及高质量真实反射基准 COMRR，在保真度、感知质量与用户交互精准度上均显著领先现有方法。局限在于当透射层与反射层包含高度相似的语义内容时，模型仍可能误判图层归属；此外粗粒度交互掩码在复杂边界处仍需结合更精细的边缘分割工具以进一步提升精度。

---
DOI: 10.1109/tpami.2026.3731103
