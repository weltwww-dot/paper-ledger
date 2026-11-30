# ArchiCrop: Crop model dynamics downscaled to 3D+t plant architecture 总结

## 基本信息
- **标题**: ArchiCrop: Crop model dynamics downscaled to 3D+t plant architecture
- **作者**: Oriane Braud、Rémi Vezy、Thomas Arsouze 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112462
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112462
- **PDF**: [COMPAG_2026_public_j.compag.2026.112462.pdf](papers/COMPAG_2026_public_j.compag.2026.112462.pdf)

## 一句话概括
ArchiCrop将作物模型的叶面积指数和株高动态下推为器官尺度三维生长，比较冠层结构差异对光截获计算的影响。

## 问题与动机
常规作物模型的空间均一假设难以反映冠层异质性，功能结构模型又计算复杂，因此需要保留作物生长约束的高效三维表达。

## 方法
以发育协调和异速规则构建小麦、水稻、玉米及高粱参数化植株，将STICS日尺度生长增量分配给生长器官。在高粱案例中改变叶数和叶插入角，并用Caribu逐叶辐射模拟作为模型比较参照。

## 实验与结果
单核模拟一株高粱119天生长约需3.5秒。所选单茎高粱形态空间的季末累计吸收光合有效辐射极差，相对STICS结果为27%。由叶角、绿叶面积指数和衰老叶比例构建的代理模型解释了三维模拟消光系数94%的变异。

## 贡献与局限
提供连接作物模型与三维冠层过程的框架，可分析结构不确定性并探索理想株型。27%的差异来自模型情景估计。结构真实性、跨情景代理模型泛化及分蘖和生殖器官影响仍需验证。

---
DOI: 10.1016/j.compag.2026.112462 | 📄 [COMPAG_2026_public_j.compag.2026.112462.pdf](papers/COMPAG_2026_public_j.compag.2026.112462.pdf)
