# An intelligent dual-agent reinforcement learning framework for DDoS attack detection 总结

## 基本信息
- **标题**: An intelligent dual-agent reinforcement learning framework for DDoS attack detection
- **作者**: Wenyao Zhu、Jun Zhou、Mei Yang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-17
- **日期来源**: Available online 17 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.neunet.2026.109834 | 📄 [LOCAL_10.1016_j.neunet.2026.109834.pdf](papers/LOCAL_10.1016_j.neunet.2026.109834.pdf)
## 一句话概括
双智能体强化学习将主动标注与 DDoS 检测结合,提高防御模型的样本使用效率与可解释性。

## 问题与动机
医疗物联网需要及时识别异常流量,但标签成本、类别失衡和黑箱判断阻碍实际应用。

## 方法
第一智能体选择信息量大的待标注样本,第二智能体判别流量;结合熵正则策略优化、少数类奖励、LIME 特征解释和超参数优化。

## 实验与结果
在 KDDCup99、ISCX-UNB、DARPA、CICDDoS 上准确率依次为 94.628%、95.917%、95.746%、96.618%;对应 F-measure 为 93.176%、94.486%、94.815%、94.159%。

## 贡献与局限
贡献是联合样本选择、可解释特征与失衡处理;当前结果来自公开流量基准,多类威胁区分与在线持续适应仍列为未来工作,不能等同于已完成医院部署验证。

---
DOI: 10.1016/j.neunet.2026.109834 | 📄 [LOCAL_10.1016_j.neunet.2026.109834.pdf](papers/LOCAL_10.1016_j.neunet.2026.109834.pdf)
