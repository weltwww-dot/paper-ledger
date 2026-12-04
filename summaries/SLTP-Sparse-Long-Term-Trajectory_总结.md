## 基本信息
- **标题**: Long-term Trajectory Prediction Method Based on Diffusion Attention Model in Sparse Data
- **作者**: Meng Xi, Neng Fan, Zhen Li et al.
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-11-25
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104662
- **PDF**: [LOCAL_10.1016_j.artint.2026.104662.pdf](papers/LOCAL_10.1016_j.artint.2026.104662.pdf)

## 一句话概括
提出 SLTP，以轨迹补全、终点预测和终点引导的扩散生成串联解决稀疏观测下的长时轨迹预测。

## 问题与动机
低采样率使历史运动意图难以辨识，直接多步外推又会累积误差。仅做轨迹补全或目的地估计，都不足以同时保障长时路径的细节与整体方向。

## 方法
先用混合注意力图神经网络与带初始化器的扩散模型恢复伪稠密历史轨迹，再通过 Temporal-Social Encoder 和 Endpoint Detector 估计终点。最后以补全历史和终点为条件生成未来轨迹，并让恢复与预测阶段共享部分扩散参数，以传递运动知识、减少冗余；轨迹平滑损失进一步约束不合理转角。

## 实验与结果
在 NBA SportVU 和 ETH-UCY 上，对比 LED、MID、MoFlow、MS-TIP 等，采用 best-of-K 的 ADE/FDE 评价。1/2 随机稀疏采样时，NBA 平均 ADE/FDE 为 0.583/0.804，MS-TIP 为 0.606/0.837；ETH-UCY 的 3.2 秒观测、4.8 秒预测设置下为 0.214/0.332，2 秒观测、6 秒预测设置下为 0.310/0.513。

## 贡献与局限
把稀疏轨迹恢复、终点锚定和共享参数的扩散预测统一起来，改善随机缺帧条件下的长时预测。验证仅涉及行人与篮球运动员，持续遮挡等结构化缺失、突发转向及错误终点引导仍可能导致失效，且 best-of-K 指标不代表各候选轨迹的概率已校准。

---
DOI: 10.1016/j.artint.2026.104662
