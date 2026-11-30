# Collaborative-Guided Diffusion for Sequential Recommendation 总结

## 基本信息
- **标题**: Collaborative-Guided Diffusion for Sequential Recommendation
- **作者**: Yanwei Xu、Ye Tian、Fangcheng Fu 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-12
- **日期来源**: IEEE 正式 PDF 首页 Date of publication
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3722938 | 📄 [LOCAL_10.1109_tkde.2026.3722938.pdf](papers/LOCAL_10.1109_tkde.2026.3722938.pdf)
## 一句话概括
DCDRec 将用户和物品协同信号引入扩散去噪,提高序列推荐的偏好分布建模能力。

## 问题与动机
现有扩散推荐对目标物品表征不充分,条件多来自序列内部,忽略跨序列协同关系。

## 方法
以交叉注意力得到上下文相关目标嵌入,结合用户同质性与物品亲和性构造双协同条件,迭代去噪生成推荐表示。

## 实验与结果
6个基准数据集上取得优于比较方法的结果,分析支持协同信息与扩散建模结合的有效性。

## 贡献与局限
静态历史序列难以捕获短期漂移与季节性;条件只使用交互信息,尚未利用文本和视觉预训练表示。

---
DOI: 10.1109/tkde.2026.3722938 | 📄 [LOCAL_10.1109_tkde.2026.3722938.pdf](papers/LOCAL_10.1109_tkde.2026.3722938.pdf)
