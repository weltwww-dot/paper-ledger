# Autonomous Agricultural Robot Framework featuring Temporal Dynamic Graph Neural Network based Semantic Segmentation coupled with Novel Navigation Line Extraction for efficient field operation and intelligent decision making 总结

## 基本信息
- **标题**: Autonomous Agricultural Robot Framework featuring Temporal Dynamic Graph Neural Network based Semantic Segmentation coupled with Novel Navigation Line Extraction for efficient field operation and intelligent decision making
- **作者**: Sakthivel Kirubakaran、Surapaneni Renu Deepti、Yetcherla Kumar Sekhar 等
- **期刊 / 会议**: Pest Management Science 2026
- **发表**: 2026-11-05
- **日期来源**: Crossref published-online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1002/ps.71384 | 📄 [LOCAL_10.1002_ps.71384.pdf](papers/LOCAL_10.1002_ps.71384.pdf)
## 一句话概括
研究将图像预处理、语义分割、进化优化和时序图网络串联，从玉米作物行图像中识别通行区域并提取导航线，为农业机器人提供视觉导航信息。

## 问题与动机
光照变化、杂草、遮挡与作物行不连续会影响视觉导航。作者希望同时改善通行区域边界识别与导航线的时间连续性，减少视觉估计的突变。

## 方法
基于Crop Row Detection Dataset中的玉米田RGB图像，利用作物行坐标与人工标注生成可通行和不可通行掩膜。流程采用逆无迹卡尔曼滤波预处理、图像增强及EfficientNet-B7分割，并以人类进化优化算法调节模型参数。时序动态图神经网络将路径关键点构造成动态图，融合跨帧空间关系与曲率、方向信息，输出导航线坐标。

## 实验与结果
离线图像实验使用6900幅图像，其中训练、验证和测试集分别为4830、1380和690幅（PDF第6页，表2）。作者报告整体像素准确率为98.01%，三种对照框架分别为93.90%、92.67%和86.76%（PDF第16页）。消融表中，基础EfficientNet-B7的准确率为91.84%，依次加入预处理、进化优化和时序图模块后达到93.27%、95.76%和98.01%（PDF第18页，表5）。

## 贡献与局限
工作将通行区域分割和时序导航线估计组成统一流程，提供模块消融结果。现有证据覆盖图像数据集评测，机器人田间闭环行驶误差、作业成功率及端侧运行效率仍待验证。表5中F1、IoU与精确率和召回率的对应关系存在口径疑点，相关指标需要进一步核对，模型计算开销和跨作物泛化也是部署限制。

---
DOI: 10.1002/ps.71384 | 📄 [LOCAL_10.1002_ps.71384.pdf](papers/LOCAL_10.1002_ps.71384.pdf)
