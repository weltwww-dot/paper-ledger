# Echo-DM: Ultrasound marker removal via conditional latent diffusion and region-aware fusion 总结

## 基本信息
- **标题**: Echo-DM: Ultrasound marker removal via conditional latent diffusion and region-aware fusion
- **作者**: Zhiwei Wang、Tao Huang、Wentao Jiang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-10-14
- **日期来源**: Available online 14 October 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109757 | 📄 [LOCAL_10.1016_j.neunet.2026.109757.pdf](papers/LOCAL_10.1016_j.neunet.2026.109757.pdf)
## 一句话概括
Echo-DM 用条件潜在扩散和区域融合去除超声人工标记,同时尽量保留未被遮挡的组织结构。

## 问题与动机
测量卡尺和文字会让下游模型学习捷径;依赖标记掩膜的方法会传递定位错误,直接恢复又容易过度平滑。

## 方法
DiT 条件潜在扩散先生成恢复结果,区域融合模块预测软权重以保留完好输入,再做图像域残差细化;测试时无需外部掩膜。

## 实验与结果
建立 Echo-PAIR 成对临床超声基准,并比较两阶段方法;VAE 版本整体保真度更强,RAE 版本推理更快且标记区域 PSNR 更好。

## 贡献与局限
强调克制编辑与解剖保真,而非只追求视觉清洁;不同版本仍存在速度与质量权衡,生成的遮挡区域不应被当作可证实的原始组织事实。

---
DOI: 10.1016/j.neunet.2026.109757 | 📄 [LOCAL_10.1016_j.neunet.2026.109757.pdf](papers/LOCAL_10.1016_j.neunet.2026.109757.pdf)
