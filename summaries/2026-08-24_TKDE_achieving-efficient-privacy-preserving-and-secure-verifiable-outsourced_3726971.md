# Achieving Efficient, Privacy-Preserving and Secure Verifiable Outsourced Database 总结

## 基本信息
- **标题**: Achieving Efficient, Privacy-Preserving and Secure Verifiable Outsourced Database
- **作者**: Wenqi Zhang、Xiong Li、Ruyu Yan 等
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-08-24
- **日期来源**: Date of publication 24 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1109/tkde.2026.3726971 | 📄 [LOCAL_10.1109_tkde.2026.3726971.pdf](papers/LOCAL_10.1109_tkde.2026.3726971.pdf)
## 一句话概括
PSVDB 结合矩阵承诺、同态加密和代理重加密,使外包数据库查询同时具备隐私和结果可验证性。

## 问题与动机
许多可验证数据库只验证完整性,却暴露存储内容或查询位置;加强隐私后计算和通信成本又难以接受。

## 方法
Merkle-vector matrix commitment 把 Merkle 树与向量承诺结合;服务器在密文查询索引上生成证明,用户验证后通过代理重加密获得数据。

## 实验与结果
安全分析覆盖数据安全、查询隐私及结果可验证性;评估中一个数据库配置在线查询需10.20秒,明显快于比较方案。

## 贡献与局限
验证结果依赖论文给定密码学假设和查询模型;秒级查询仍有实际时延,不能据相对加速直接视为通用低延迟数据库。

---
DOI: 10.1109/tkde.2026.3726971 | 📄 [LOCAL_10.1109_tkde.2026.3726971.pdf](papers/LOCAL_10.1109_tkde.2026.3726971.pdf)
