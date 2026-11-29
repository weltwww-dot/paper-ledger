# Hyperspectral olive maturity estimation model for table olives: A non-invasive proof-of-concept study 总结

## 基本信息
- **标题**: Hyperspectral olive maturity estimation model for table olives: A non-invasive proof-of-concept study
- **作者**: Samuel Domínguez-Cid、Julio Barbancho、Diego F. Larios 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112540
- **发表**: 2026-10-13
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112540 | 📄 [COMPAG_2026_hyperspectral-olive-maturity-estimation-model-for_112540.pdf](papers/COMPAG_2026_hyperspectral-olive-maturity-estimation-model-for_112540.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
研究以田间近距高光谱影像估计树上食用橄榄成熟指数，为采收时机判断提供非侵入性依据。

## 问题与动机
经验判断成熟度主观性较强，气候差异也会削弱历史模型的适用性。果实小且受树冠遮挡，适合探索近距成像及降低光谱维度的方案。

## 方法
在同一果园连续三个生长季采集树上影像，以外部颜色对应的成熟指数标注果实。比较ANN、CNN、RNN与不同归一化方法，再筛选重要波段重训模型。

## 实验与结果
测试集上，CNN结合Bandnorm的R²为0.933504，MAPE为6.9201%。输入从204个波段缩减至51个后，测试R²为0.912765、MAPE为8.3695%，说明大量波段可舍弃，但精度有所损失。

## 贡献与局限
工作验证了采前树上成熟度估计及波段压缩的可行性，属于栽培与采收管理范围。样本来自单一果园，颜色标注受视角、阴影和反光影响，作者也指出训练与验证可能共享场景信息。

---
DOI: 10.1016/j.compag.2026.112540 | 📄 [COMPAG_2026_hyperspectral-olive-maturity-estimation-model-for_112540.pdf](papers/COMPAG_2026_hyperspectral-olive-maturity-estimation-model-for_112540.pdf)
