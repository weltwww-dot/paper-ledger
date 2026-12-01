## 基本信息
- **标题**: Compliance decision intelligence: An explainable clause-aware framework for automated ETSI consumer IoT security evaluation
- **作者**: Agung Mulyo Widodo, Chien-Erh Weng, Hsing-Chung Chen et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-09-12
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105159
- **PDF**: [LOCAL_10.1016_j.cose.2026.105159.pdf](papers/LOCAL_10.1016_j.cose.2026.105159.pdf)

## 一句话概括
提出面向 ETSI EN 303 645 的 Compliance Decision Intelligence 框架，将条款、实现证据、证据质量和专家评估结合，生成可追溯的物联网安全合规决策卡。

## 问题与动机
制造商证据格式不一，可能缺漏、矛盾或仅在措辞上接近条款要求，单纯文本相似度无法保证合规。传统人工审核成本高，而只输出分类标签的自动化工具难以说明依据和证据缺口。

## 方法
在训练折内建立 TF–IDF 表示和条款感知检索索引，结合余弦相似度、关键词覆盖、证据对齐及专家衍生信息构造特征，由 Random Forest 等分类器预测合规状态。CSI 与 ESI 分别诊断要求满足程度和证据充分性，决策卡汇总留出预测、依据、缺口与建议，支持专家复审。

## 实验与结果
数据集包含 17 个条款组的 67 个条款评估实例，使用重复五次的五折 StratifiedGroupKFold，确保训练测试组无重叠。完整框架平均 Macro F1 为 0.6476，去掉人工衍生评估特征后为 0.4520，而证据质量加专家评估配置为 0.6496；实验还比较 Logistic Regression、Decision Tree 和 SVM，未证明 Random Forest 在所有基线中最优。

## 贡献与局限
贡献在于将证据检索、质量诊断和决策追溯整合为条款级工作流，并用隔离预处理与分组验证控制泄漏。当前成效明显依赖专家信息，67 个实例不足以支持设备或制造商层面的泛化结论，决策卡对真实审核人员的可理解性也尚未通过用户研究验证。

---
DOI: 10.1016/j.cose.2026.105159
