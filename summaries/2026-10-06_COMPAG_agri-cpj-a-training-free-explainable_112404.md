# Agri-CPJ: A training-free explainable framework for agricultural pest diagnosis using Caption-Prompt-Judge and LLM-as-a-Judge 总结

## 基本信息
- **标题**: Agri-CPJ: A training-free explainable framework for agricultural pest diagnosis using Caption-Prompt-Judge and LLM-as-a-Judge
- **作者**: Wentao Zhang、Qi Zhang、Mingkun Xu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112404
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112404 | 📄 [LOCAL_10.1016_j.compag.2026.112404.pdf](papers/LOCAL_10.1016_j.compag.2026.112404.pdf)
## 一句话概括
Agri-CPJ通过先描述可见症状、再生成候选回答并交由语言模型评判的流程，改善无需参数训练的作物病害图像诊断。

## 问题与动机
视觉语言模型可能误认作物或病害，正确答案也常缺少可核查依据。将中间形态观察写出来，可帮助使用者定位诊断出错的环节。

## 方法
视觉模型先生成不含确定病名的结构化描述，质量检查不通过时只修订一次。结合少量示例生成两个互补候选回答，再由独立文本评判模型依据领域标准择优，并开展消融与跨基准测试。

## 实验与结果
CDDMBench上，GPT-5-mini描述配合GPT-5-Nano的完整流程，将病害分类准确率由11.00%提高到33.70%。相同流程在AgMMU选择题达到77.84%，评判步骤的收益随任务变化。

## 贡献与局限
框架提供可检查的描述与选择理由，展示了显式中间表征的价值。书面理由并未被验证为真实因果解释，早期弱症状和混合感染仍难识别，管理建议也缺少外部来源支撑。

---
DOI: 10.1016/j.compag.2026.112404 | 📄 [LOCAL_10.1016_j.compag.2026.112404.pdf](papers/LOCAL_10.1016_j.compag.2026.112404.pdf)
