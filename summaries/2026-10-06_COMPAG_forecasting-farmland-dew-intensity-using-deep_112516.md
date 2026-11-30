# Forecasting farmland dew intensity using deep learning models optimized via an improved snow goose algorithm 总结

## 基本信息
- **标题**: Forecasting farmland dew intensity using deep learning models optimized via an improved snow goose algorithm
- **作者**: Yingying Xu、Ziye Lv、Yi Zhang 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112516
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112516 | 📄 [LOCAL_10.1016_j.compag.2026.112516.pdf](papers/LOCAL_10.1016_j.compag.2026.112516.pdf)
## 一句话概括
研究构建分解、深度学习与群智能优化结合的模型，提前12小时预测农田次晨露水强度。

## 问题与动机
适量露水有利于叶面吸收，过多露水则可能妨碍授粉并增加病害风险。传统线性和物理模型多需结露期间数据，难以为次日作业提前提供依据。

## 方法
采用吉林梨树玉米田2011–2021年露水及气象观测，按时间划分1030组建模与299组检验数据。先以VMD分解非平稳信号，再由CNN、BiLSTM与SVM组合预测，并用改进雪雁算法搜索超参数。

## 实验与结果
检验中R²为0.9266，RMSE为0.0061 mm、MAPE为7.15%。线性与物理基线的R²分别为0.3926和0.3061。模型最高预测露量为0.116 mm，接近实测最大值0.120 mm，较好覆盖高露量区间。

## 贡献与局限
工作展示了利用白天气象信息预报次晨露量的可行性，可为作业时间判断提供参考。结论限于单地玉米田，依赖连续优质观测且计算开销较高，不能直接外推到其他气候与作物。

---
DOI: 10.1016/j.compag.2026.112516 | 📄 [LOCAL_10.1016_j.compag.2026.112516.pdf](papers/LOCAL_10.1016_j.compag.2026.112516.pdf)
