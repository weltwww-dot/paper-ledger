# StomataSeg: Semi-supervised instance segmentation for sorghum stomatal components 总结

## 基本信息
- **标题**: StomataSeg: Semi-supervised instance segmentation for sorghum stomatal components
- **作者**: Zhongtian Huang、Zhi Chen、Zi Huang 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112442
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112442 | 📄 [COMPAG_2026_stomataseg-semi-supervised-instance-segmentation-for_112442.pdf](papers/COMPAG_2026_stomataseg-semi-supervised-instance-segmentation-for_112442.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
StomataSeg通过图像切块和半监督伪标签扩充，实现高粱气孔复合体、保卫细胞与孔隙的联合实例分割。

## 问题与动机
气孔性状有助于研究作物水分利用与胁迫适应。孔隙微小且嵌套于其他结构，整图缩放易丢失细节，而精细人工标注成本高。

## 方法
采集温室五个高粱基因型的活体叶片显微图像，建立人工标注数据。将整图划成重叠小块，以种子模型产生伪标签，经过类别置信度过滤和专家核查后重新训练。

## 实验与结果
切块使最佳实例分割AP从28.30%升至46.10%。加入56,428个伪标签图块后，ConvNeXt-V2模型总体AP达到49.20%，孔隙AP由33.10%升至39.10%。

## 贡献与局限
该流程降低了扩展气孔分割数据的标注负担，并提供多类别评测资源。证据限于高粱和既定成像条件，伪标签仍可能有残余误差，精确孔径测量需要质量控制。

---
DOI: 10.1016/j.compag.2026.112442 | 📄 [COMPAG_2026_stomataseg-semi-supervised-instance-segmentation-for_112442.pdf](papers/COMPAG_2026_stomataseg-semi-supervised-instance-segmentation-for_112442.pdf)
