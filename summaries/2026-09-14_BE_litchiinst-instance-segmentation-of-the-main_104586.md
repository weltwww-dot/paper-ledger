# LitchiInst: Instance segmentation of the main fruit-bearing branch via fruit-branch association for robotic litchi harvesting 总结

## 基本信息
- **标题**: LitchiInst: Instance segmentation of the main fruit-bearing branch via fruit-branch association for robotic litchi harvesting
- **作者**: Yukun Qian、Wenchang Chai、Haitao Wang 等
- **期刊 / 会议**: Biosystems Engineering 2026
- **卷期 / 文章号**: 271（2026），文章号 104586
- **发表**: 2026-09-14
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.biosystemseng.2026.104586 | 📄 [LOCAL_10.1016_j.biosystemseng.2026.104586.pdf](papers/LOCAL_10.1016_j.biosystemseng.2026.104586.pdf)
## 一句话概括
LitchiInst显式利用荔枝果簇与主结果枝的结构关联，分割机器人需要抓取或剪切的枝条，并恢复三维采摘点。

## 问题与动机
识别果实位置并不等于找到可执行的采摘目标。主结果枝细小且与普通枝条外观相似，遮挡背景下容易误检。

## 方法
以510张果园图像构建数据集，采用关联引导查询和专门损失约束果枝空间关系。增强特征金字塔保留细枝信息，再结合掩膜内深度中值、手眼变换和时间滤波生成机器人坐标系目标点。

## 实验与结果
三类实机测试场景合计主结果枝检测成功率为92.0%，有效深度恢复率为89.8%，最终采摘率为83.0%。感知成功并未保证动作完成，果园场景受到强光、枝条杂乱及机械臂可达范围影响。

## 贡献与局限
该工作将果枝关系建模连接到实际采摘执行。数据规模与场景覆盖仍有限，严重遮挡和固定观察视角会削弱枝条辨识，仍需扩大田间验证。

---
DOI: 10.1016/j.biosystemseng.2026.104586 | 📄 [LOCAL_10.1016_j.biosystemseng.2026.104586.pdf](papers/LOCAL_10.1016_j.biosystemseng.2026.104586.pdf)
