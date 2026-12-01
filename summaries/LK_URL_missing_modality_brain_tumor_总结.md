## 基本信息
- **标题**: Latent knowledge-driven unified representation learning for brain tumor segmentation with missing modalities
- **作者**: Mengyi Ju, Shuiping Gou, Jingchen Jing et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-01
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109695
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109695.pdf](papers/LOCAL_10.1016_j.neunet.2026.109695.pdf)
- **代码**: https://github.com/joey-AI-medical-learning/LK-URL

## 一句话概括
提出 LK-URL，通过自适应模态交互和内部完整模态知识协同，在 MRI 序列缺失时学习统一的肿瘤表示，实现稳健的胶质瘤分割。

## 问题与动机
临床 MRI 常因扫描协议、运动伪影或造影剂限制而缺少部分序列，依赖完整输入的分割模型因而容易失效。生成缺失模态可能引入合成误差，外部教师蒸馏增加训练复杂度，而直接潜空间融合又难充分利用完整模态的结构先验。

## 方法
各模态由独立 U-Net 编码器提取特征，DAUIM 以全局上下文和局部细节双路径分别建模模态内与模态间交互，缺失序列通过固定顺序的零掩码表示。LKCL 在训练中引入共享辅助解码器，以完整模态信息提供内部结构监督，并在特征及预测层面约束完整与不完整表示的一致性。辅助解码器仅用于训练，推理依靠主分割分支完成可用模态的融合。

## 实验与结果
仅以 UCSF-PDGM 的 346 例训练，在 149 例内部测试、去除重叠病例后的 994 例 BraTS2023 和 97 例 CSU-XYG 上评估全部 15 种非空模态组合，比较 mmFormer、M2FTrans、MMMViT 和 MST-KDNet。内部测试的平均 WT、TC、ET Dice 分别为 89.49%、78.05%、72.51%，BraTS2023 上为 86.38%、75.72%、67.54%。内部 ET Dice 仍低于 MMMViT 1.49 个百分点，而 WT 和 TC 分别高出 8.29、7.74 个百分点。

## 贡献与局限
DAUIM 将肿瘤边界细节与跨模态上下文共同纳入统一交互，LKCL 则通过内部辅助监督传递完整模态的潜在结构知识。跨组合和跨中心实验支持其整体分割收益，但增强肿瘤仍较依赖 T1ce，其他序列无法完全补偿该模态缺失。训练中的均匀随机缺失也没有显式反映真实临床缺失分布，外部中心分布差异仍会影响效果。

---
DOI: 10.1016/j.neunet.2026.109695
