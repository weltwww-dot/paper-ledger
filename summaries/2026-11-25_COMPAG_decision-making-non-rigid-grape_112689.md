# A decision-making framework for non-rigid grape flower thinning via visual keypoints and biomass-guided topological reconstruction 总结

## 基本信息
- **标题**: A decision-making framework for non-rigid grape flower thinning via visual keypoints and biomass-guided topological reconstruction
- **作者**: Bo Pang、Hailei Zhao、Shuo Zhao 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112689
- **发表**: 2026-11-25
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112689 | 📄 [LOCAL_10.1016_j.compag.2026.112689.pdf](papers/LOCAL_10.1016_j.compag.2026.112689.pdf)
- **代码**: https://github.com/Pt-11111/AGRI-POSE

## 一句话概括
研究用AGRI-Pose识别葡萄花序基部与尖端，再结合花蕾负载估计及势引导拓扑排序生成疏花方案；关键点mAP@50—95为80.25%，人工几何输入下负载加权比节点计数减少保留偏差9.76—16.29个百分点。

## 问题与动机
葡萄花序弯曲、分枝且小穗负载不均，仅按长度或节点数量决定保留范围，容易因生长方向误判和拓扑错序而失衡。研究希望把视觉定位、生长极性、花序顺序与花蕾数量联系起来，使非刚性结构中的疏花选择既可定制又具有生物学解释。

## 方法
构建Grape-Pose层级标注，包含整花序与小穗边界框及语义Base/Tip关键点。AGRI-Pose用PoseDFL预测关键点坐标分布，并结合空间—通道注意力；以小穗框面积映射花蕾数量作为负载权重，计算生物量矩，再用势引导自适应拓扑排序恢复有序结构。最后按Tip-first、Base-first和Middle-retention三类方案及目标保留比例生成图像层面的选择。

## 实验与结果
数据融合原始1387张公开花序图像与山东青岛莱西自采阳光玫瑰图像；自采135张原图连同旋转变体形成540张。测试集关键点mAP@50—95为80.25%，计算量9.2G FLOPs，服务器速度103.55帧/秒。单花序子集在10°阈值下方向识别率96.40%，平均偏差2.72°。以120个花序、7种保留比例、3种策略构成2520个条件，在人工标注几何输入下，负载加权平均偏差9.64%，节点计数上取整为21.87%，各策略降低9.76—16.29个百分点。

## 贡献与局限
贡献是将极性识别、非刚性排序和负载平衡纳入同一决策表示，并提供代码及划分文件。二维投影丢失深度，复杂分枝难由单序列表达，面积—花蕾映射受视角、品种和密度影响。原文指出划分仅保证图像层面隔离，不能排除植株或采集时段相关性；决策尚未经过独立农艺专家、实际疏花或机器人执行验证，也无后续果穗品质和产量证据，边缘端速度开销仍需改进。

---
DOI: 10.1016/j.compag.2026.112689 | 📄 [LOCAL_10.1016_j.compag.2026.112689.pdf](papers/LOCAL_10.1016_j.compag.2026.112689.pdf)
