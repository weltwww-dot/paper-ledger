# UAV remote sensing monitoring of tea heat-drought stress in complex tea garden environments 总结

## 基本信息
- **标题**: UAV remote sensing monitoring of tea heat-drought stress in complex tea garden environments
- **作者**: Gensheng Hu、Huibin Liu、Wenxia Bao
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112537
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112537 | 📄 [LOCAL_10.1016_j.compag.2026.112537.pdf](papers/LOCAL_10.1016_j.compag.2026.112537.pdf)
## 一句话概括
研究融合无人机可见光与多光谱影像，检测复杂茶园环境下茶树热旱胁迫斑块。

## 问题与动机
胁迫斑块细小、与健康区域光谱差异弱，阴影和叶片背景容易造成误检。人工巡查难以覆盖大面积茶园，需要更稳定的非破坏性监测。

## 方法
先配准影像，再用双分支网络提取纹理与光谱特征。跨模态Transformer、自适应融合和上下文注意力共同抑制背景，并增设小目标检测头。另以两处茶园检验泛化。

## 实验与结果
主数据集上，精确率86.4%、召回率80.5%、mAP为87.8%。外部两处茶园在6、8、10 m航高下的mAP分别为85.2%/83.7%/81.2%和84.3%/82.2%/80.1%，表现出随场景与航高变化的下降。

## 贡献与局限
贡献是针对茶园微小胁迫目标设计跨光谱融合。验证地点均在安徽，外测样本有限，实际无人机或边缘设备的实时部署仍待研究。

---
DOI: 10.1016/j.compag.2026.112537 | 📄 [LOCAL_10.1016_j.compag.2026.112537.pdf](papers/LOCAL_10.1016_j.compag.2026.112537.pdf)
