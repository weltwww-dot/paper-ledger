# Transformer prediction of PTO load for preview-informed TD3 energy management in hybrid tractors with range extenders 总结

## 基本信息
- **标题**: Transformer prediction of PTO load for preview-informed TD3 energy management in hybrid tractors with range extenders
- **作者**: Xu Dingmin、Wang Guiyong、Wang Weichao 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112681
- **发表**: 2026-11-19
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112681 | 📄 [LOCAL_10.1016_j.compag.2026.112681.pdf](papers/LOCAL_10.1016_j.compag.2026.112681.pdf)
- **代码**: https://github.com/xksls/Tran-TD3-Hybrid-Tractor-EMS

## 一句话概括
Tran-TD3将Transformer短时PTO负载预览输入TD3，使增程式混合动力拖拉机提前准备机械功率；4类工况最大PTO功率缺口较无预览TD3下降9.50%，单一台架工况下估算油耗较规则控制下降2.07%。

## 问题与动机
拖拉机增程器同时支持电牵引和机械PTO输出，突增的PTO需求可能快于发动机启动与扭矩建立速度，导致瞬态供能不足。仅按当前状态响应难以提前预留功率。研究希望把可解释的短时负载预测融入连续能量管理，并分别检验预测精度、机械供能连续性与燃油收益。

## 方法
轻量Transformer从60 s车速与PTO功率历史预测未来30 s的平均车速、平均PTO功率、高负载水平和负载爬升强度4项特征。TD3将这些预览量与实时SOC和运行状态结合，控制增程器转速、扭矩及运行，提前启动或建立功率。采用田间数据独立预测测试、Simulink多工况比较、C02十随机种子评价及控制器台架测试，燃油按校准发动机特性图估算。

## 实验与结果
田间数据含耕作土、红土和压实硬土，构建6—16 min的C01—C04工况，信号重采样至2 s。时间隔离的独立预测集上未来平均PTO功率MAE为1.743 kW；4工况平均功率和爬升强度MAE分别2.56 kW、0.51 kW/s。较无预览TD3，最大缺口从37.89降至34.29 kW，仿真油耗略升；C02十种子未满足PTO能量比例均值由31.68%降至21.69%。C02台架较规则控制最大缺口从27.10降至22.19 kW，估算油耗从2.806降至2.748 L。

## 贡献与局限
贡献是将低维可解释负载预览用于PTO机械连续供能，清楚区分预测质量与控制收益，并提供代码及数据。改善供能不保证普遍节油，油耗优势仅在所测台架工况得到支持。原文指出尚未建立跨平台、机具、操作者、地区和季节的泛化，台架只有单一动态循环且缺少重复不确定性评估；燃油依赖特性图估计，仍需重复测功和田间验证及预测不确定性处理。

---
DOI: 10.1016/j.compag.2026.112681 | 📄 [LOCAL_10.1016_j.compag.2026.112681.pdf](papers/LOCAL_10.1016_j.compag.2026.112681.pdf)
