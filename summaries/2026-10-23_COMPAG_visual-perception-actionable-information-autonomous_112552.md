# From visual perception to actionable information for autonomous harvesting robots: A review 总结

## 基本信息
- **标题**: From visual perception to actionable information for autonomous harvesting robots: A review
- **作者**: Long Gao、Pengfei Wang、Lixing Liu 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号112552
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112552 | 📄 [COMPAG_2026_visual-perception-actionable-information-autonomous_112552.pdf](papers/COMPAG_2026_visual-perception-actionable-information-autonomous_112552.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
综述将采摘视觉组织为检测分割、三维定位、任务姿态和环境重建四类信息产品，提出可行动性检查与三级评价框架，揭示高模块精度到可靠闭环采收之间的证据断层。

## 问题与动机
采摘机器人不仅需要看见果实，还需要让目标身份、坐标、操作几何和周围空间信息在规划与执行中持续有效。现有研究的数据、指标和系统边界不同，检测精度、定位误差与采摘成功率常被混用，难以判断视觉进步是否真正支持田间执行；研究因此关注感知输出跨模块传递后是否仍可供下游行动。

## 方法
2026年6月20日在 Web of Science Core Collection 和 Scopus 检索，以 S 表示有物理采摘结果的系统证据、M 表示采摘专用模块、A 表示相邻领域证据，进行提取、独立检查和争议裁决。将视觉产品编码为 D 检测分割、L 度量三维定位、P 姿态及任务几何、E 环境表示；可行动性检查覆盖身份、坐标一致性、几何、场景范围、不确定性、信息时效和下游消费者，三级评价再区分模块性能、接口信息保留与机器人部署。

## 实验与结果
检索得到209条记录、去重后179条，评估169篇全文，最终纳入144篇：51篇 S、63篇 M、30篇 A。对114篇 S/M 进行 D/L/P/E 及适用性编码，另以29项有可识别 D+L 接口的研究做配置审查，并单独建立30系统结果清单。文献覆盖苹果、柑橘、番茄、猕猴桃、草莓等及实验室、温室、田间场景；例如所引 Rong 等番茄温室系统报告72.10%采摘成功率和14.6秒周期，但异质结果不进行合并排名。被审查研究中没有一项证明同时满足在线更新、结果核验和恢复或安全中止的全部 E4 要求。

## 贡献与局限
贡献是把感知与行动的接口要求显式化，并用系统、模块、相邻证据及成熟度编码约束部署结论。研究属于定向叙述综合，结果描述性呈现，29项配置审查为目的性选样，不能据此估计领域普及率；114项适用性描述也不是正式偏倚风险评分。跨研究成功率及时间边界不一，尚不足以支持闭环能力的可比结论，未来需报告目标丢失、重观测、重试、恢复、能耗和端到端延迟。

---
DOI: 10.1016/j.compag.2026.112552 | 📄 [COMPAG_2026_visual-perception-actionable-information-autonomous_112552.pdf](papers/COMPAG_2026_visual-perception-actionable-information-autonomous_112552.pdf)
