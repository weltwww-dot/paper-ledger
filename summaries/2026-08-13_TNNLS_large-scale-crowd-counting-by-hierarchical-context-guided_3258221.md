# Large-Scale Crowd Counting by Hierarchical Context Guided Aggregation Network 总结

## 基本信息
- **标题**: Large-Scale Crowd Counting by Hierarchical Context Guided Aggregation Network
- **作者**: Xingyu Gao、Jinyang Xie、Lei Lyu
- **期刊 / 会议**: IEEE Transactions on Neural Networks and Learning Systems 2026
- **发表**: 2026-08-13
- **日期来源**: Date of publication 13 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tnnls.2023.3258221 | 📄 [LOCAL_10.1109_tnnls.2023.3258221.pdf](papers/LOCAL_10.1109_tnnls.2023.3258221.pdf)
## 一句话概括
HCGANet 分层聚合多尺度上下文并抑制背景干扰,生成更准确的大场景人群密度图。

## 问题与动机
连续尺度变化和与人群相似的复杂背景会使 CNN 计数出错,简单融合多尺度特征难以充分利用互补信息。

## 方法
MCEM 扩展各层上下文,HCAM 融合语义和细节,AGM 对人群区域加权并抑制背景,逐层形成密度估计。

## 实验与结果
ShanghaiTech、NWPU-Crowd、JHU-CROWD、UCF_CC_50、UCF-QNRF、WorldExpo’10 六个数据集实验中改善计数与密度估计;消融检验各模块贡献。

## 贡献与局限
其他像素级任务只是论文提出的应用方向,不能当作已验证结论;DOI 含2023但本地正式版首页明确标注2026-08-13首发,应保留日期证据。

---
DOI: 10.1109/tnnls.2023.3258221 | 📄 [LOCAL_10.1109_tnnls.2023.3258221.pdf](papers/LOCAL_10.1109_tnnls.2023.3258221.pdf)
