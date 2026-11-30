# Improving field phenotyping accuracy in rice: a comparative study of smartphone image analysis and manual measurement 总结

## 基本信息
- **标题**: Improving field phenotyping accuracy in rice: a comparative study of smartphone image analysis and manual measurement
- **作者**: Jae-Ryoung Park、Hyeok-Jin Bak、Jung-Pil Suh 等
- **期刊 / 会议**: Precision Agriculture 2026
- **卷期 / 文章号**: 27，文章号159
- **发表**: 2026-10-08
- **日期来源**: 出版社官网在线首发日期，Crossref 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC 4.0，仅留本地不公开入库）
- **研究方向**: 智慧农业
- **DOI**: 10.1007/s11119-026-10439-1
- **PDF**: [PA_2026_public_s11119-026-10439-1.pdf](papers/PA_2026_public_s11119-026-10439-1.pdf)

## 一句话概括
普通智能手机图像结合 ImageJ 或 Python，可低成本测量水稻白叶枯病病斑并区分抗感材料，田间3倍取景比1倍取景更接近人工测量。

## 问题与动机
水稻白叶枯病 K3a 菌株威胁抗病育种，而人工病斑长度测量耗时、依赖调查者判断。手机拍摄虽然易于推广，但自然田间背景和邻株干扰可能使图像性状偏离真实病情，需要与人工参考测量及抗性材料表现直接比较。

## 方法
以 Chamdongjin 与 Sindongjin 杂交材料接种 K3a，对照实验室、田间红色背景及无辅助设备的1倍和3倍取景，使用1200万像素手机采集图像。ImageJ 与 Python/OpenCV 分别提取病斑长度和病斑比例；Python 流程用 Excess Green 和 K-means 区分植株背景，再从灰度信息分离病斑。结合相关分析、PCA、聚类及 Xa21 分子标记检验图像表型与抗性差异。

## 实验与结果
2024年在韩国 NICS 田间评价 Chamdongjin/Sindongjin 群体，方法部分列出100个衍生 RIL，并纳入两个亲本；摘要和结果将评价材料总数记为102。图像测量与人工数据的相关系数为0.84–1.00，PCA 解释94.14%的变异，并能区分抗感组，组间差异达到 p<0.01。3倍取景相关系数为0.88–0.92，1倍为0.76–0.79，病斑比例比病斑长度在不同软件间更一致。

## 贡献与局限
研究用现成手机与开放软件验证了可用于抗病材料筛选的低成本田间表型流程。局限是1倍图像容易混入相邻材料叶片，部分 Python 病斑长度结果的一致性也较弱；合理取景和植株排列依然关键，而扩大间距会消耗更多试验面积。推广到其他作物、病害或图像性状仍需进一步验证，本文没有证明可无条件替代所有人工表型测量。

---
DOI: 10.1007/s11119-026-10439-1 | 📄 [PA_2026_public_s11119-026-10439-1.pdf](papers/PA_2026_public_s11119-026-10439-1.pdf)
