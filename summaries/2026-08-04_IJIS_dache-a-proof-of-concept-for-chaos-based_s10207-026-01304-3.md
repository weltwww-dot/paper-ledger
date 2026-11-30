# DaChE: a proof-of-concept for chaos-based database security with dynamic data motion 总结

## 基本信息
- **标题**: DaChE: a proof-of-concept for chaos-based database security with dynamic data motion
- **作者**: Abraham Itzhak Weinberg
- **期刊 / 会议**: International Journal of Information Security 2026
- **发表**: 2026-08-04
- **日期来源**: Crossref published-online，Springer 正式全文及卷 25 交叉核对
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01304-3 | 📄 [IJIS_2026_public_s10207-026-01304-3.pdf](papers/IJIS_2026_public_s10207-026-01304-3.pdf)
- **PDF许可**: [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 一句话概括
DaChE 用混沌运动触发加密分片查询,并报告该概念验证的成本与收敛问题。

## 问题与动机
固定位置和长期不变的访问机制易形成稳定的攻击面。有必要检验引入动态位置后能否保持数据完整与查询能力。

## 方法
将加密分片关联到混沌动力系统,把访问事件绑定到动态碰撞,再聚合局部查询结果。研究用轨迹和只读查询分别检验动力学及功能。

## 实验与结果
10 次试验均观察到正 Lyapunov 指数,均值 0.47、标准差 0.17。相对静态 AES,3–5 分片的执行开销为 22–100 倍,五分片在步数约束内仅一半收敛。

## 贡献与局限
给出可复查的原型与失败现象。缺少正式对手模型下的安全证明,开销和不确定完成时间限制了事务型场景。

---
DOI: 10.1007/s10207-026-01304-3 | 📄 [IJIS_2026_public_s10207-026-01304-3.pdf](papers/IJIS_2026_public_s10207-026-01304-3.pdf)
