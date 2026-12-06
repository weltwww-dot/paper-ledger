## 基本信息
- **标题**: LLMs Know What Looks Good: Test-Time Adaptation for NR-IQA
- **作者**: Ambreen Bashir, Vinit Jakhetiya, Badri N. Subudhi et al.
- **期刊 / 会议**: IEEE Transactions on Artificial Intelligence 2026
- **发表**: 2026-09-09
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tai.2026.3732276
- **PDF**: [LOCAL_10.1109_tai.2026.3732276.pdf](papers/LOCAL_10.1109_tai.2026.3732276.pdf)

## 一句话概括
利用冻结多模态大模型的相对画质排序引导批内分组对比损失，提出面向无参考图像质量评估的测试时自适应框架 LLM-TTA。

## 问题与动机
无参考图像质量评估（NR-IQA）模型在面对未见失真类型或 AI 生成图像等分布偏移时性能急剧下降。现有 NR-IQA 测试时自适应方法（如 TTA-IQA、FA-TTA-IQA）依赖基础模型自身的初始预测将测试批划分为高低质量组进行对比更新，但在强域偏移下基础模型预测本身不可靠，会导致分组噪声与适应不稳定。

## 方法
作者提出 LLM-TTA 框架：利用冻结的预训练多模态大语言模型（无需微调 LLM 也无需测试标签），以简洁单刺激提示词（如“The quality of the image is.”）提取 good/poor 词元 logits 的 softmax 比值作为相对质量排序信号，将批内前 25% 与后 25% 图像划分为语义一致的高质量组与低质量组；随后仅通过组对比损失（Group Contrastive Loss）反向传播更新底层 NR-IQA 模型特征提取器的归一化层参数，从而把对比监督质量从退化的基础模型预测中解耦出来。

## 实验与结果
在 3 个自然图像数据集（KonIQ-10k、LIVE、PIPAL）和 3 个 AI 生成图像数据集（AGIQA-3k、PKU-AGIQA-4k、AIGCIQA）上，结合 TReS、MUSIQ、MetaIQA、UIQA 四类 NR-IQA 骨干与 Qwen、InternLM、DeepSeek、LLaMA、LLaVA 五种多模态 LLM 开展评估。以 Qwen 引导时，LLM-TTA 在自然数据集上平均 PLCC 较单独 Qwen、TTA-IQA 和 FA-TTA-IQA 分别提升 13.52%、9.77% 和 7.85%，在 AI 生成数据集上分别提升 19.73%、13.87% 和 16.26%（如 TReS 在自然/AIGC 上的平均 SRCC 分别由基线 0.5249/0.3696 升至 0.6451/0.5169）；统计分析显示 LLM 聚类准确率与适配增益强正相关（Spearman ρ=0.868、Pearson r=0.804），且 LIVE 上 MetaIQA 适配阶段总算力/时延为 42.9 TFLOPs / 134.00 s（低于 TTA-IQA 的 52.6 TFLOPs / 458.97 s），但需额外一次性 LLM 评分开销（1.62 TFLOPs / 447.72 s）。

## 贡献与局限
该研究巧妙扬长避短，利用多模态 LLM 强于相对感知排序而弱于绝对分值校准的特性为轻量 NR-IQA 模型提供稳健的测试时对比监督，在自然失真与 AIGC 跨域场景均取得显著增益。局限在于适配上限受基础模型表征能力制约（如 LIVE 上 MUSIQ 适配后 SRCC 0.4552 仍低于单独 Qwen 的 0.6667）、对批内画质方差敏感（KonIQ-10k 低方差批 SRCC 由 0.6819 骤降至 0.1789）、易受 LLM 正向打分偏差影响，且一次性 LLM 推理开销使其更适合离线或批处理而非低时延实时部署。

---
DOI: 10.1109/tai.2026.3732276
