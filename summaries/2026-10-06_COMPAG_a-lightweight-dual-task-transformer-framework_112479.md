# A lightweight dual-task transformer framework with geometry-constrained path extraction for autonomous under-canopy navigation in maize fields 总结

## 基本信息
- **标题**: A lightweight dual-task transformer framework with geometry-constrained path extraction for autonomous under-canopy navigation in maize fields
- **作者**: Chao Wang、Yi Li、Shenhao Wang 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112479
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112479 | 📄 [LOCAL_10.1016_j.compag.2026.112479.pdf](papers/LOCAL_10.1016_j.compag.2026.112479.pdf)
## 一句话概括
研究将轻量双任务分割与几何约束导航线生成结合，用于玉米冠层下的道路、障碍物感知和绕障引导。

## 问题与动机
玉米行间狭窄且光照不均，叶片遮挡会破坏可通行区域的完整性。仅拟合道路中心线可能穿过障碍物，独立感知任务也容易增加嵌入式计算负担。

## 方法
网络共享轻量卷积与Transformer编码器，通过特征融合、尺度对齐及双解码分支识别道路和障碍。将预测掩膜转换为多边形约束，按无障碍、不可绕行和可绕行情形生成截断或分段导航线。

## 实验与结果
在5051张图像构建的序列级划分数据集上，道路与障碍物mIoU分别为95.3%和86.7%，模型参数为1.46M。Jetson Nano上的导航线提取在三类场景中达到21.34–27.02 FPS。

## 贡献与局限
研究串联了语义感知与可解释的局部绕障引导，并进行了边缘部署和闭环仿真。数据来自单一地区，且主要验证基于录制影像，尚不能等同于实体机器人自主导航实测。

---
DOI: 10.1016/j.compag.2026.112479 | 📄 [LOCAL_10.1016_j.compag.2026.112479.pdf](papers/LOCAL_10.1016_j.compag.2026.112479.pdf)
