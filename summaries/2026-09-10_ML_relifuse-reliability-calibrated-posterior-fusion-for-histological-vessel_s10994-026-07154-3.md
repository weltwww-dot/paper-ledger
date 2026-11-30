# ReliFuse: Reliability-Calibrated Posterior Fusion for Histological Vessel Segmentation 总结

## 基本信息
- **标题**: ReliFuse: Reliability-Calibrated Posterior Fusion for Histological Vessel Segmentation
- **作者**: Truong P. Le、Truong N. Nguyen、Vinh Le H. Tran 等
- **期刊 / 会议**: Machine Learning 2026
- **发表**: 2026-09-10
- **日期来源**: Published online: 10 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1007/s10994-026-07154-3 | 📄 [LOCAL_10.1007_s10994-026-07154-3.pdf](papers/LOCAL_10.1007_s10994-026-07154-3.pdf)
## 一句话概括
ReliFuse 校准多个冻结分割专家的局部可信度,改进肺组织切片中的血管轮廓。

## 问题与动机
人工勾画血管耗时,现有模型的漏检和误检又分布在不同区域,简单平均可能掩盖局部较可靠的判断。

## 方法
从已经缓存的概率图构造专家一致性与局部状态特征,在对数几率空间汇总证据,再对分歧较大的区域加上有界修正。

## 实验与结果
公开肺组织切片数据的匹配比较中,ReliFuse 的主重叠指标位于最前。与最强学习式融合头的 Dice 和 IoU 差距较小,收益更集中于专家分歧大和血管结构密集的样本。

## 贡献与局限
为共享固定专家的场景提供了可重复的后验融合对照。结论仍依赖当前切片数据、专家组合及批次划分,跨机构和组织类型的迁移待测。

---
DOI: 10.1007/s10994-026-07154-3 | 📄 [LOCAL_10.1007_s10994-026-07154-3.pdf](papers/LOCAL_10.1007_s10994-026-07154-3.pdf)
