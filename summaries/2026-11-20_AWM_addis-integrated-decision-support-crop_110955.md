# ADDIS: An integrated decision-support framework for crop-specific drip irrigation design and scheduling using soil–plant–water interactions 总结

## 基本信息
- **标题**: ADDIS: An integrated decision-support framework for crop-specific drip irrigation design and scheduling using soil–plant–water interactions
- **作者**: Hossein Dehghanisanij、Somayeh Emami
- **期刊 / 会议**: Agricultural Water Management 2026
- **卷期 / 文章号**: 338，文章号110955
- **发表**: 2026-11-20
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.agwat.2026.110955 | 📄 [AWM_2026_addis-integrated-decision-support-crop_110955.pdf](papers/AWM_2026_addis-integrated-decision-support-crop_110955.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
ADDIS把作物需水、根区水量平衡和湿润锋模拟用于滴灌布局与调度联合筛选，在伊朗小麦、番茄和洋葱示范中分别节水17.9%、30.0%和21.2%，但每种作物仅有2个独立农场。

## 问题与动机
滴灌性能取决于滴头和支管几何、土壤水力性质及根区发育的匹配，传统设计常将布局、土壤再分配和灌溉制度分开处理。即便水力均匀，湿润区也可能未覆盖有效根区。研究希望建立可解释、无需完整二维数值建模的设计阶段筛选流程，按作物和土壤条件联合选择配置与灌溉量。

## 方法
ADDIS依次完成气候、土壤、作物和设备输入整理，以FAO-56 Penman–Monteith及双作物系数计算需水，结合积温调整发育参数，并按日更新根区水量平衡，在耗水达到管理允许阈值时触发灌溉。再用Philip解析解模拟候选滴灌几何的湿润锋，结合有效根深和根区湿润匹配指标筛选支管间距、滴头间距及调度。其适应性指设计阶段按条件定制，并非实时闭环调节。

## 实验与结果
在伊朗Miandoab平原评价小麦、番茄和洋葱，每种作物2个独立农场，比较ADDIS与常规方案，并在0—30及30—60 cm验证土壤含水量。季灌水量分别由2827降至2320、10000降至7000、11885降至9371 m³/ha；产量分别由5.5升至6.0、93升至105、55升至70 t/ha。相应灌溉水生产率约提高33%、61%和61%。块内数据仅用于描述空间一致性，不能作为额外独立农场重复进行总体推断。

## 贡献与局限
贡献是把系统几何筛选与作物根区、水分过程及调度整合，给出节水与增产并存的农场示范。局限包括每作物仅2个独立农场、单季验证，未直接测量湿润锋几何和根深，且布局与调度同时改变，无法分离贡献；湿润锋模块未与当地HYDRUS-2D结果基准比较。经济指标基于毛收入而非完整成本核算，不代表净利润，需更大随机化多点多年试验。

---
DOI: 10.1016/j.agwat.2026.110955 | 📄 [AWM_2026_addis-integrated-decision-support-crop_110955.pdf](papers/AWM_2026_addis-integrated-decision-support-crop_110955.pdf)
