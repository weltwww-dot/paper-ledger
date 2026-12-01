## 基本信息
- **标题**: Optimal any-angle path planning in static and dynamic environments
- **作者**: Yiyuan Zou, Clark Borst
- **期刊 / 会议**: Artificial Intelligence 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.artint.2026.104642
- **PDF**: [OA_10.1016_j.artint.2026.104642.pdf](papers/OA_10.1016_j.artint.2026.104642.pdf)
- **代码**: https://github.com/yiyuanzou/zeta-sipp

## 一句话概括
提出静态 Zeta* 和动态 Zeta*-SIPP，在保留任意角路径最优性的同时，以椭圆扩展和视野扫描减少搜索及可见性判断开销。

## 问题与动机
网格固定边会限制运动方向，Theta* 等任意角方法虽能缩短路径，却不能普遍保证最优。Anya 的静态性能较强但难直接扩展到移动障碍，而动态最优规划器 TO-AA-SIPP 又需要处理大量非局部连接和重复可见性检查。

## 方法
Elliptical forward expansion 根据路径代价的椭圆几何界逐步扩展必要节点，Field of View 用 shadowcasting 合并可见性计算，并提供从 open 节点反向建立连接及从 closed 节点前向扫描两种实现。静态 Zeta* 进一步限制 taut paths 和障碍角点，动态版本结合 SIPP 的安全时间区间及候选父节点剪枝，在允许等待时保持时间最优性。

## 实验与结果
静态网格实验对比 Anya、Theta* 等规划器，Zeta*-f 达到与 Anya 相近的性能；动态实验对比多种邻域 SIPP、AA-SIPP、TO-AA-SIPP 和 TO-AA-FoV-SIPP。统一 JavaScript 实现在 Node.js v22.19.0、i7-11800H 和 16 GB 内存平台运行，Zeta*-SIPP-f 相比 TO-AA-SIPP 平均约快 24 倍，同时论文证明相应算法的完备性与最优性。

## 贡献与局限
贡献是给出可用于静态及动态网格的统一加速机制，并保留便于扩展的点式搜索节点与严格最优保证。动态场景无法直接依赖静态 taut-path 剪枝，最优搜索仍比次优方法昂贵；非均匀代价地图、三维环境及作为最优多智能体规划底层求解器的应用仍待扩展。

---
DOI: 10.1016/j.artint.2026.104642
