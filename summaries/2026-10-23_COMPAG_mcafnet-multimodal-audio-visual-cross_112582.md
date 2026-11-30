# MCAFNet: A multimodal audio-visual cross-attention fusion network for on-the-branch durian (Durio zibethinus L.) fruit maturity assessment 总结

## 基本信息
- **标题**: MCAFNet: A multimodal audio-visual cross-attention fusion network for on-the-branch durian (Durio zibethinus L.) fruit maturity assessment
- **作者**: Jianping Jing、Zhao Zhang、C. Igathinathane 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254，文章号112582
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112582 | 📄 [LOCAL_10.1016_j.compag.2026.112582.pdf](papers/LOCAL_10.1016_j.compag.2026.112582.pdf)
## 一句话概括
MCAFNet 将榴莲果体、果柄影像与敲击声通过三模态交叉注意力融合，在树上成熟度分类中取得86.27%平均准确率，区域提取与互补信息融合优于整图加音频及其他融合方法。

## 问题与动机
树上榴莲适采成熟度依赖经验判断，外观变化可能滞后于内部成熟，果园光照与遮挡又削弱单视觉方法。敲击声能反映内部机械响应但容易受环境干扰，研究因此探索以果体主视觉信息、果柄表型与声学信息协同表征成熟度，而非简单拼接多源特征。

## 方法
以基于 YOLOv11n、采用 StarNet 主干和 GhostConv 的 SG-YOLO 提取果体与果柄区域；将 Mel 频谱、MFCC、Chroma 堆叠为三通道声学图。使用 ShuffleNetv2 提取各模态特征，对每一目标模态构建其余两模态的联合上下文，通过对称交叉注意力进行交互，再融合完成 ML6、ML7、ML8 三等级分类，并开发面向用户的检测应用。

## 实验与结果
2025年7月20日至8月5日在海南三亚育才生态区立才农场，对六年生 Mon-thong 树上果实采集影像与44.1 kHz敲击声，保留509个独立果实样本，三个等级分别为194、202、113个。果实级分层五折验证中，准确率86.27%±2.32%、macro-F1为85.63%±2.55%，相对最强对照 FDFR-Net 分别提高2.15和2.22个百分点。提取果体和果柄后融合音频，相对整图加音频提高准确率6.07、macro-F1提高5.48个百分点；当前测试硬件完整计算流程平均延迟53.5 ms/样本。

## 贡献与局限
贡献是构建面向树上果实的区域聚焦视听融合流程，实验证实果体为主要信息源，果柄和声学提供补充。样本规模及来源有限，需跨果园、季节、品种与设备独立验证；人工敲击虽统一工具和位置，但未仪器化控制力度。声学在遮挡和弱光下的稳健性尚未直接测试，Chroma 也不保留绝对共振频率；53.5 ms只代表当前测试硬件，嵌入式功耗、内存与长期运行仍待检验。

---
DOI: 10.1016/j.compag.2026.112582 | 📄 [LOCAL_10.1016_j.compag.2026.112582.pdf](papers/LOCAL_10.1016_j.compag.2026.112582.pdf)
