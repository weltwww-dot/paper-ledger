# Integrating AquaCrop-OSPy and machine learning to develop transferable surrogates for balancing wheat yield–irrigation trade-offs under deficit irrigation in semi-arid NW India 总结

## 基本信息
- **标题**: Integrating AquaCrop-OSPy and machine learning to develop transferable surrogates for balancing wheat yield–irrigation trade-offs under deficit irrigation in semi-arid NW India
- **作者**: Divyam Garg、Hemant Kumar
- **期刊 / 会议**: Agricultural Water Management 2026
- **卷期 / 文章号**: 336（2026），文章号 110820
- **发表**: 2026-09-28
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.agwat.2026.110820
- **PDF**: [AWM_2026_public_j.agwat.2026.110820.pdf](papers/AWM_2026_public_j.agwat.2026.110820.pdf)

## 一句话概括
研究以AquaCrop-OSPy模拟训练树模型代理，快速评估印度西北部小麦产量与灌溉量的权衡及跨区迁移。

## 问题与动机
过程模型逐地率定和大量情景计算耗时。缺资料地区需要更轻便的工具，但必须分清模拟复现精度与真实产量预测能力。

## 方法
用两个源地区26季模拟训练随机森林和XGBoost，分别预测相对产量与灌溉量。按年份切分训练测试，开展双向跨区迁移，并在第三个未见地区检查响应曲线的一致性。

## 实验与结果
同区代理测试R²均超过0.90，Mahendragarh训练的XGBoost跨区表现更好。底层作物模型对两区历史实测产量的R²仅0.44和0.54，第三地区评估也未验证实测预测精度。

## 贡献与局限
低维代理为快速筛选亏缺灌溉方案提供途径，保留了过程模型的非线性响应。其可靠性继承原模型偏差，且假设区内条件均一、历史天气可预知，实际应用仍需独立验证。

---
DOI: 10.1016/j.agwat.2026.110820 | 📄 [AWM_2026_public_j.agwat.2026.110820.pdf](papers/AWM_2026_public_j.agwat.2026.110820.pdf)
