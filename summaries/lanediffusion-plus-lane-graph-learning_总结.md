## 基本信息
- **标题**: LaneDiffusion++: Feature-Level Generative Priors for Structured Lane Graph Learning
- **作者**: Zijie Wang, Wei Zhang, Weiming Zhang et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-01
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tpami.2026.3729788
- **PDF**: [LOCAL_10.1109_tpami.2026.3729788.pdf](papers/LOCAL_10.1109_tpami.2026.3729788.pdf)

## 一句话概括
提出特征空间生成式车道拓扑学习框架LaneDiffusion++，在BEV特征层通过先验注入、结构化残差扩散与多假设不确定性聚合显著提升复杂路口车道中心线图精度。

## 问题与动机
自动驾驶在线车道中心线图构建常面临遮挡、标线缺失和复杂交叉口引起的视觉结构歧义。现有确定性回归方法隐含唯一拓扑假设，难以应对不确定场景；而直接在离散矢量图空间使用扩散模型又会遭遇输出基数可变、排列模糊与组合优化不稳定等困难。

## 方法
作为ICCV 2025会议版的拓展，LaneDiffusion++将车道拓扑推理重构为连续BEV特征空间的条件先验恢复问题：首先通过车道先验注入模块（LPIM）将矢量车道几何与拓扑先验编码注入中间BEV特征以构造先验增强目标；随后利用车道先验扩散模块（LPDM）在有语义的BEV特征状态间执行短链（默认T=15步）结构化残差扩散，从原始图像BEV特征条件恢复多种合理拓扑特征假设；最后新增车道假设聚合模块（LHAM），通过跨假设逆离散度置信加权与编码器-解码器多尺度细化，将K=5条随机扩散轨迹融合为稳定且拓扑一致的特征表征送入可变形注意力解码器。

## 实验与结果
在nuScenes和Argoverse2两个大规模自动驾驶基准上，采用相同ResNet-50+FPN+GKT骨干与STSU、HDMapNet、VectorMapNet、TopoNet、MapTR、CGNet及会议版LaneDiffusion对比。nuScenes验证集上，LaneDiffusion++全面超越所有基线，GEO F1达59.3、TOPO F1达47.4、JTOPO F1达39.6、APLS达37.9、SDA达11.0、IoU达59.0、mAP_cf达42.3、DET_l达29.6、TOP_ll达3.8（较最强确定性基线CGNet的TOPO F1 42.2与APLS 30.7分别提升+5.2与+7.2，亦全面优于LaneDiffusion的46.8与37.1）；Argoverse2上同样在全部指标居首（TOPO F1 47.5、JTOPO F1 37.0、APLS 26.5、SDA 14.7、TOP_ll 2.0）。

## 贡献与局限
确立了在连续BEV特征空间进行生成式拓扑推理与不确定性假设聚合的新范式，将扩散采样随机性转化为提升遮挡与路口连通性一致性的有效机制。局限在于LPDM多步多轨迹采样相比确定性回归仍引入额外推理延迟；性能依赖底层BEV特征质量与训练期精确车道图真值标注；目前仅针对车道中心线拓扑，尚未扩展至道路边界、人行横道等更广泛的矢量地图元素。

---
DOI: 10.1109/tpami.2026.3729788
