## 基本信息
- **标题**: Acquisition-aware hyperspectral detection of spider-mite stress in mandevilla: Identification of a candidate blue spectral region for future sensor development
- **作者**: Antonio de Oliveira Costa Neto, Yiannis Ampatzidis, Samar Ashfaq et al.
- **期刊 / 会议**: Biosystems Engineering 2026
- **发表**: 2026-12-01
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.biosystemseng.2026.104652
- **PDF**: [LOCAL_10.1016_j.biosystemseng.2026.104652.pdf](papers/LOCAL_10.1016_j.biosystemseng.2026.104652.pdf)

## 一句话概括
采用采集轮次感知的留一轮交叉验证与二阶导数高光谱分析检测飘香藤二斑叶螨胁迫，锁定 463.78–469.94 nm 候选蓝光特征区间并量化特征选择乐观偏差。

## 问题与动机
观赏植物飘香藤对二斑叶螨（Tetranychus urticae）危害几乎零容忍且害螨已对常用杀螨剂产生抗性，亟需在肉眼可见症状前实现早期无损检测。然而，现有近距高光谱虫害研究常将同株或同次采集的空间子样本随机混分训练与测试集，易因数据泄漏高估泛化能力，且缺乏面向低成本多光谱传感器的稳健窄带筛选。

## 方法
利用 Pika L 2.4 高光谱相机（380–1021 nm）在 5 个独立采集轮次获取健康、接螨 1 天、1 周和 2 周共 819 条叶片反射光谱，经标准正态变量变换（SNV）与 Savitzky-Golay 二阶导数（SG2）预处理后，执行图像级光谱聚合以避免空间伪重复；结合 Kruskal-Wallis 筛选、随机森林（RF）基尼重要性排序及跨折稳定性分析提取 Top-10 与紧凑蓝光 4 波段（Robust-4），并在留一轮交叉验证（LORO）及折内嵌套特征选择下系统评估 RF、BT、kNN、SVM、PLS-DA、LDA 和 NB 七类分类器。

## 实验与结果
在 LORO 交叉验证下，深度受限 RF 基于全局固定 Top-10 波段的四分类准确率为 71.8%，而将 KW+RF 特征选择严格嵌套进折内后准确率降至 61.8%，定量暴露了固定全局筛波的乐观偏差。二分类中，健康 vs 2 周及 1 天 vs 1 周均达 95.0% 准确率，健康 vs 1 周达 85.0%，但健康 vs 1 天（24 h）仍接近随机水平；跨折稳定选出的 Robust-4 集中于 463.78–469.94 nm 蓝光区（与叶绿素 a/b 吸收肩及色素变化相关），探索性精度与 Top-10 相当。

## 贡献与局限
该研究建立了严防空间与批次泄漏的采集轮次感知高光谱评估范式，诚实量化了 24 h 超早期检测的瓶颈与特征选择乐观偏差，为未来面向观赏苗木虫害的蓝光多光谱传感器研发指明了候选波段。局限在于仅依托 5 个受控台式暗背景采集轮次，且类别按暴露时长而非实测螨口密度或叶绿素含量划分，Robust-4 依赖全谱 SNV 归一化与邻近波段二阶导数，尚不能直接等同于 4 通道物理滤光片规格。

---
DOI: 10.1016/j.biosystemseng.2026.104652
