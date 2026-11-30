# MCLE: Multimodal collaborative learning and enhancement with similarity-based modal purification for pretrained features 总结

## 基本信息
- **标题**: MCLE: Multimodal collaborative learning and enhancement with similarity-based modal purification for pretrained features
- **作者**: Guozhen Wang, Yuliang Shi, Lin Cheng 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-08
- **日期来源**: Available online 8 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109732 | 📄 [LOCAL_10.1016_j.neunet.2026.109732.pdf](papers/LOCAL_10.1016_j.neunet.2026.109732.pdf)
## 一句话概括
MCLE 将预训练文本特征增强、相似度去噪与个性化模态融合结合,改善多模态商品推荐。

## 问题与动机
原始商品图文和稀疏交互可能缺少足够语义,同时夹杂与偏好无关的信息。统一平均模态又忽略不同用户对视觉或文本的依赖,导致噪声和偏好差异共同损害推荐。

## 方法
预训练文本嵌入增强用户档案与物品属性,并自适应结合行为表示。SMP利用可学习参照向量评估特征相似性并净化模态,MAFA再以差异感知注意力和动态门控完成个性化聚合,配合图交互建模。

## 实验与结果
Amazon Baby、Sports、Clothing上进行5种子评估。Recall@20分别为0.1055、0.1176、0.1022;Sports去除SMP后为0.1074,去除语言模型增强为0.1139,说明去噪的单项贡献更大。主表报告配对t检验p<0.05。

## 贡献与局限
贡献是语义增强、去噪和用户自适应融合的协同,消融区分了各项作用。当前使用文本嵌入而非联合图文大模型;未过滤的冷启动和系统缺失模态尚待测试,离线结果也未涵盖真实业务反馈。

---
DOI: 10.1016/j.neunet.2026.109732 | 📄 [LOCAL_10.1016_j.neunet.2026.109732.pdf](papers/LOCAL_10.1016_j.neunet.2026.109732.pdf)
