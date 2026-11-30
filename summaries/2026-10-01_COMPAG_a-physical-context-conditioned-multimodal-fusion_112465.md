# A physical-context-conditioned multimodal fusion network for estimating maize canopy nitrogen content using multi-source UAV remote sensing data 总结

## 基本信息
- **标题**: A physical-context-conditioned multimodal fusion network for estimating maize canopy nitrogen content using multi-source UAV remote sensing data
- **作者**: Baoju Wang、Jing Zhao、Yu Yan 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112465
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112465 | 📄 [LOCAL_10.1016_j.compag.2026.112465.pdf](papers/LOCAL_10.1016_j.compag.2026.112465.pdf)
## 一句话概括
研究以冠层结构和热状态作为条件信息，引导高光谱特征提取及自适应融合，提高无人机对玉米冠层氮含量的估计精度。

## 问题与动机
田间冠层光谱同时受氮素、几何结构和水热状态影响，简单拼接多源特征难以处理随生育期变化的光谱歧义。

## 方法
在同一试验站连续两年设置72个水氮与品种组合小区，获取三个生育期共1296个ROI观测。将高光谱、激光雷达株高和覆盖度、热红外特征输入交叉注意力与门控网络，按小区划分两年的留出测试集。

## 实验与结果
两年各生育期测试集的平均决定系数为0.79—0.85，优于使用相同信息的五类基线。喇叭口期两年分别达到0.83和0.85，抽雄期为0.79和0.81。消融实验支持条件光谱聚合与自适应门控的共同作用。

## 贡献与局限
明确区分光谱主信息与结构热状态辅助信息，并用门控及SHAP解释模型。评估仍局限于同站两年混合开发后的留出小区，对未参与训练的年份还需独立验证。未嵌入物理方程，多传感器成本与跨区域迁移仍待检验。

---
DOI: 10.1016/j.compag.2026.112465 | 📄 [LOCAL_10.1016_j.compag.2026.112465.pdf](papers/LOCAL_10.1016_j.compag.2026.112465.pdf)
