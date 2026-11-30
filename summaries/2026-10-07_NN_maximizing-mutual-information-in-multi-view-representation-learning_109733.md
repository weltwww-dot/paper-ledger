# Maximizing mutual information in multi-view representation learning for next POI prediction 总结

## 基本信息
- **标题**: Maximizing mutual information in multi-view representation learning for next POI prediction
- **作者**: Tuohang Li, Jiajing Yu, Jianyong Zhao 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-07
- **日期来源**: Available online 7 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109733 | 📄 [LOCAL_10.1016_j.neunet.2026.109733.pdf](papers/LOCAL_10.1016_j.neunet.2026.109733.pdf)
## 一句话概括
MVMI 用多视图一致性稳固短期移动意图,并以互信息对齐长期偏好与下一兴趣点目标。

## 问题与动机
短期轨迹稀疏、带噪且具有探索性,容易产生不稳定意图;长期习惯又可能偏离当前需要。直接融合两种历史未必对准未来目标,因此需要同时建模随机扰动与偏好漂移。

## 方法
短期轨迹分解为即时和上下文意图,通过高斯扰动生成多视图并约束一致性。互信息目标将整合偏好与训练期真实下一目标对齐,同时预测POI与地理区域,加入分层空间约束。

## 实验与结果
在东京、纽约、洛杉矶、休斯敦4个真实签到集上比较。ACC@1分别24.11%、27.01%、17.21%、18.03%;纽约SSDL为25.07%。并非全部指标领先:纽约ACC@5为55.96%,低于MTNet的57.12%,体现排名不同位置的权衡。

## 贡献与局限
贡献是把短期鲁棒表征与目标对齐分开处理,辅以区域任务和参数共享消融。历史签到数据可能不覆盖开放环境变化,新用户和新地点仍是未来方向;预测相关性也不能视为人的稳定意图或因果行为解释。

---
DOI: 10.1016/j.neunet.2026.109733 | 📄 [LOCAL_10.1016_j.neunet.2026.109733.pdf](papers/LOCAL_10.1016_j.neunet.2026.109733.pdf)
