## 基本信息
- **标题**: Actively Learning Task Constraints From Feasible and Failed Demonstrations
- **作者**: Baiyu Peng, Aude Billard
- **期刊 / 会议**: IEEE Transactions on Artificial Intelligence 2026
- **发表**: 2026-09-07
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tai.2026.3731354
- **PDF**: [LOCAL_10.1109_tai.2026.3731354.pdf](papers/LOCAL_10.1109_tai.2026.3731354.pdf)
- **代码**: https://github.com/epfl-lasa/Actively_Learning_Constraints_from_Failed_Demonstrations

## 一句话概括
提出多实例约束学习（MICL）与主动轨迹查询框架，无需已知奖励函数即可联合利用可行与失败示教恢复机器人任务约束。

## 问题与动机
安全机器人控制常面临难以显式解析建模的未知非线性或偏好类约束。现有逆约束强化学习（ICRL）和逆最优控制（IOC）方法通常假设已知任务奖励函数、仅从固定静态数据集中的近似最优可行示教推断约束，既丢弃了数据采集中自然产生且富含违约信息的失败轨迹，也缺乏通过主动交互持续精化约束边界的机制。

## 方法
作者提出多实例约束学习（MICL），将可行示教与失败示教分别建模为带包级（轨迹级）可行性标签的状态包：可行轨迹内所有状态均可行，而失败轨迹至少包含一个不可行状态；通过约束网络预测状态级可行性，并经光滑 log-sum-exp（LSE）多实例池化层聚合为轨迹级可行性概率进行端到端优化，且在理论上有界地将轨迹级误判率关联至状态级不可行识别误差。在此基础上构建主动约束学习闭环：使用由当前约束网络调制的动力系统（DS）或强化学习策略合成候选轨迹，依据融合不确定性（Monte Carlo Dropout、温度缩放熵 TS-entropy 或 BALD 互信息）与 k 近邻多样性的评分挑选最具信息量的轨迹交由专家进行轨迹级可行性标注并迭代更新模型。

## 实验与结果
在 2-D Reaching、GlassAvoid、SphereSpeed、6 维位姿 SurfacePose 与 18 维 Blocked HalfCheetah 五个仿真任务上与 BC、MECL2、Constraint Transformer（CT）及解耦变体 DCT 对比（10 次独立运行）。固定示教设定下，MICL 在除 SurfacePose 外的全部任务上取得最高约束 IoU（SurfacePose 上 MICL 与 DCT 中位 IoU 几乎持平，分别为 0.8225 与 0.8228，下游违约率中位数为 0.0549 与 0.0359），在高维任务上取得最低或次低违约率。主动学习设定下（14 次独立运行），三类主动查询策略在 2-D Reaching 与 GlassAvoid 上均显著优于随机查询，GlassAvoid 中 Dropout/TS-entropy/BALD 的 IoU 相对标准差仅 2.95%/3.75%/4.53%（随机查询达 15.68%），且在低至中等标注噪声下保持较强鲁棒性，但在 10%–20% 高误标率下会出现平台期。

## 贡献与局限
该研究打破了传统约束学习依赖已知奖励与静态可行数据的局限，通过多实例池化与不确定性—多样性主动查询实现了从弱监督轨迹级反馈中高效恢复高维任务约束并给出状态级可学习性理论界。局限在于全部验证均在仿真环境完成，尚未部署至真实物理机器人并引入真实人类专家反馈，且当初始约束网络极不准确时基于当前策略生成的候选查询轨迹池可能可靠性不足。

---
DOI: 10.1109/tai.2026.3731354
