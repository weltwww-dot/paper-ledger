## 基本信息
- **标题**: RDNAS: Robust Dual-Branch Neural Architecture Search
- **作者**: Songbai Liu, Guanheng Huang, Xun Zhou et al.
- **期刊 / 会议**: IEEE Transactions on Artificial Intelligence 2026
- **发表**: 2026-09-07
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1109/tai.2026.3731353
- **PDF**: [LOCAL_10.1109_tai.2026.3731353.pdf](papers/LOCAL_10.1109_tai.2026.3731353.pdf)

## 一句话概括
提出结合双分支单元搜索空间与抗离群值 Shapley 估计器 ROSE 的鲁棒神经架构搜索框架 RDNAS。

## 问题与动机
深度神经网络易受对抗扰动攻击，而现有鲁棒神经架构搜索（Robust NAS）存在两大痛点：一是沿用面向干净精度的单路径或固定拓扑搜索空间，导致干净特征与鲁棒特征在单元内部相互冲突；二是对抗训练引入的高方差、重尾梯度噪声会破坏基于 Shapley 值的操作边际贡献估计，造成架构搜索排名不稳定。

## 方法
RDNAS 采用较浅的 10 层超网（替代 DARTS 常见的 20 层堆叠），在每个可搜索单元内部构建显式分离的干净分支与鲁棒分支，并利用高效通道注意力（ECA）在融合点自适应门控加权两路特征，实现样本级互补表征路由。在搜索策略上，提出鲁棒离群值感知 Shapley 估计器（ROSE），通过分组小批量的均值中位数（MoM）平滑降低估计方差，并借助非对称四分位距（IQR）离群值建模抑制极端攻击样本对操作贡献排序的干扰，在双层对抗优化中协同权衡干净损失与对抗损失。

## 实验与结果
在 CIFAR-10、CIFAR-100、SVHN、Tiny-ImageNet-200、ImageNet-1k 与 NAS-Bench-201 上与 DARTS、PDARTS、RobNet、RACL、AdvRush、ARNAS、LRNAS、TRNAS、CRoZe 等方法全面对比。在 CIFAR-10 上 RDNAS 仅需 0.2 GPU-days 搜索成本（4.4M 参数），白盒干净精度达 86.76%、PGD20 达 52.74%、PGD100 达 52.38%、AutoAttack（AA）达 50.68%（优于 AdvRush 的 86.38%/52.29%/50.05%）；在 CIFAR-100 上干净/FGSM/PGD20/AA 分别达 61.99%/39.60%/29.42%/24.41%；迁移至 SVHN（干净 97.88%、AA 57.26%）与 ImageNet-1k（干净 57.09%、PGD20 12.68%）均表现领先；五次独立搜索统计显示 ROSE 将操作选择频率的跨搜索方差由 0.0116 降至 0.0030（降低约 3.9 倍），在 NAS-Bench-201 上以 731 s 取得 93.97% 测试精度。

## 贡献与局限
该工作将干净/鲁棒特征解耦与自适应融合下沉至单元级搜索空间，并用稳健统计显著提升了对抗训练条件下的 Shapley 架构搜索稳定性与效率。局限在于所搜双分支模型在 CIFAR 上的 FLOPs（1.30G）高于传统单路径紧凑搜索模型，Tiny-ImageNet-200 上的 PGD20/AA（19.40%/16.58%）略低于 TRNAS（21.73%/18.88%），且 ImageNet-1k 上因算力受限未执行完整 AutoAttack 评估。

---
DOI: 10.1109/tai.2026.3731353
