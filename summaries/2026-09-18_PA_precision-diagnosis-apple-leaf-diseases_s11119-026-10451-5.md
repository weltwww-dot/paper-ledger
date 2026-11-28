# Precision Diagnosis of Apple Leaf Diseases Across Infection Stages via Web-Based Analysis 总结

## 基本信息
- **标题**: Precision Diagnosis of Apple Leaf Diseases Across Infection Stages via Web-Based Analysis
- **作者**: Kangrui Han、Hao Cai、Kari Peter 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号144
- **发表**: 2026-09-18
- **日期来源**: 出版社正式 PDF Published online，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10451-5 | 📄 [PA_2026_precision-diagnosis-apple-leaf-diseases_s11119-026-10451-5.pdf](papers/PA_2026_precision-diagnosis-apple-leaf-diseases_s11119-026-10451-5.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
本文构建了真实果园苹果叶部病害数据集 PA-ALeaf，并提出结合 SAM 叶片分割与多头自注意力改进 YOLOv8（YOLOv8-MHSA）的两阶段交互式 Web 诊断系统，实现了复杂果园背景下的微小病斑检测、感病面积比估算与病害严重度分级。

## 问题与动机
苹果叶部病害（如雪松苹果锈病、蛙眼叶斑病、黑星病和褐斑病）直接影响树体光合作用与果实产量，但现有深度学习病害数据集多采集于实验室单一背景，难以适应真实果园中的复杂光照、枝叶重叠与杂乱背景；同时，田间早期病斑尺寸微小、分布密集且黑星病与褐斑病等暗色圆斑形态高度相似，单一目标检测模型难以兼顾微小目标检出与单叶级严重度量化评估。

## 方法
作者提出“前端交互分割 + 后端精细检测与严重度量化”的多阶段诊断框架。首先部署基于 SA-1B 预训练权重（ViT-L 骨干）的 Segment Anything Model（SAM），允许用户通过点/框提示从杂乱果园照片中精确剥离目标叶片并获取叶片总像素面积；其次构建两款引入多头自注意力机制（MHSA）的 YOLOv8 检测器变体——YOLOv8-MHSA_b（在骨干网络 SPPF 模块后嵌入 MHSA）与 YOLOv8-MHSA_b_h（在骨干 SPPF 及颈部-检测头接口处双重嵌入 MHSA），以增强全局上下文建模与密集小病斑区分能力；随后将预测病斑边界框面积之和除以 SAM 掩码叶片面积计算感病率，并参照 Horsfall-Barratt 标度映射为轻度（<8%）、中度（8%–20%）和重度（>20%）三个等级，集成于 Python 后端交互式 Web 平台，自动输出可视化标注结果、防治建议与可下载 PDF 诊断报告。

## 实验与结果
研究于 2024 年仲夏至初秋在美国宾夕法尼亚州立大学水果研究与推广中心（FREC，Biglerville）使用手机采集构建真实果园数据集 PA-ALeaf，包含 2,297 张图像与 15,758 个病斑/叶片边界框实例，覆盖 5 个类别：雪松苹果锈病（971 图/4,887 实例）、蛙眼叶斑病（590 图/2,387 实例）、苹果黑星病（256 图/1,071 实例）、苹果褐斑病（646 图/6,840 实例）及健康叶片（318 图/573 实例）。按图像级 7:2:1 随机划分训练、验证（466 图）和测试集（226 图），训练集经 ±15° 旋转与 640×640 缩放 3 倍增强至 4,815 张并训练 100 轮。在 PA-ALeaf 验证集上，YOLOv8-MHSA_b_h 取得最高精确率（60.5%）、mAP50（56.3%）和 F1-conf（56.0%，原版 YOLOv8 分别为 55.1%、54.8%、55.0%），且峰值显存占用最低（2.44 GB，对比 YOLOv7 的 7.41 GB）；YOLOv8-MHSA_b 在 YOLOv8 变体中取得最高 mAP50–95（31.1%）。在 PA-ALeaf 测试集上，YOLOv8-MHSA_b_h 综合领先，达到 mAP50 62.3%、mAP50–95 35.1%、精确率 59.5%、召回率 59.8% 和 F1 58.0%（原版 YOLOv8 为 mAP50 56.5%、mAP50–95 32.8%）。在 52 张未标注真实果园图像（经 SAM 分割）盲测中，YOLOv8-MHSA_b 检出实例最多（362 个，正确 339 个，单图推理 12.28 ms），YOLOv8-MHSA_b_h 检出 349 个（正确 322 个，12.38 ms/图）。

## 贡献与局限
本文贡献了一个贴近真实果园场景的细粒度苹果叶部病害数据集 PA-ALeaf，验证了 SAM 零样本叶片隔离与 YOLOv8-MHSA 联合架构在轻显存开销下对密集小病斑的检测增益，并交付了面向果农的端到端 Web 诊断原型系统。其局限在于：整体验证精度提升幅度仍较有限；在发病后期极端密集杂乱小斑及光照变化下区分黑星病与褐斑病等相似暗色病斑时仍存在误检与漏检；以边界框面积之和近似病斑像素面积会高估实际感病率，仅可作为田间实用近似指标而非严格植物病理学分级；此外数据集按单张图像随机划分可能残留同树/同批次相关性，未来需引入按植株或采样批次分组划分并结合病斑级像素分割。

---
DOI: 10.1007/s11119-026-10451-5 | 📄 [PA_2026_precision-diagnosis-apple-leaf-diseases_s11119-026-10451-5.pdf](papers/PA_2026_precision-diagnosis-apple-leaf-diseases_s11119-026-10451-5.pdf)
