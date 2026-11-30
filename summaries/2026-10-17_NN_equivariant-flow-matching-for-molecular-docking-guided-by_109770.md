# Equivariant flow matching for molecular docking guided by ligand–protein interactions 总结

## 基本信息
- **标题**: Equivariant flow matching for molecular docking guided by ligand–protein interactions
- **作者**: Zhiguang Fan、Yuedong Yang、Xiang Li 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-17
- **日期来源**: Available online 17 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109770 | 📄 [LOCAL_10.1016_j.neunet.2026.109770.pdf](papers/LOCAL_10.1016_j.neunet.2026.109770.pdf)
## 一句话概括
IFMDock 在分子对接的生成过程中纳入相互作用约束,以较少推理步骤生成更合理的结合姿态。

## 问题与动机
深度对接常生成几何不合理姿态,后处理和大量采样评分又增加成本并可能破坏已有相互作用。

## 方法
采用等变流匹配直接建模三维姿态,生成过程同时参考配体与蛋白相互作用和物理合理性,而非仅靠生成后修正。

## 实验与结果
PoseBusters 和 DeepDockingDare 基准比较 RMSD 精度、物理有效性、内部坐标一致性与重复采样表现,显示精度和计算效率的折中优势。

## 贡献与局限
贡献是将几何对称性和相互作用信息统一到生成过程;评估属于 native docking 设置,未证明对未知结合口袋、蛋白大幅柔性变化或真实药效的普遍有效性。

---
DOI: 10.1016/j.neunet.2026.109770 | 📄 [LOCAL_10.1016_j.neunet.2026.109770.pdf](papers/LOCAL_10.1016_j.neunet.2026.109770.pdf)
