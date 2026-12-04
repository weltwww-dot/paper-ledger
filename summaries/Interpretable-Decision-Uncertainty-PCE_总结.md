## 基本信息
- **标题**: Interpretable attribution of decision-relevant uncertainty in AI
- **作者**: Ramón Nartallo-Kaluarachchi, Shashanka Ubaru, Małgorzata J. Zimon et al.
- **期刊 / 会议**: Nature Machine Intelligence 2026
- **发表**: 2026-12-02
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1038/s42256-026-01340-7
- **PDF**: [LOCAL_10.1038_s42256-026-01340-7.pdf](papers/LOCAL_10.1038_s42256-026-01340-7.pdf)
- **代码**: https://github.com/super-manG/pce-uncertainty-attribution

## 一句话概括
提出决策相关不确定性的可解释归因框架，识别模型的不确定性分量中哪些真正影响行动选择，以及优先消除哪些分量才能稳定决策价值。

## 问题与动机
模型预测方差大，并不意味着对应的不确定性会改变最终决策。现有聚合不确定性指标难以区分无关的整体偏移与关键的相对收益变化，因而可能误导数据采集和模型改进。

## 方法
把目标模型集成输出通过 PCA 或精确 Karhunen–Loève 模态低维参数化，在固定决策路径上对行动概率的 log ratio 拟合稀疏或 arbitrary polynomial chaos expansion。由系数解析计算 Sobol’ 指数、决策脆弱性和 value-of-information spectrum，并用留出误差及训练噪声诊断限制归因范围；输入相关时使用 surrogate Shapley effects。

## 实验与结果
在 Buchwald–Hartwig 反应、真实产率上的 Bayesian optimization 及 Anthropic hh-rlhf 的 best-of-n 选择中评测，化学任务稀疏代理的相对均方误差为 0.16，较 dense ridge 改善 3.6 倍。RLHF 奖励集成的 93% 方差集中于选择策略不敏感的近似统一偏移方向，方差谱与决策价值信息谱相关系数为 -0.93；best-of-8 策略代理的留出相对均方误差为 0.44±0.03。

## 贡献与局限
将模型方差与决策价值相关性明确分开，并结合小样本稀疏代理、负对照和 Lean 4 检查的核心保证，使不可微策略的归因可计算。归因仅覆盖代理捕获的方差及指定路径，语言模型实验尚限于 best-of-n 推理，完整策略微调和实时闭环采集收益仍需验证。

---
DOI: 10.1038/s42256-026-01340-7
