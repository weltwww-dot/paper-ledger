## 基本信息
- **标题**: Visualizing and quantifying plant root distribution in soils: A CT scan and artificial intelligence approach
- **作者**: Jose F. Ruiz-Munoz, Fernando Torralbo, Ashish B. Rajurkar et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-15
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112760
- **PDF**: [OA_10.1016_j.compag.2026.112760.pdf](papers/OA_10.1016_j.compag.2026.112760.pdf)
- **代码**: https://github.com/GatorSense/soilcores3dsegmentation

## 一句话概括
本研究提出一种结合X射线CT扫描与深度学习分割的端到端根系表型分析流水线，在完整土芯中原位量化植物根系分布，通过比较UNET、DynUNet、SegResNet和UNETR四种架构并以WinRHIZO为金标准验证，实现了跨地理站点的自动化根长估算。

## 问题与动机
植物根系在锚定植株、水分与养分吸收及土壤环境交互中发挥核心作用，但准确量化原位土壤中的根系构型（RSA）仍是植物科学的关键难题。传统方法需破坏性洗根，难以捕捉三维细节；X射线CT虽可提供无损高分辨率三维可视化，但根组织与土壤之间对比度低、土壤基质空间异质性导致复杂强度分布，现有CT根系分析流程主要依赖手动或半自动后处理工具，需逐样本交互，限制了通量与可重复性。深度学习在根系分割中展现出潜力，但Vision Transformer在根系成像中的应用仍十分有限，且缺乏将多种分割架构与全自动批量性状提取流水线耦合并验证跨地理泛化能力的系统性研究。

## 方法
研究采集美国密苏里州Columbia（4个）和俄克拉荷马州Stillwater（6个）柳枝稷（Panicum virgatum）种植区的完整土芯（高300 mm、直径60 mm），使用Toshiba Aquilion CT系统在120 kV/300 mA条件下扫描，体素分辨率351×351×500 μm，生成约600×120×120的三维张量。CT体积经RAS重定向、双线性插值重采样至1.5×1.5×2.0 mm、强度裁剪至[−175, 250] HU并归一化至[0, 1]。从10个土芯中提取16个(100×120×120)体素子体积进行人工标注，用于监督训练UNET（5级编解码器，通道16–256）、DynUNet（MONAI框架，跨步卷积下采样，LeakyReLU激活）、SegResNet（残差块，4级编码器）和UNETR（12层Transformer编码器，12头注意力，隐藏维度768，96×96×16补丁输入）四种模型。所有模型采用DiceCE联合损失、AdamW优化器（学习率1×10⁻²）、批大小1训练1000次迭代，辅以随机翻转、旋转和强度偏移增强。分割后通过自定义Python算法对2D垂直截面切片执行骨架化、局部宽度估计、线段追踪和直径分箱，汇总得到单芯总根长，与WinRHIZO洗根扫描测量值比较。另设独立外部验证集：堪萨斯州Manhattan的95个土芯，其中10个用于尺度归一化参考，85个用于性能评估。

## 实验与结果
在主验证集（n=10）上，UNETR取得最强一致性：Pearson r=0.82、Spearman ρ=0.65、R²=0.64、MSE=0.32；UNET r=0.68但ρ仅0.33；DynUNet r=0.61、ρ=0.44；SegResNet最弱（r=0.44、R²=−0.12）。在独立Manhattan外部验证集（85个评估芯）上，DynUNet取得最高线性相关（r=0.71、R²=0.42、MSE=0.50），UNETR保持最高秩相关（ρ=0.63）但存在最大系统性低估（Bias=−0.36），SegResNet偏差最小（Bias=−0.07）。Bland–Altman分析显示DynUNet在Manhattan数据集上具最窄一致性界限[−1.56, 1.06]。定性比较中，UNETR在困难芯S3117上误差仅51 cm，而DynUNet误差达685 cm。模型参数量方面，UNET/DynUNet/SegResNet分别为4.8M/5.6M/4.7M，UNETR达121.0M。所有模型在外部数据集上均保持正相关，验证了流水线跨地理泛化能力。

## 贡献与局限
本研究首次将CNN与Transformer架构的系统性比较与全自动批量根系性状提取流水线耦合应用于CT土芯根系成像，实现了从完整土芯CT扫描到根长量化的端到端自动化，并通过独立地理数据集验证了跨站点泛化能力。UNETR的Transformer编码器在全局上下文建模方面表现突出，为复杂三维根系分割提供了有效方案。局限在于：训练数据仅涉及单一物种（柳枝稷）的10个土芯，对其他作物、根系构型和土壤类型的泛化性未经验证；未保留体素级独立测试集，无法报告标准分割指标（Dice、IoU）；3D到2D投影可能破坏根系连通性并引入长度估计偏差；CT分辨率限制最小可检测根径约0.5 mm，细根漏检与土壤颗粒误检的净效应不确定。

---
DOI: 10.1016/j.compag.2026.112760
