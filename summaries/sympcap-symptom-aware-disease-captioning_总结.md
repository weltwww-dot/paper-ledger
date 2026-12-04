## 基本信息
- **标题**: SympCap: Parameter-efficient crop disease image captioning with symptom-aware domain knowledge
- **作者**: Xuechen Li, Lang Qiao, Junxiong Zhou et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-01
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112756
- **PDF**: [LOCAL_10.1016_j.compag.2026.112756.pdf](papers/LOCAL_10.1016_j.compag.2026.112756.pdf)

## 一句话概括
提出 SympCap，以显式症状知识和参数高效适配生成作物病害图像描述，使输出从粗粒度类别扩展为更符合农学术语的症状说明。

## 问题与动机
病害分类标签不足以说明病斑形态、组织变化和症状组合，通用视觉语言模型容易生成泛化描述或专业术语不准确的文本。农业场景的标注与算力有限，也难以承担大型模型全参数微调。

## 方法
先训练基于 ResNet-18 的多标签 Micro Symptom Classifier，将图像转成 52 类症状概率，并用 Top-3 症状检索整理后的症状定义构造文本提示。描述训练时冻结 MiCo、CLIP 和 T5，仅更新 Cross-Attention Knowledge Adapter 及融合层，将完整症状概率向量、图像嵌入与提示文本状态融合后交由 T5 解码。

## 实验与结果
CropSym 来自 AgriLLaVA 病害子集，含 4,312 张训练图和 1,078 张测试图；SympCap 训练约 8M 参数、峰值显存 1.2 GB，CIDEr 为 35.45，高于 BLIP_Base 的 21.70 和 ClipCap 的 24.88。移除 MiCo 症状信息后 CIDEr 降至 7.08，禁用 CLIP 交叉注意力后降至 26.57；在 100 张测试图、两位专家的盲评中，其平均总体分为 4.21，高于两条基线的 3.64 和 3.33。

## 贡献与局限
研究把症状概率与症状定义作为连续特征和文本提示两路注入，展示了领域知识与轻量适配协同改善病害描述的效果。MiCo 只预测图像级闭集症状，无法定位具体病斑且错误会传递到生成端；目前仅在 CropSym 和小规模专家评价中验证，跨数据集鲁棒性与实际田间效用仍待检验。

---
DOI: 10.1016/j.compag.2026.112756
