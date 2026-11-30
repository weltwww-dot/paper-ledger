# Mango-SparseInst: A two-stage framework for instance segmentation and picking point localization in automated mango harvesting 总结

## 基本信息
- **标题**: Mango-SparseInst: A two-stage framework for instance segmentation and picking point localization in automated mango harvesting
- **作者**: Hongxing Peng、Weijia Li、Huanai Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112498
- **发表**: 2026-10-12
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112498 | 📄 [LOCAL_10.1016_j.compag.2026.112498.pdf](papers/LOCAL_10.1016_j.compag.2026.112498.pdf)
## 一句话概括
研究把芒果及主枝实例分割与几何能量优化相接，定位供采摘使用的枝条点位。

## 问题与动机
果园遮挡、枝条纤细及果实尺度差异使视觉定位困难。仅识别果实轮廓，还不足以确定夹爪可操作的主枝位置。

## 方法
在SparseInst中加入形变卷积与坐标注意力、选择性卷积和轻量双向特征融合。随后沿枝条骨架搜索，综合枝宽、分叉距离、弯曲及果实位置构建能量函数，无需另行训练定位模块。

## 实验与结果
Mango-1300上的果实与主枝AP50–95分别为87.0%和47.1%。171个主枝实例的定位成功率为87.1%，平均误差12.92像素，优于曲率平滑的78.3%和18.29像素。

## 贡献与局限
框架将像素分割转化为采摘点，并验证边缘部署。主枝分割仍是瓶颈，静态单视图测试不能代表动态采摘，当前边缘速度也低于论文提出的实时需求。

---
DOI: 10.1016/j.compag.2026.112498 | 📄 [LOCAL_10.1016_j.compag.2026.112498.pdf](papers/LOCAL_10.1016_j.compag.2026.112498.pdf)
