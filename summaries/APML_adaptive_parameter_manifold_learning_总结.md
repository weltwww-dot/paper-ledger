## 基本信息
- **标题**: Adaptive parameter manifold learning for low-dimensional neural network optimization
- **作者**: Zhekai Du, Wei Ao, Jieyan Liu et al.
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109725
- **PDF**: [LOCAL_10.1016_j.neunet.2026.109725.pdf](papers/LOCAL_10.1016_j.neunet.2026.109725.pdf)

## 一句话概括
提出 APML，从网络训练轨迹中学习低维非线性几何，再用可更新的投影基执行低维坐标梯度优化，提高噪声标签下的稳健性，并扩展到减少通信的联邦训练。

## 问题与动机
过参数化网络容易记忆错误标签，而有效优化自由度可能远低于参数总量。随机子空间忽略真实训练几何，PCA 等固定线性方法难跟随弯曲且变化的轨迹，已有非线性方法的反复正逆映射又增加近似误差与开销。

## 方法
APML 先收集参数快照，通过 Local Tangent Space Alignment 对齐局部切空间，获得低维轨迹坐标，再为选定参数块构建按列 L2 归一化的投影矩阵。每步直接计算低维坐标梯度并映回原参数空间，集中式训练中周期性利用近期快照刷新投影，以跟踪几何变化。APML-FL 由客户端轨迹共同构造共享投影，默认构造后固定该基；另有额外更新一次共享基的变体。

## 实验与结果
在 OxfordPets、StanfordCars、DTD 和 RTE 上以 0%–90% 标签噪声比较 SGD、RBD、DLDR、LoRA、AOPM，视觉与语言模型主要调整注意力的 Query、Value 参数块。APML 在 OxfordPets 和 StanfordCars 的跨噪声平均准确率分别为 74.58% 和 49.02%；RoBERTa-base 的 RTE 平均准确率为 55.38%，干净数据准确率为 76.53%，LoRA 和 SGD 分别为 71.84%、68.23%。非 IID OxfordPets 联邦实验中，5、7、9 客户端设置下 APML-FL 均获最高平均最终准确率，每客户端每方向通信约 2.112 GiB，FedAvg 和 FedProx 的 50 轮累计为 3.966 GiB。

## 贡献与局限
工作提供轨迹重建证据来支持局部非线性低维结构，并将流形坐标发现、直接坐标梯度和投影自适应结合，减少逐步正逆映射。联邦扩展展示了共享几何带来的准确率与通信折中，但需要先采集训练轨迹，投影构建和刷新也有额外成本。主要实验限定于特定 Transformer 参数块和基准，维度、邻域大小及刷新周期会影响效果，其普适性仍需进一步检验。

---
DOI: 10.1016/j.neunet.2026.109725
