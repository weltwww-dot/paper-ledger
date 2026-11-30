# DOSeg: Domain-knowledge-guided orthogonal subspace learning for camouflaged pest instance segmentation 总结

## 基本信息
- **标题**: DOSeg: Domain-knowledge-guided orthogonal subspace learning for camouflaged pest instance segmentation
- **作者**: Kewei Wang、Yujiao Dan、Xingcai Wu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112457
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112457 | 📄 [LOCAL_10.1016_j.compag.2026.112457.pdf](papers/LOCAL_10.1016_j.compag.2026.112457.pdf)
## 一句话概括
DOSeg通过领域文本先验和正交子空间净化，改善田间伪装害虫的实例分割与相似类别区分。

## 问题与动机
害虫与叶片、土壤在颜色纹理上相近，视觉模型容易漏检或误分背景。近缘害虫又共享外观属性，直接融合文本也可能引入类别混淆。

## 方法
以目标细粒度描述和非目标类别原型构建双粒度语义先验。通过门控增强及困难负类方向的正交抑制净化特征，再以语义激活约束掩膜组装，并建立含25类、4166幅图像的PestCamouflage数据集。

## 实验与结果
该数据集上，模型mAP@50—95为76.9%，mAP@75为88.1%，优于文中视觉和多模态对照。十个随机种子的mAP@50—95均值为76.470%，标准差为0.454个百分点。

## 贡献与局限
贡献是把昆虫领域知识转为像素级空间约束，并提供图文掩膜基准。微小目标、严重遮挡及低对比边界仍易失败，开放类别泛化尚需研究，施药只属于设想中的下游应用。

---
DOI: 10.1016/j.compag.2026.112457 | 📄 [LOCAL_10.1016_j.compag.2026.112457.pdf](papers/LOCAL_10.1016_j.compag.2026.112457.pdf)
