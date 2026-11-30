# Design methodology of clock signal manipulation detectors in FPGAs and ASICs to strengthen vulnerable cryptosystems against fault injection 总结

## 基本信息
- **标题**: Design methodology of clock signal manipulation detectors in FPGAs and ASICs to strengthen vulnerable cryptosystems against fault injection
- **作者**: Francisco Eugenio Potestad-Ordóñez、Erica Tena-Sánchez、José Miguel Mora-Gutiérrez 等
- **期刊 / 会议**: International Journal of Information Security 2026
- **发表**: 2026-08-18
- **日期来源**: Published online: 18 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01316-z | 📄 [IJIS_2026_public_s10207-026-01316-z.pdf](papers/IJIS_2026_public_s10207-026-01316-z.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
轻量硬件检测器监控异常时钟,减少加密电路在故障注入时继续输出的风险。

## 问题与动机
受面积和时序限制的密码芯片需要能在现场发现瞬时物理扰动,冗余设计又可能带来较大开销。

## 方法
把检测模块并行集成进 AES 与 Trivium,在 Artix-7 100T FPGA 和 TSMC 90 nm ASIC 实现上评估时钟异常检测,并测试电磁扰动。

## 实验与结果
作者报告在覆盖的时钟与电磁试验设置中达到 100% 检出,时钟试验超过 100 万次,测得面积代价较小且无频率损失。

## 贡献与局限
给硬件实现提供了两类平台上的实测证据。结论受芯片工艺、扰动范围和传感位置约束,对未覆盖的物理攻击条件仍需要实测。

---
DOI: 10.1007/s10207-026-01316-z | 📄 [IJIS_2026_public_s10207-026-01316-z.pdf](papers/IJIS_2026_public_s10207-026-01316-z.pdf)
