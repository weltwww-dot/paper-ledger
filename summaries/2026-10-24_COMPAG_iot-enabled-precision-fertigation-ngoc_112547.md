# IoT-Enabled precision fertigation for Ngoc Linh ginseng house Cultivation: Hydraulic–Electronic Co-Design and Edge–Gateway validation 总结

## 基本信息
- **标题**: IoT-Enabled precision fertigation for Ngoc Linh ginseng house Cultivation: Hydraulic–Electronic Co-Design and Edge–Gateway validation
- **作者**: Hieu-Trung Nguyen、Thanh Q. Nguyen、Thanh-Nhan Le 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254，文章号112547
- **发表**: 2026-10-24
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112547 | 📄 [LOCAL_10.1016_j.compag.2026.112547.pdf](papers/LOCAL_10.1016_j.compag.2026.112547.pdf)
## 一句话概括
面向玉灵参设施栽培的低流量水肥原型联通水力、电气保护与 LoRa 边缘—网关控制，验证了高均匀度输送和可靠操作，但未验证作物生长收益。

## 问题与动机
玉灵参需要稳定根区水分、温和养分输送和较少人工扰动，通用监测或泵开关系统不足以保证多层栽培架上的水肥均匀性与故障安全。研究希望同时验证水力分配、电气执行、溶液目标跟踪及通信控制，而非仅展示联网功能。

## 方法
将300 L营养液箱、750 W泵、过滤、压力监测与补偿滴头组成低流量水力网络，结合电磁阀、电气保护、嵌入式感知、LoRa 节点、ESP32网关和网页监督。按当地栽培实践假设进行供水设计，形成每天两次、每次54 L的事件和216 L/h设计流量；评价滴头流量、低四分位分布均匀度、EC/pH、基质增湿、报文传送及规则故障响应。

## 实验与结果
原型覆盖5个栽培架、15个架—层分区、45个盘和180个压力补偿滴头。验证平均滴头流量1.21 L/h，流量变异系数1.45%，低四分位分布均匀度97.26%；EC目标偏差平均1.67%，pH偏差0.04，基质水分平均增加8.5%，没有记录到过饱和事件。报文送达率97.42%–100%，端到端延迟20.6–36.4 ms，远程控制和规则故障响应成功率99.67%–100%。

## 贡献与局限
贡献是围绕药用作物需求联合设计并量化验证低流量输送、保护执行与数字监督。0.6 L/植株当量/日和60%–70%基质含水目标是原型定容假设，不是本文证实的农艺最优值，180个滴头也不等于验证了180株生长表现。仍需多季试验检验堵塞、盐分、传感漂移、存活、根茎和药用品质；能耗为额定负荷估算，尚待实测功率记录。

---
DOI: 10.1016/j.compag.2026.112547 | 📄 [LOCAL_10.1016_j.compag.2026.112547.pdf](papers/LOCAL_10.1016_j.compag.2026.112547.pdf)
