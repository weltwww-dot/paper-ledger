# Amplification in Locality-Sensitive Hashing for Webshop Product Deduplication 总结

## 基本信息
- **标题**: Amplification in Locality-Sensitive Hashing for Webshop Product Deduplication
- **作者**: Niels Bos、Adam Wądołowski、Flavius Frasincar
- **期刊 / 会议**: IEEE Transactions on Knowledge and Data Engineering 2026
- **发表**: 2026-09-01
- **日期来源**: Date of publication 1 September 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 人工智能
- **DOI**: 10.1109/tkde.2026.3729858 | 📄 [LOCAL_10.1109_tkde.2026.3729858.pdf](papers/LOCAL_10.1109_tkde.2026.3729858.pdf)
## 一句话概括
利用快速相似性草图与参数化 LSH 放大,提高电商商品去重的效率和候选对质量。

## 问题与动机
缺少统一商品标识时,跨商店去重需要大量两两比较,现有 LSH 候选筛选存在误报和扩展性瓶颈。

## 方法
用 Fast Similarity Sketching 替换 MinHash,并组合 AND/OR 哈希放大;最小化加权误差,平衡假阳性与假阴性并优化候选提取。

## 实验与结果
四家网店数据和 Walmart-Amazon 补充实验表明,组合方案改善 pair quality、pair completeness 和 F1,减少所需哈希函数数目。

## 贡献与局限
所有词仍被等权对待;不同领域的 Jaccard 相似度分布会影响最优阈值,参数需重新校准。

---
DOI: 10.1109/tkde.2026.3729858 | 📄 [LOCAL_10.1109_tkde.2026.3729858.pdf](papers/LOCAL_10.1109_tkde.2026.3729858.pdf)
