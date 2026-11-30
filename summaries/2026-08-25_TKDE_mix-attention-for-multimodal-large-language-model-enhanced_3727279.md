# Mix-Attention for Multimodal Large Language Model-Enhanced Sequential Recommendation 总结

## 基本信息
- **标题**: Mix-Attention for Multimodal Large Language Model-Enhanced Sequential Recommendation
- **作者**: Shenghao Yang、Zhiqiang Guo、Weizhi Ma 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-25
- **日期来源**: Date of publication 25 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3727279 | 📄 [LOCAL_10.1109_tkde.2026.3727279.pdf](papers/LOCAL_10.1109_tkde.2026.3727279.pdf)
## 一句话概括
MASER 将推荐知识注入多模态大模型,并以 Mix-Attention 同时建模模态内偏好与跨模态交互。

## 问题与动机
通用模态编码器缺乏商品共现等推荐知识,已有序列模型难以同时保留模态独立模式与交互关系。

## 方法
使用商品关系指令微调 MLLM 得到推荐导向表示,再以混合注意力处理历史物品的多模态序列。

## 实验与结果
多个公开数据集上优于所比较多模态序列推荐方法;消融支持知识注入与精细偏好建模各自的作用。

## 贡献与局限
验证集中于离线序列推荐;真实线上收益及指令微调的资源成本仍需独立评估。

---
DOI: 10.1109/tkde.2026.3727279 | 📄 [LOCAL_10.1109_tkde.2026.3727279.pdf](papers/LOCAL_10.1109_tkde.2026.3727279.pdf)
