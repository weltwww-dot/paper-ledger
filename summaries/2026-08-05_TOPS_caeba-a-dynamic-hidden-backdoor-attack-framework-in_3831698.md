# CAEBA: A Dynamic Hidden Backdoor Attack Framework in Federated Learning 总结

## 基本信息
- **标题**: CAEBA: A Dynamic Hidden Backdoor Attack Framework in Federated Learning
- **作者**: Xiaojun Guo、Guoliang Li、Yun Hu
- **期刊 / 会议**: ACM Transactions on Privacy and Security 2026
- **发表**: 2026-08-05
- **日期来源**: Crossref published-online，与 ACM 正式 PDF 所列 2026 年 8 月相符
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1145/3831698 | 📄 [TOPS_2026_public_3831698.pdf](papers/TOPS_2026_public_3831698.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
CAEBA 评估联邦学习中随训练变化的隐藏后门对多类聚合和检测策略造成的风险。

## 问题与动机
联邦训练不集中原始数据,聚合端难以检查参与者本地学习过程,基于固定模式的检测可能不足以反映动态风险。

## 方法
研究在受控联邦训练环境中比较动态后门威胁和标准场景,在正常分类、异常目标响应与已有防御之间做对照。

## 实验与结果
作者报告在所测试的图像分类和多客户端设定中,正常任务指标与高异常目标响应可以同时出现,说明仅看整体准确率难以发现这类风险。

## 贡献与局限
结果为聚合器和模型检查提出了更严格的鲁棒性测试场景。证据来自受控实验,真实客户端异质性和部署监控对风险的影响仍待验证。

---
DOI: 10.1145/3831698 | 📄 [TOPS_2026_public_3831698.pdf](papers/TOPS_2026_public_3831698.pdf)
