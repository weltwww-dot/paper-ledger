# KAPI-LM: kernel-adaptive physics-informed learning machines for PDEs 总结

## 基本信息
- **标题**: KAPI-LM: kernel-adaptive physics-informed learning machines for PDEs
- **作者**: Vikas Dwivedi、Balaji Srinivasan、Monica Sigovan 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-12
- **日期来源**: Available online 12 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109740 | 📄 [LOCAL_10.1016_j.neunet.2026.109740.pdf](papers/LOCAL_10.1016_j.neunet.2026.109740.pdf)
## 一句话概括
KAPI-LM 让大规模径向基核共享少量几何变量,以可控复杂度求解偏微分方程。

## 问题与动机
物理神经求解器的表示难解释,而核方法观察到许多核几何会协同变化,未必都需独立自由度。

## 方法
保留全部物理核及独立展开系数,压缩核几何;分别以联合优化、变量投影和任务条件元学习构造 cSPINN、cPIELM、Meta-cSPINN。

## 实验与结果
在线性、非线性、参数化、耦合与多尺度 PDE 上检验固定核分辨率下的几何压缩;理论量化共享造成的逼近误差,残差可指示需释放共享的位置。

## 贡献与局限
将几何自由度作为可解释的建模选择;共享程度的上限依赖具体方程,优化策略也会得到不同几何,压缩不能无条件保持精度。

---
DOI: 10.1016/j.neunet.2026.109740 | 📄 [LOCAL_10.1016_j.neunet.2026.109740.pdf](papers/LOCAL_10.1016_j.neunet.2026.109740.pdf)
