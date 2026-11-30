# A Vis-NIR penetrometer system for in-situ soil carbon stock estimation using cumulative mass coordinates 总结

## 基本信息
- **标题**: A Vis-NIR penetrometer system for in-situ soil carbon stock estimation using cumulative mass coordinates
- **作者**: Yin-Chung Huang、Wartini Ng、Yijia Tang 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112737
- **发表**: 2026-11-26
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结（原件许可 CC BY-NC-ND 4.0，仅留本地不公开入库）
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112737
- **PDF**: [COMPAG_2026_public_j.compag.2026.112737.pdf](papers/COMPAG_2026_public_j.compag.2026.112737.pdf)

## 一句话概括
研究用双低成本 Vis-NIR 光谱仪与贯入式探头获取一米土壤剖面信息，以 TabPFN 预测碳储量并量化不确定性，留一土芯验证达到 R²=0.73，还支持按等效土质量比较剖面碳储量。

## 问题与动机
土壤碳核算需要浓度、容重和深度信息，传统采样与化学分析费时，而表面光谱不能直接提供连续剖面。容重缺少直接可见近红外吸收特征，分别预测浓度与容重后计算储量也可能累积误差，因此研究检验贯入式原位光谱与小样本模型能否支持深层碳储量估计。

## 方法
在贯入探头内集成两台低成本光谱仪，采集350–2200 nm反射光谱，并在探头尖端同步记录水分信号和贯入深度。经波段裁切、光谱拼接、平滑与标准正态变量处理，以前5个主成分连同深度、水分信号输入 PLSR、Cubist 与 TabPFN。采用留一土芯验证，比较先预测 SOC 和容重再计算储量、以及直接预测储量两条路线，并将剖面转换为累积土质量坐标。

## 实验与结果
试验在澳大利亚新南威尔士州 Greendale 的悉尼大学 John Bruce Pye Farm 进行，共19个土芯、172个样本，按10 cm间隔取样，最深至1 m。TabPFN 的间接碳储量估计 R²=0.73、CCC=0.85，直接估计同为 R²=0.73、CCC=0.84，整体优于 PLSR 和 Cubist。容重预测仍较弱，最佳 CCC=0.46、RMSE=0.12 g/cm³；碳储量预测的表土 RPIQ=2.67，底土仅0.97。预测区间覆盖率合理，但区间较宽。

## 贡献与局限
贡献是将低成本原位剖面光谱、小样本基础模型与等效土质量核算结合，展示不必逐项预测容重也能估计储量的可能性。作者指出样本仅来自单个农场，容重范围较窄，直接预测成功可能具有地点特异性；高低碳随深度分布也可能抬高总体指标，底土表现明显较差。宽预测区间和有限样本限制实用精度，仍需跨土类、水分和管理条件验证，含砾石土壤还需计入粗颗粒影响。

---
DOI: 10.1016/j.compag.2026.112737 | 📄 [COMPAG_2026_public_j.compag.2026.112737.pdf](papers/COMPAG_2026_public_j.compag.2026.112737.pdf)
