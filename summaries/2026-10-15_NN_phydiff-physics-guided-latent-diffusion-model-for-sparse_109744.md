# PhyDiff: Physics-guided latent diffusion model for sparse-view CT projection interpolation 总结

## 基本信息
- **标题**: PhyDiff: Physics-guided latent diffusion model for sparse-view CT projection interpolation
- **作者**: Shuo Duan、Xing Wu、Yimin Zhu 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-15
- **日期来源**: Available online 15 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109744 | 📄 [LOCAL_10.1016_j.neunet.2026.109744.pdf](papers/LOCAL_10.1016_j.neunet.2026.109744.pdf)
## 一句话概括
PhyDiff 把稀疏 CT 投影补全视为带角度条件的序列插值,利用物理几何与频谱引导保持结构。

## 问题与动机
逐探测器行补全容易忽略跨行和跨视角关系,角度欠采样则在重建中造成条纹与细节丢失。

## 方法
物理几何自编码器分离邻视角几何形变与残差细节;潜在扩散通过角度条件频谱调制完成去噪。

## 实验与结果
仿真平行束、Walnut 锥束以及 LUNA16 锥束数据同时检验投影保真度与重建结构相似性,在不同采集几何下观察到改善。

## 贡献与局限
把采集角度和低阶几何先验融入生成过程;迭代采样仍昂贵,跨扫描仪泛化及扩散蒸馏有待后续验证。

---
DOI: 10.1016/j.neunet.2026.109744 | 📄 [LOCAL_10.1016_j.neunet.2026.109744.pdf](papers/LOCAL_10.1016_j.neunet.2026.109744.pdf)
