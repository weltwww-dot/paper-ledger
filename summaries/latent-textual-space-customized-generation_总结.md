## 基本信息
- **标题**: Latent Textual Space: Pivot for Scaling Customized Text-to-Image and Video Generation
- **作者**: Jian Jin, Zhenbo Yu, Yang Shen et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-01
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3729919
- **PDF**: [LOCAL_10.1109_tpami.2026.3729919.pdf](papers/LOCAL_10.1109_tpami.2026.3729919.pdf)
- **代码**: https://jinjianrick.github.io/LTS/

## 一句话概括
发现文本编码器与线性投影后的潜在文本空间（LTS）是多概念定制生成的理想枢纽，提出单概念编码与即插即用融合管线LATEXBLEND-I/G/V实现图像、布局与视频的高效扩展。

## 问题与动机
将定制化生成从单概念扩展至多概念面临严峻的质量与效率困境：联合微调方法随概念数量增长遭遇组合爆炸，而推理期浅层合并会引发严重去噪偏离、概念遗漏与布局退化，深层多分支潜变量合并又会带来高昂推理计算开销。

## 方法
作为CVPR 2025 Highlight工作的扩展，作者系统论证位于文本编码器与线性投影层之后的潜在文本空间（LTS）兼具概念信息充裕、抑制去噪偏离与合并轻量三大优势。微调阶段采用基础流与锚点引导上下文学习（AGCL）将单个概念独立编码为紧凑LTS特征并存入概念库，微调成本仅随概念数线性增长；推理阶段无需再训练即可针对三类任务执行LTS概念融合：LATEXBLEND-I借助文本潜变量替换、融合引导与空间感知潜变量路由（SALR）完成定制文生图；LATEXBLEND-G引入局部校正交叉注意力与动态聚合器实现区域可控文生图；LATEXBLEND-V通过两阶段注入策略直接复用T2I概念表征完成膨胀式文生视频，并初步验证对MM-DiT（Flux）架构的适用性。

## 实验与结果
在38个跨品类定制主体上，分别与Cones 2、Mix-of-Show、MuDI、OMG、3DIS、MS-Diffusion以及DreamVideo、DisenStudio、MotionBooth对比，辅以人工评价。布局可控文生图（LATEXBLEND-G）在5/6/7概念下均居概念保真度榜首，如7概念时S^T_CLIP达0.4055、R^T_CLIP达0.2939、R^I_CLIP达0.7263、R_DINO达0.5354（显著高于次优3DIS的0.4609和MS-Diffusion的0.4194）；定制文生视频（LATEXBLEND-V）在1/2/3概念下均取得最高文本对齐与DINO主体保真度，其中3概念时S^T_CLIP=0.3805、S^I_CLIP=0.7152、S_DINO=0.5248（高于DisenStudio的0.5085与MotionBooth的0.4656），时序一致性达0.9662与最优基线相当。

## 贡献与局限
确立了潜在文本空间（LTS）作为跨T2I、布局T2I与T2V多概念定制生成的统一紧凑表征枢纽，以线性微调复杂度与免重训即插即用融合大幅提升了多主体生成保真度与推理效率。局限在于同类多主体并存时易受预训练模型空间重叠影响出现身份混叠；针对材质、艺术风格等抽象概念定制仍存在内容泄漏；且受限于底层预训练模型组合容量（经验上限为T2I约6–7概念、布局T2I约8–9概念、T2V约4概念），膨胀式T2V帧间连贯性亦受限于骨干本身。

---
DOI: 10.1109/tpami.2026.3729919
