## 基本信息
- **标题**: CertDW: Toward Certified Dataset Ownership Verification via Conformal Calibration
- **作者**: Ting Qiao, Yiming Li, Jianbin Li et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-15
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1109/tpami.2026.3733501
- **PDF**: [LOCAL_10.1109_tpami.2026.3733501.pdf](papers/LOCAL_10.1109_tpami.2026.3733501.pdf)
- **代码**: https://github.com/NcepuQiaoTing/CertDW

## 一句话概括
提出首个基于共形校准的可证明数据集所有权验证框架 CertDW，为黑盒数据集水印在随机与对抗扰动下提供严格误报率上界与鲁棒性认证保证。

## 问题与动机
数据集所有权验证（DOV）通常通过向公开发布的数据集嵌入后门水印，以黑盒查询方式检测未经授权的模型盗用。然而作者实证发现，现有 DOV 方法隐含“验证过程无干扰”的脆弱假设，在测试输入遭遇随机噪声（如 CIFAR-10 上 σ=0.3 使水印成功率 WSR 暴跌 60%）或对抗扰动（如 Blended 水印在 ε=0.15 时 WSR 骤降超 80%）时极易失效，且缺乏严格的理论认证与假阳性率控制。

## 方法
CertDW 首次将共形校准（Conformal Calibration）引入闭盒数据集水印验证：定义平滑噪声下良性模型的最大类平均预测概率“主概率（PP）”以及水印样本跨 K 类保持目标预测的最小概率“水印鲁棒性（WR）”。利用剔除离群点后的 J 个良性模型构建校准集，结合 Neyman-Pearson 引理推导出高斯 ℓ₂ 与均匀噪声下的可证明认证充分条件（Theorem 1），并借助 DKW 不等式给出有限样本下高概率成立的假阳性率（FPR）严格上界（Theorem 2）。

## 实验与结果
在 GTSRB 与 CIFAR-10 数据集上，基于 BadNets、Blended-patch 与 Blended-noise 三类水印（10% 水印率、J=100 良性校准模型、M=1024 次蒙特卡洛采样、κ=0.2、α₀=0.05），与原生方法（Vanilla）及无校准变体 CertDW-V 对比。CertDW 在保持 WSR 超过 90% 且良性准确率（BA）下降不超过 2%（多数不足 1%）的前提下，在 CIFAR-10 强随机噪声下仍维持超 60% WSR，在 0.8 强度随机+对抗复合扰动下维持超 70% WSR，实测 FPR 在 GTSRB 与 CIFAR-10 上分别不超过 12% 和 6%；同时对 100 轮微调、高达 98% 的模型剪枝以及 VGG-16/19、SCNN、MobileNetV3 跨架构迁移均保持稳健，单次 PP/WR 推理仅需 3 秒/2 秒。

## 贡献与局限
本文建立了首个具备统计假阳性率上界与对抗鲁棒认证的数据集水印验证理论框架，有效补齐了现有数据集版权取证在恶意逃逸攻击下的安全短板。局限在于当前认证理论限定于 ℓ₂ 有界扰动，离线训练 J=100 个良性校准模型带来不可忽视的准备成本（单模型约 120–180 秒），最坏情况理论界偏保守，且实验目前仅覆盖图像分类任务。

---
DOI: 10.1109/tpami.2026.3733501
