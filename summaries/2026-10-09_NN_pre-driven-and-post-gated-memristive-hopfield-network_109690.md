# Pre-driven and post-gated memristive Hopfield network: Dynamics, FPGA realization and image encryption 总结

## 基本信息
- **标题**: Pre-driven and post-gated memristive Hopfield network: Dynamics, FPGA realization and image encryption
- **作者**: Zining Xiong, Jingru Sun, Jiqi He 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-09
- **日期来源**: Available online 9 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.neunet.2026.109690 | 📄 [LOCAL_10.1016_j.neunet.2026.109690.pdf](papers/LOCAL_10.1016_j.neunet.2026.109690.pdf)
## 一句话概括
将突触前驱动和突触后门控分开建模,在紧凑忆阻 Hopfield 网络中研究混沌动力学及数字硬件实现。

## 问题与动机
许多忆阻突触把前后神经活动合成单一刺激,难以解释二者的不同功能。论文希望在不扩大网络维数的前提下,考察这种功能分工如何改变神经网络的动力行为。

## 方法
突触前活动驱动内部状态,突触后活动非线性调节更新方向和幅度;把突触嵌入双神经元 MHNN。结合平衡点、分岔、Lyapunov 指数和吸引域分析,并在 FPGA 上验证轨迹,再以彩色图像加密展示混沌序列用途。

## 实验与结果
数值分析观察到可变翼混沌吸引子、参数依赖转变及共存吸引子。Xilinx Zynq-7000 使用32位定点 Q8.24实现;Peppers 图像红通道水平邻接相关系数由0.98153降至−0.00210,说明所测密文的局部像素相关性降低。

## 贡献与局限
贡献是可解释的前后突触调节机制及从仿真到 FPGA 的验证。模型仅含两个神经元,尚不能代表大规模生物神经系统;图像统计量和密钥敏感性测试也不等于通用密码安全证明。

---
DOI: 10.1016/j.neunet.2026.109690 | 📄 [LOCAL_10.1016_j.neunet.2026.109690.pdf](papers/LOCAL_10.1016_j.neunet.2026.109690.pdf)
