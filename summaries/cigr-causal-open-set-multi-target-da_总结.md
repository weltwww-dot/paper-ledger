## 基本信息
- **标题**: CIGR: Causal Invariant Representation Learning Framework With Global Redundancy Information for Open-Set Multi-Target Domain Adaptation
- **作者**: Wenxu Wang, Rui Zhou, Zhenbo Li et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-16
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3726307
- **PDF**: [LOCAL_10.1109_tpami.2026.3726307.pdf](papers/LOCAL_10.1109_tpami.2026.3726307.pdf)

## 一句话概括
提出开放集多目标域适应新设定（OSMTDA）及其因果不变表征学习框架CIGR，通过分离并巧用全局冗余特征同步提升多目标域下的已知类分类与未知类识别性能。

## 问题与动机
现实开放世界中的无监督域适应往往同时面临多个异质无标签目标域与未知新类别出现，但现有研究多局限于单目标开放集（OSDA）或闭集多目标（MTDA）设定。经验分析表明（如Image-CLEF上22.5%的细粒度单元特征对真实类别置信度低于0.5），图像中存在大量与已知类别无关的全局冗余因素，既会干扰已知类跨域对齐，又潜藏着刻画开放集未知类语义的重要线索。

## 方法
作者首先形式化定义OSMTDA问题并推导涵盖已知类经验风险、开放集风险与多域预测散度的目标风险理论上界（定理1与定理3），进而构建面向开放集的结构因果模型（SCM）。据此设计CIGR框架：（1）全局冗余信息分离策略，将单元级特征分解为标签相关特征与冗余特征；（2）基于前门准则与do演算的因果校正与增强模块（CCAM），其中因果校正模块（CCM）替换高冗余单元以消除冗余因素对已知类学习的混淆偏差，因果增强机制（CAM）结合梯度反转层利用冗余特征辅助识别未知类；（3）基于图卷积网络（GCN）的多域因果不变学习模块（MCIL），在双头架构下利用全局累积冗余因子合成虚拟未知类特征，按域难度渐进选择目标域并实现已知与未知类的跨域因果不变对齐。

## 实验与结果
在Office-31、Image-CLEF、Office-Home和大规模DomainNet四个视觉基准上，分别采用ResNet-50与CLIP-ViT-L双主干，以已知类精度OS*、未知类精度UNK及调和平均HOS为指标，与OSBP、PGL、ANNA、ROS、OSLPP、OVANET、GLC、UNIOT、CROW等17种开放集域适应基线对比。在ResNet-50上，CIGR在Office-31的HOS较OSLPP和ANNA分别高出4.1%和2.9%，在Image-CLEF的UNK/HOS较ANNA提升2.2%/0.8%，在Office-Home的OS*/UNK/HOS较ANNA分别提升1.7%/1.6%/0.9%。在CLIP-ViT-L主干下优势更为显著：Office-31的UNK和HOS分别达87.4%和85.9%，Office-Home较最强基线CROW的UNK与HOS分别提升11.3%和8.5%，在最具挑战的DomainNet上更大幅领先CROW达31.6%（UNK）和11.7%（HOS）；消融实验表明移除CAM会使Office-31平均HOS下降4.1%、UNK下降6.4%。

## 贡献与局限
开创性地将开放集识别与多目标域适应融合为OSMTDA新范式并给出双分类器联合风险理论界，创造性地提出“对已知类纠偏、为未知类增广”的全局冗余特征双向利用机制，在复杂多域开放集基准上实现大幅突破。局限在于：论文中的结构因果模型主要作为方法设计指导框架，对OSMTDA场景下更严格的因果可识别性理论分析仍有待未来深入完善。

---
DOI: 10.1109/tpami.2026.3726307
