## 基本信息
- **标题**: The multi-task generative adversarial network model for image segmentation and completion oriented to camellia oleifera fruit
- **作者**: Jiangyi Liu, Zicheng Gao, Xianda Jia et al.
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **发表**: 2026-12-01
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112671
- **PDF**: [LOCAL_10.1016_j.compag.2026.112671.pdf](papers/LOCAL_10.1016_j.compag.2026.112671.pdf)

## 一句话概括
提出面向油茶果的实例分割与轮廓补全串行框架，以 YOWNet 提取果实，再由 CAS-GAN 分阶段恢复被枝叶遮挡的外观，为果实中心定位和面积估计提供更完整的视觉信息。

## 问题与动机
枝叶遮挡使果实分割仅覆盖可见区域，造成中心位置偏移和面积低估，影响采摘与产量评估。完整轮廓的像素标注成本高，直接将复杂果园图像送入补全网络也容易受到背景干扰。

## 方法
以 YOLOv8 为基础加入三维动态卷积和 Wise-IoU 得到 YOWNet，分割后用脚本筛选不完整果实，送入带自适应缩放跳连的生成器与 CBAM 判别器组成的 CAS-GAN。首次补全后再施加随机掩膜并二次补全，以细化边缘；标注流程结合 SAM、OpenCV 筛选和人工清理，从完整果实构建可监督的随机遮挡训练对。

## 实验与结果
在湖南浏阳四块试验地采集 1,000 张图像，筛得 885 张并扩增为 4,425 张，按 8:1:1 划分；补全库含 21,191 个果实样本。与 YOLOv7、YOLOv8 及补全基线 CCGAN、GLCIC 比较，表 2 中 YOWNet 的 mAP 为 89.90%，高于 YOLOv8 的 85.74%，Box_loss 从 0.643 降至 0.523。补全通过随机遮挡完整果实的 SSIM、MSE 及真实遮挡案例评价，CAS-GAN2 的效果优于首次补全和上述补全基线。

## 贡献与局限
研究将果实分割、缺失轮廓筛选和两次补全连接起来，并提供降低轮廓标注成本的数据构建流程。极小目标和严重遮挡仍会漏检，生成结果存在色差与边缘不平滑，真实遮挡样本缺少完整轮廓真值，采摘成功率和最终产量估计精度尚未得到直接验证。

---
DOI: 10.1016/j.compag.2026.112671
