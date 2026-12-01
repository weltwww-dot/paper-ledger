## 基本信息
- **标题**: ITEACH-Net: Inverted teacher-student search network for emotion recognition in conversation
- **作者**: Haiyang Sun, Zheng Lian, Chenglong Wang et al.
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-10-16
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104643
- **PDF**: [OA_10.1016_j.artint.2026.104643.pdf](papers/OA_10.1016_j.artint.2026.104643.pdf)
- **代码**: https://github.com/Shy-98/ITEACH-Net

## 一句话概括
提出 ITEACH-Net，以情绪上下文变化编码和反转师生学习提升会话情绪识别在随机模态缺失下的鲁棒性，并用固定权重跨缺失率评测实际适应能力。

## 问题与动机
会话情绪具有局部稳定性和随时间演化的规律，通用上下文模型未充分利用这些任务先验。现实中语音、图像或文本特征可能随机缺失，而为每个缺失率分别训练模型的常用评测，难以反映同一个模型面对动态缺失时的表现。

## 方法
ECCE 从局部与全局角度编码情绪稳定片段及其上下文变化，ITS 则让处理完整数据的较简单教师指导处理缺失数据的更强学生。学生利用 Neural Architecture Search 选择编码操作，并以情绪任务损失和多层隐藏特征距离联合训练，使教师知识成为指导而非把缺失模态重构作为唯一目标。

## 实验与结果
在 IEMOCAP 四分类、六分类及 CMU-MOSI、CMU-MOSEI 上，对比 AE、CRA、MMIN、GCNet，并同时报告分别训练的 IME 与固定权重跨缺失率的 UME。IME 下，相比 GCNet，四类 IEMOCAP、六类 IEMOCAP 和 MOSI 的平均 WAF 分别提高 0.52、1.38、0.17 个百分点，MOSEI 则低 0.19 个百分点；70% 缺失时，两个 IEMOCAP 任务分别提高 2.46 和 2.48 个百分点。

## 贡献与局限
贡献是面向会话情绪规律的 ECCE，以及让缺失数据学生拥有更强编码能力的反转师生结构，同时推动统一模型跨缺失率评测。现有实验主要使用受控随机缺失，真实故障模式和仅依赖历史信息的实时情绪识别仍需研究，UME 下如何选择最有效的缺失率训练策略也尚未解决。

---
DOI: 10.1016/j.artint.2026.104643
