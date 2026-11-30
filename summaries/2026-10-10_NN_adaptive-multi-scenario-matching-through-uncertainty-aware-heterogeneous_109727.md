# Adaptive multi-scenario matching through uncertainty-aware heterogeneous user modeling 总结

## 基本信息
- **标题**: Adaptive multi-scenario matching through uncertainty-aware heterogeneous user modeling
- **作者**: Ruibing Wang, Haotong Du, Quanming Yao 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-10
- **日期来源**: Available online 10 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109727 | 📄 [LOCAL_10.1016_j.neunet.2026.109727.pdf](papers/LOCAL_10.1016_j.neunet.2026.109727.pdf)
## 一句话概括
PER-UHM 根据用户行为证据的可靠程度,在个体场景偏好与档案先验之间自适应融合,改善多场景召回。

## 问题与动机
不同用户的交互历史极不均衡,长尾用户的少数行为不应与活跃用户同等信任。只共享场景调制而忽略用户特有交互结构,也可能损失个性化信息。

## 方法
基础PERSCEN以用户专属特征图、向量量化和场景感知GLU提取细粒度偏好。PER-UHM进一步通过双码本分离先验与行为表示,以不确定性门控决定两者贡献,保持统一模型服务活跃及长尾用户。

## 实验与结果
在 KuaiRand-Pure、Alimama 上重复5次评估。KuaiRand K1场景Recall@50从PERSCEN的18.94%升至19.22%;Alimama A1的Recall@500从12.72%升至13.32%。分群结果支持长尾和活跃用户的平均收益,未依赖分群专门微调。

## 贡献与局限
贡献是把证据可靠性显式引入场景推荐,并检验不同活跃度用户。数据集的场景定义和长尾阈值不同,召回绝对值还受目标集大小影响;结果主要是离线匹配,未提供真实线上实验或多模态部署验证。

---
DOI: 10.1016/j.neunet.2026.109727 | 📄 [LOCAL_10.1016_j.neunet.2026.109727.pdf](papers/LOCAL_10.1016_j.neunet.2026.109727.pdf)
