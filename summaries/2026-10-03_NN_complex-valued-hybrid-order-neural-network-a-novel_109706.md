# Complex-valued hybrid-order neural network: A novel noise-resilient solving strategy for dynamic generalized Lyapunov equation 总结

## 基本信息
- **标题**: Complex-valued hybrid-order neural network: A novel noise-resilient solving strategy for dynamic generalized Lyapunov equation
- **作者**: Qiuyue Zuo, Yuxuan Zhou, Lin Xiao 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-03
- **日期来源**: Available online 3 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109706 | 📄 [LOCAL_10.1016_j.neunet.2026.109706.pdf](papers/LOCAL_10.1016_j.neunet.2026.109706.pdf)
## 一句话概括
提出复值混合阶神经动力学求解器 CV-HBONN,直接跟踪带噪时变广义 Lyapunov 方程的解。

## 问题与动机
标准 Lyapunov 求解已有大量研究,但复值、时变与广义矩阵形式增加了计算难度。先变换成标准问题会增加矩阵运算,动态环境还需要兼顾快速收敛和外部噪声。

## 方法
在误差动力学中组合分数幂、积分和累积高幂项,分别支持有限时间收敛、抑制噪声和加速衰减;再引入非线性激活。作者直接处理复值方程,并将三类代表性 ZNN 扩展为复值对照,给出收敛和抗噪分析。

## 实验与结果
MATLAB 数值比较覆盖无噪、常数、随机与线性增长复值噪声。常数噪声下残差维持10^−3量级,随机和线性噪声下误差较对照更小;特定实验中激活模型约1秒达到稳态残差,未激活版本约3秒。

## 贡献与局限
贡献是直接复值广义方程求解及三种误差机制的统一。分析要求系数连续可微和相关矩阵逆有界,实际残差还受 ODE 求解容差影响;目前主要为构造算例,计算负担仍需自适应参数及并行方案改进。

---
DOI: 10.1016/j.neunet.2026.109706 | 📄 [LOCAL_10.1016_j.neunet.2026.109706.pdf](papers/LOCAL_10.1016_j.neunet.2026.109706.pdf)
