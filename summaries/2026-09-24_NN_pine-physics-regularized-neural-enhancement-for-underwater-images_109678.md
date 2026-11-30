# PINE: Physics-regularized neural enhancement for underwater images and frame-wise video via implicit representation 总结

## 基本信息
- **标题**: PINE: Physics-regularized neural enhancement for underwater images and frame-wise video via implicit representation
- **作者**: Jinxin Shao, Jianming Miao, Haosu Zhang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-09-24
- **日期来源**: Available online 24 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109678 | 📄 [LOCAL_10.1016_j.neunet.2026.109678.pdf](papers/LOCAL_10.1016_j.neunet.2026.109678.pdf)
## 一句话概括
PINE 将水下图像恢复写成连续物理参数场估计,让同一紧凑模型跨分辨率增强图像及逐帧视频。

## 问题与动机
水下衰减和散射随空间变化,固定像素网格模型难以兼顾物理解释与高分辨率推理。直接从单帧分离深度与衰减又存在不可辨识和参数退化问题。

## 方法
坐标 MLP 结合 Fourier 编码与层级图像特征,预测透射率、衰减辅助场和背景光,再经简化成像模型恢复图像。软物理约束维持红、绿、蓝衰减顺序和合理范围,支持无需重训的任意坐标查询。

## 实验与结果
UVEB 上 256×256 标准评估得到 30.28 dB PSNR、0.951 SSIM,原生分辨率为 29.28 dB、0.930;原生全参考评估排除了 3 个尺寸不匹配视频。模型仅 1.07M 参数,Raspberry Pi 5 的增强流水线达到 1080p 25.8 FPS、4K 8.1 FPS;移除物理损失 PSNR 下降 5.57 dB。

## 贡献与局限
贡献是连续参数场、物理正则与边缘部署的联合验证。视频按帧独立处理,没有显式时间建模;4K 延迟主要受 CPU 物理渲染限制,简化模型也未覆盖焦散等高阶现象,尚无正式心理物理用户研究。

---
DOI: 10.1016/j.neunet.2026.109678 | 📄 [LOCAL_10.1016_j.neunet.2026.109678.pdf](papers/LOCAL_10.1016_j.neunet.2026.109678.pdf)
