## 基本信息
- **标题**: Learning neuro-symbolic convergent term rewriting systems
- **作者**: Flavio Petruzzellis, Alberto Testolin, Alessandro Sperduti
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-09-09
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104622
- **PDF**: [OA_10.1016_j.artint.2026.104622.pdf](papers/OA_10.1016_j.artint.2026.104622.pdf)

## 一句话概括
提出受收敛项重写算法启发的 NRS 与 FastNRS，使神经模型通过局部选择、求解和替换迭代化简公式，并泛化到更深、更长的表达式。

## 问题与动机
普通神经模型容易拟合训练分布，却难以把已学局部规则系统应用到更复杂的组合结构。经典符号算法具备清晰执行结构，但需要人工编写规则和程序，因此本文用项重写作为检验神经系统算法学习能力的受控框架。

## 方法
模型将任务拆成 Selector、Solver 和 Combiner：定位可化简子式、学习局部重写映射，再把结果写回原式，反复执行直至终止。Selector 使用 label-based positional encodings 与局部 self-attention 改善长度泛化；FastNRS 将选择改为 token 级分割，一次定位多个叶子子式并行处理，从而降低串行解码和替换成本。

## 实验与结果
在 Logic、ListOps、Arithmetic、Algebra 四类任务上分别进行单域及多域训练，每个测试嵌套层级含 100 个公式，并对比 NDR、GPT-4 系列基线及 o1-preview。多域 FastNRS 的 Selector 约 7000 次迭代收敛，共同测试集累计推理时间为 3 分 42 秒，而 NRS 为 39920 次迭代和 51 小时 48 分 7 秒；NRS 在最复杂分布外公式上的准确性仍优于 o1-preview。

## 贡献与局限
贡献是将重写执行结构转化为可训练的模块化神经架构，并通过并行分割实现显著效率提升，同时展示单一模型跨多个重写域的泛化。当前方法限于局部子串上的序列重写，执行模板仍由人设计，不能据此认为模型已经自主发现重写算法或获得形式化正确性保证。

---
DOI: 10.1016/j.artint.2026.104622
