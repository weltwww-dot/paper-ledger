# Architecture-agnostic knowledge distillation for machine-learning interatomic potentials 总结

## 基本信息
- **标题**: Architecture-agnostic knowledge distillation for machine-learning interatomic potentials
- **作者**: Chen Wang、Siyu Hu、Guangming Tan 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-09
- **日期来源**: Available online 9 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109742 | 📄 [NN_2026_public_j.neunet.2026.109742.pdf](papers/NN_2026_public_j.neunet.2026.109742.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
联合原子能量与能量 Hessian 蒸馏,使不同架构的小型原子间势保留教师的局部物理信息。

## 问题与动机
大型原子基础模型推理慢且占内存,而特定化学子域可能只需小模型;隐藏层差异又妨碍常规蒸馏。

## 方法
不对齐架构内部特征,而同时对齐逐原子能量分解与势能曲率,分别传递局部分解先验和几何稳定性。

## 实验与结果
匹配训练条件下,相对 Hessian 蒸馏基线,SPICE 和 MPtrj 能量精度平均改善 48.3% 与 6.7%,保持力精度;教师学生配对参数减少 79%–98%。

## 贡献与局限
无需架构专属投影,但要求兼容的逐原子能量与坐标导数,学生主要面向目标化学子域,不能假定保留教师全部跨体系泛化。

---
DOI: 10.1016/j.neunet.2026.109742 | 📄 [NN_2026_public_j.neunet.2026.109742.pdf](papers/NN_2026_public_j.neunet.2026.109742.pdf)
