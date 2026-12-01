## 基本信息
- **标题**: Dual-level knowledge distillation and gradient projection aided incremental update approach for evolvable intrusion detection system
- **作者**: Yuanyi Ma, Dong Jin, Shuangwu Chen et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-16
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105207
- **PDF**: [LOCAL_10.1016_j.cose.2026.105207.pdf](papers/LOCAL_10.1016_j.cose.2026.105207.pdf)

## 一句话概括
提出可演进入侵检测系统 EIDS，以双层知识蒸馏和梯度投影增量吸收新攻击，同时保留已知类别与未知攻击识别能力。

## 问题与动机
只把新攻击标成未知无法支持针对性处置，而每次全量重训练又需要大量历史样本和计算。少量历史样本的增量更新易发生灾难性遗忘，损害既有分类边界与后续未知攻击检测。

## 方法
系统同时维护已知攻击分类与基于重构偏差的未知识别，并让未知识别检查所有输入，避免被第一阶段误判为良性的攻击绕过。KDGP 对输出和潜在表示实施蒸馏，再把梯度投影到层输入特征的近似零空间，联合约束端到端输出与逐层映射。

## 实验与结果
在 CSE-CIC-IDS2018 与 CICIoT2023 上，对比 BFSNID、SELID、INSOMNIA、ExBCIL、UNLEARN、OWAD 和 iCaRL+；综合比较中 KDGP 的 Macro-F1 为 71.40%、81.15%，iCaRL+ 为 68.55%、78.76%。已知分类准确率下降为 3.88%、4.21%，但稀有类仍困难，CSE-CIC-IDS2018 的 Web Attack 精确率仅 0.008，召回为 0.951。

## 贡献与局限
研究把未知发现与持续类别扩展结合，并通过蒸馏及逐层梯度约束减轻遗忘。高总体准确率不能掩盖少数类误报，新发现攻击的确认和标注仍需要外部支持。更新成本依赖历史采样比例，论文同采样率表格中 KDGP 用时高于重训练，节省主要依赖减少参与更新的历史数据。

---
DOI: 10.1016/j.cose.2026.105207
