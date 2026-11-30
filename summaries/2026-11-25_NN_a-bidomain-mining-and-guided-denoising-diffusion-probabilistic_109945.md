# A bidomain mining and guided denoising diffusion probabilistic model for face sketch-to-photo synthesis 总结

## 基本信息
- **标题**: A bidomain mining and guided denoising diffusion probabilistic model for face sketch-to-photo synthesis
- **作者**: Miaosen Xu、Yanfei Liu、Yufei Long
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-25
- **日期来源**: Available online 25 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109945 | 📄 [LOCAL_10.1016_j.neunet.2026.109945.pdf](papers/LOCAL_10.1016_j.neunet.2026.109945.pdf)
## 一句话概括
BMG-DDPM 联合频域与空间域引导扩散去噪,兼顾素描转照片的真实感与身份一致性。

## 问题与动机
素描缺少照片的纹理和颜色,跨模态映射容易损坏面部结构;单纯空间特征难以兼顾几何轮廓与细节。

## 方法
FGR 模块分别处理幅度与相位以缩小模态差异,RAF 残差注意力强调眼睛、唇线等身份关键结构;多项重建与感知约束共同训练。

## 实验与结果
在 CUHK Student、AR、XM2VTS、CUFSF 和 WildSketch 五个数据集比较合成质量及人脸识别表现,并通过模块消融验证两种引导的互补作用。

## 贡献与局限
贡献是将频谱分解与局部身份结构保护结合。稀疏素描中的高频细节仍有歧义,采样效率尚不足,作者将加速推理列为后续工作。

---
DOI: 10.1016/j.neunet.2026.109945 | 📄 [LOCAL_10.1016_j.neunet.2026.109945.pdf](papers/LOCAL_10.1016_j.neunet.2026.109945.pdf)
