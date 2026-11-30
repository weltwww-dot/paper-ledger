# NFGTN: A node-fusion graph transformer network for non-destructive estimation of glucoraphanin content in broccoli leaves using RGB-D imaging 总结

## 基本信息
- **标题**: NFGTN: A node-fusion graph transformer network for non-destructive estimation of glucoraphanin content in broccoli leaves using RGB-D imaging
- **作者**: Yang Li、Lukang Shi、Xu Bao 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112453
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112453 | 📄 [LOCAL_10.1016_j.compag.2026.112453.pdf](papers/LOCAL_10.1016_j.compag.2026.112453.pdf)
## 一句话概括
研究通过融合RGB外观与深度结构的图Transformer，非破坏估计西兰花叶片的萝卜硫苷含量。

## 问题与动机
萝卜硫苷是营养品质指标，常规化学检测耗时且破坏样本。早期育种筛选与栽培管理需要更便利的生化性状估计手段。

## 方法
在室内水培条件下采集105个幼苗批次样本的RGB-D图像，并以同批叶片的HPLC检测作为参照。离线构建植物区域图，在节点层融合视觉特征与几何描述，再经图传播和局部、全局联合读出回归含量。

## 实验与结果
五折交叉验证中，模型RMSE为0.1369、R²为0.9232、RPD为3.8239。其误差低于所比较的RGB及RGB-D方法，与基于平均光谱的高光谱模型相比也有竞争力。

## 贡献与局限
贡献是通过区域对应和节点融合利用植物空间结构，支持营养品质表型分析。数据规模小且环境受控，标签按批次登记，离线建图也增加部署开销。

---
DOI: 10.1016/j.compag.2026.112453 | 📄 [LOCAL_10.1016_j.compag.2026.112453.pdf](papers/LOCAL_10.1016_j.compag.2026.112453.pdf)
