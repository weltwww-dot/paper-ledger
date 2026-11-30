# MIR-CDFS: A generalizable method for polymorphic pest image classification under style shifts and limited-sample conditions 总结

## 基本信息
- **标题**: MIR-CDFS: A generalizable method for polymorphic pest image classification under style shifts and limited-sample conditions
- **作者**: Weiyue Xu、Haonan Sun、Lin Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112704
- **发表**: 2026-11-22
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112704 | 📄 [LOCAL_10.1016_j.compag.2026.112704.pdf](papers/LOCAL_10.1016_j.compag.2026.112704.pdf)
## 一句话概括
MIR-CDFS 将多尺度注意、实例—批归一化和残差门控图卷积结合，在少量目标域标注条件下改善昆虫发育阶段识别，草地贪夜蛾与家蚕5-way 5-shot准确率分别为93.15%和95.86%。

## 问题与动机
昆虫不同发育阶段形态差异大，而相邻幼虫龄期又十分相似；目标场景标注稀缺，设备、光照和背景变化会把成像风格与形态判别线索混在一起。常规迁移或小样本模型难以同时应对域偏移和细粒度差异，因此需要增强稳定形态特征并提高支持集与查询集的关系估计可靠性。

## 方法
在特征提取阶段引入 EMA 多尺度空间注意，强化轮廓、纹理和体长等形态线索；浅层通道按1:3组合实例归一化与批归一化，降低风格扰动并保留类别信息。在分类端采用残差门控图卷积 RG-GConv，融合原始节点特征和图关系传播结果。框架沿用跨域特征混合与解耦思路，以 miniImageNet 为源域，按5-way 5-shot和1-shot任务评估目标感知的小样本分类。

## 实验与结果
自建 SF-1450 包含草地贪夜蛾9种形态类别、1,450图，BM-1050 包含家蚕8类、1,050图；另用 CUB、CropDisease、AP60，分别含200类11,788图、38类54,306图、60类62,091图。5-shot 下 SF-1450、BM-1050、CropDisease 准确率分别为93.15%、95.86%、90.67%，CUB 为80.73%，未参与辅助训练的 AP60 为53.36%。四个主要目标集平均准确率90.10%，较 Meta-FDMixup 提高3.19个百分点；1-shot平均为71.03%，提高4.67个百分点。模型参数5.47 M、大小20.86 MB，所测推理吞吐为1,534.48 FPS。

## 贡献与局限
贡献在于协调形态增强、浅层风格抑制和分类关系传播，在较小模型开销下改善多个目标域表现，并在独立 AP60 上提供补充证据。该方法仍使用少量目标域标注，主要结论属于 target-aware 设置，不能当作严格 source-only 泛化；线性特征混合难以充分模拟强光照、遮挡和复杂纹理。固定 IN/BN 分配缺少自适应性，单样本下关系估计对个体差异敏感，跨尺度和杂乱背景鲁棒性仍不足。

---
DOI: 10.1016/j.compag.2026.112704 | 📄 [LOCAL_10.1016_j.compag.2026.112704.pdf](papers/LOCAL_10.1016_j.compag.2026.112704.pdf)
