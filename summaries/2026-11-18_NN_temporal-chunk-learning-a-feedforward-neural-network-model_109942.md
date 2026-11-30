# Temporal chunk learning: a feedforward neural network model coupled with anti-Hebbian and self-supervised learning 总结

## 基本信息
- **标题**: Temporal chunk learning: a feedforward neural network model coupled with anti-Hebbian and self-supervised learning
- **作者**: Huani Zhao、Xiaochuan Pan、Yihong Wang 等
- **期刊 / 会议**: Neural Networks 2026
- **发表**: 2026-11-18
- **日期来源**: Available online 18 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1016/j.neunet.2026.109942 | 📄 [LOCAL_10.1016_j.neunet.2026.109942.pdf](papers/LOCAL_10.1016_j.neunet.2026.109942.pdf)
## 一句话概括
ASFNN 通过反 Hebbian 记忆痕迹和自监督学习,在无外部标签的序列中形成组块及其边界表征。

## 问题与动机
行为实验已显示人会自动提取序列规律,但组块内部、边界和末尾刺激如何由神经群体编码仍不清楚。

## 方法
三层前馈网络含两条输入到整合层的权重通路:局部反 Hebbian 更新保留序列痕迹,内部教师信号驱动自监督权重;比较当前与过去输出形成学习信号。

## 实验与结果
组块识别仿真中,整合层出现组块和非组块选择性神经元;两条通路分别强调组块元素/边界与末尾元素,补充实验检验多组块和分布式输入。

## 贡献与局限
为稳定时间规律提供简明机制解释;长组块、重排及自然噪声输入泛化有限,反向传播也不完全符合生物局部可塑性。

---
DOI: 10.1016/j.neunet.2026.109942 | 📄 [LOCAL_10.1016_j.neunet.2026.109942.pdf](papers/LOCAL_10.1016_j.neunet.2026.109942.pdf)
