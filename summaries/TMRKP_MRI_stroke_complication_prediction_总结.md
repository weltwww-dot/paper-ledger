## 基本信息
- **标题**: TMRKP: Trustworthy MRI-based radiology knowledge-aware prediction framework for stroke-associated pneumonia and hemorrhagic transformation
- **作者**: Chenyang Zhao, Yaoyao Yu, Tianyi Xia et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109726
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109726.pdf](papers/LOCAL_10.1016_j.neunet.2026.109726.pdf)

## 一句话概括
提出 TMRKP，将多序列 MRI 的空间组织、白质高信号知识引导预训练与证据融合结合，用于预测卒中相关性肺炎和出血性转化，并估计预测不确定性。

## 问题与动机
现有 MRI 模型多依赖通用视觉模式或简单特征融合，难以充分利用放射科医生跨序列对照时关注的病理线索。与卒中并发症相关的白质高信号空间和纹理信息也容易被忽略，因此需要把影像知识与可靠性建模纳入表示学习。

## 方法
TMRKP 将 DWIb0、DWIb1000、T1 和 FLAIR 配准后按 2×2 排列成 super-sequence，让编码器共同处理跨序列信息。RKMM 使用固定外部 WMHseg 从 FLAIR 生成白质高信号掩码，结合病灶引导遮掩、随机遮掩及重建一致性进行自监督预训练。微调时共享编码器处理原始和 WMH 引导的输入，EMF 以 Dirichlet 参数表达两分支的信念与不确定性，并通过 Dempster–Shafer 规则融合预测。

## 实验与结果
以温州 461 例 MRI 预训练，在 Jiangdu 的 188 例上做五折交叉验证，并以 Zhongda 的 40 例进行独立外部验证，比较 Med3D、M3AE、Swinbrain、BrainMVP 等。内部 SAP、HT 的合并 AUC 分别为 82.61% 和 81.22%，SAP F1 为 54.57%；外部 AUC 分别为 82.03% 和 74.67%，F1 分别为 50.00% 和 52.94%。外部两任务的 AUC 与 F1 均为比较方法中最高，但 HT 准确率仅为 60.00%，并非所有指标占优。

## 贡献与局限
工作把 WMH 空间先验融入跨序列重建预训练，并用证据层融合显式处理双分支可靠性，在内部及独立中心测试中获得判别能力收益。局限包括外部队列较小、仅显式建模 WMH 这一类影像标志物，以及自动掩码误差和强噪声下的性能下降。双分支还将 FLOPs 从单分支的 1003.26G 增至 2003.74G，后续需要兼顾更多临床先验、高分辨率细节与计算成本。

---
DOI: 10.1016/j.neunet.2026.109726
