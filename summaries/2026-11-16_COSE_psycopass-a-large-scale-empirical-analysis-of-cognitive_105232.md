# PsyCoPass: A large-scale empirical analysis of cognitive and linguistic structures in password construction 总结

## 基本信息
- **标题**: PsyCoPass: A large-scale empirical analysis of cognitive and linguistic structures in password construction
- **作者**: Zhibin He、Wei Peng、Ziling Wei 等
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-11-16
- **日期来源**: Available online 16 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105232 | 📄 [LOCAL_10.1016_j.cose.2026.105232.pdf](papers/LOCAL_10.1016_j.cose.2026.105232.pdf)
## 一句话概括
PsyCoPass 用区域语言习惯解释为什么一些看似复杂的口令仍呈现高频结构。

## 问题与动机
常见强度计主要看字符或通用词形,容易忽略用户所属语言环境中的拼写及构词规律。

## 方法
作者把口令结构分成多级语义类别,使用确定性解析统计跨区域构词模式,并在独立抽样中与通用强度计对照。

## 实验与结果
数据来自 14 个地区,分析约 20 亿个去重口令。在 14 万条对照样本中,zxcvbn 判强的 45,216 条里有 22,717 条仍落入作者定义的高频区域模式,占 50.24%。

## 贡献与局限
结果支持在授权口令审计中加入区域化风险评估。泄露数据存在服务选择与存活偏差,清洗仅保留 ASCII 表达,多义分词也会影响语义归类。

---
DOI: 10.1016/j.cose.2026.105232 | 📄 [LOCAL_10.1016_j.cose.2026.105232.pdf](papers/LOCAL_10.1016_j.cose.2026.105232.pdf)
