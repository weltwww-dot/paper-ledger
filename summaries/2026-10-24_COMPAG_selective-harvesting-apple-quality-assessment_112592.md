# Selective harvesting apple quality assessment in modern orchards: Fruit surface defect detection and severity analysis 总结

## 基本信息
- **标题**: Selective harvesting apple quality assessment in modern orchards: Fruit surface defect detection and severity analysis
- **作者**: Kangrui Han、Kari Anne Peter、Magni Hussain 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254，文章号112592
- **发表**: 2026-10-24
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112592 | 📄 [LOCAL_10.1016_j.compag.2026.112592.pdf](papers/LOCAL_10.1016_j.compag.2026.112592.pdf)
## 一句话概括
本文把树上苹果缺陷检测、果实分割和可见缺陷覆盖率估计连接到选择性采收建议；端到端覆盖率 MAE 为 3.89 个百分点，但采收等级建议一致率仅 64.4%，说明感知误差仍会传递到决策。

## 问题与动机
采后才筛查表面缺陷会增加搬运、储存和分选成本，若能在树上判断去向便可支持选择性采收。但自然光、遮挡和枝叶背景使缺陷辨识困难，且检测出病斑不等于能判断整果严重度；研究希望把缺陷类别、可见果面及其覆盖比例转化为可解释的采收指导。

## 方法
以 YOLOv9t 定位并分类表面缺陷，同时用 YOLOv8n 提供果实框提示，再由轻量 SAM2 获得实例掩码。将缺陷预测区域与果实掩码求交，按可见果面面积归一化得到覆盖率，并结合专家及 USDA 启发规则输出鲜销、本地市场、加工、跳过或不确定建议；日灼在鲜销筛选中单独处理，并通过网页界面展示结果。

## 实验与结果
数据覆盖宾夕法尼亚常见苹果缺陷和六个品种，包括病害、虫伤、日灼及健康果等十类。YOLOv9t 测试 recall=64.1%、mAP50=67.5%、mAP50–95=45.5%、F1=65.0%；YOLOv8-SAM2 的平均 mask IoU=0.954、Dice=0.975。76 个缺陷果实例的独立覆盖率验证 MAE=3.73 个百分点；使用预测果实掩码后，73 个成功分割果实的 MAE=3.89 个百分点，建议一致率为 47/73，即 64.4%。完整图像流程在 RTX 4090 上耗时 88.10 ms/图，约 11.35 FPS。

## 贡献与局限
贡献是将树上多类别缺陷感知、掩码约束严重度与市场去向决策整合成可交互原型，并分别测量覆盖率与决策误差。当前严重度针对可见果面，缺陷框不能等同于精确病斑分割，遮挡果实和不可见表面限制整果质量判断。品种与缺陷类别不平衡，数据虽按果实及树木隔离，却未按季节、果园区块或采集批次独立验证；11.35 FPS 也仅是图像流程速度，尚不代表完整采摘机器人的工作效率。

---
DOI: 10.1016/j.compag.2026.112592 | 📄 [LOCAL_10.1016_j.compag.2026.112592.pdf](papers/LOCAL_10.1016_j.compag.2026.112592.pdf)
