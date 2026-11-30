# Data and context matter: towards generalizing AI-based software vulnerability detection 总结

## 基本信息
- **标题**: Data and context matter: towards generalizing AI-based software vulnerability detection
- **作者**: Rijha Safdar、Danyail Mateen、Syed Taha Ali 等
- **期刊 / 会议**: International Journal of Information Security 2026
- **发表**: 2026-08-20
- **日期来源**: Published online: 20 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01282-6 | 📄 [IJIS_2026_public_s10207-026-01282-6.pdf](papers/IJIS_2026_public_s10207-026-01282-6.pdf)
- **PDF许可**: [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 一句话概括
VulGate 把训练样本质量和跨项目测试纳入漏洞检测模型的对照评价。

## 问题与动机
重复样本、标签噪声及训练测试项目重合可抬高结果,导致模型换到陌生代码库后失效。

## 方法
去除重复和误标,补充较新的漏洞、困难例和元数据,设计专用跨项目测试。对照编码器与仅解码器架构。

## 实验与结果
论文报告其模型在 BigVul 上召回提高 6.8%,编码器在所测设置中表现更好,且经改进数据训练的模型在未见项目上更稳。

## 贡献与局限
把数据质量与架构选择拆成可比较的因素。结果依赖已知漏洞标签、测试项目覆盖和相应代码表示,不能作为任意生产代码的检出保证。

---
DOI: 10.1007/s10207-026-01282-6 | 📄 [IJIS_2026_public_s10207-026-01282-6.pdf](papers/IJIS_2026_public_s10207-026-01282-6.pdf)
