## 基本信息
- **标题**: Clustering-Based Significance-Aware Automated Data Binarization Framework for Tsetlin Machines
- **作者**: Priya Thangaraj, Bethi Pardhasaradhi, Ole-Christoffer Granmo et al.
- **期刊 / 会议**: IEEE Transactions on Artificial Intelligence 2026
- **发表**: 2026-09-23
- **内容状态**: 完整
- **研究方向**: 人工智能
- **DOI**: 10.1109/tai.2026.3737096
- **PDF**: [LOCAL_10.1109_tai.2026.3737096.pdf](papers/LOCAL_10.1109_tai.2026.3737096.pdf)

## 一句话概括
提出基于轮廓系数与k-means聚类的自适应特征二值化框架ACE（含离线与在线版本），消除Tsetlin机中人工设定每特征阈值位数的瓶颈。

## 问题与动机
Tsetlin机（TM）凭借命题逻辑子句与学习自动机机制具备高能效与强可解释性，但其原生仅接受二值输入。现有面向连续特征的均值、中位数、分位数或标准二值化器均需人工为所有特征统一指定阈值档位或比特数，忽视了不同特征分布复杂度与判别重要性的差异，易导致高信息量特征表达不足或简单特征比特冗余，且基于训练反馈的二值化方法计算开销大、难以适用于非平稳数据流。

## 方法
论文提出不依赖TM训练反馈的显著性感知自动聚类编码框架（ACE）。离线版本Offline-ACE逐特征进行分层随机采样，利用轮廓系数（Silhouette score）自动搜索每个特征的最优聚类簇数k*，随后在分块时间批次上独立执行k-means聚类，借助匈牙利算法实现跨批次质心对齐与递归更新，最终将各特征聚类标签独热编码并拼接输入多类Tsetlin机。在线版本Online-ACE则先通过预热阶段初始化特征质心，在流式推理中按最近质心实时编码，并结合滑动缓存定期重聚类与匈牙利质心重标号，确保非平稳流数据下二值编码的语义一致性。

## 实验与结果
在6个UCI基准数据集（Adult Income、Heart Disease、Digits、Titanic、Sonar、Statlog Heart）以及Gas sensor array、IoT-DH与MPJ-HAD三个近期物联网/传感器数据集（共9个表格与流式数据集，100次蒙特卡洛重复）和CIFAR-10图像数据集上，将ACE+TM与9种二值化方法（Standard、Chi-Sq、Mean、Z-Score、Median、Quantile、Gray Code、Multi-Z、Equal Width）及5种传统ML模型（LR、XGB、RF、DT、SVM）对比。Offline-ACE在Adult Income达到84.04%±1.96%（每特征平均仅用6.4比特）、Statlog Heart达91.50%±9.62%、Gas sensor array达100%±0.00%、MPJ-HAD达99.89%±0.12%，推理时延仅0.027–0.198毫秒（在Adult Income上为0.148毫秒，显著快于XGB的4.6毫秒、RF的199.7毫秒与SVM的10597.5毫秒）。Online-ACE在数据流漂移下保持平稳累积精度；在CIFAR-10上结合HOG特征达59.37%，优于卷积CTM的50.10%。

## 贡献与局限
实现了面向逻辑可解释学习模型Tsetlin机的全自动、特征感知且支持流式持续适应的二值化预处理流程，兼顾特征表达保真度、可并行扩展性与超低推理延迟。局限在于：最优簇数估计对轮廓系数指标高度敏感（部分固定k值的暴力k-means或传统二值化器在IoT-DH等个别数据集上精度更高），且分块质心对齐引入了O(K^3)的匈牙利匹配复杂度，探索肘部法或特征值等替代聚类有效性指标仍是未来工作。

---
DOI: 10.1109/tai.2026.3737096
