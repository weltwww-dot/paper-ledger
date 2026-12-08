## 基本信息
- **标题**: A comparative evaluation of methods for estimating the escape probability of red and far-red solar-induced chlorophyll fluorescence from canopy to leaf scale across different crop types
- **作者**: Bastian Siegmann, Juliane Bendig, Katja Berger et al.
- **期刊 / 会议**: Remote Sensing of Environment 2026
- **发表**: 2026-12-07
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.rse.2026.115804
- **PDF**: [OA_10.1016_j.rse.2026.115804.pdf](papers/OA_10.1016_j.rse.2026.115804.pdf)

## 一句话概括
基于 HyPlant 昼夜机载高光谱影像与 SCOPE-GPR 混合反演基准，系统评估 10 种远红光与红光叶-冠层 SIF 逃逸概率估算方法并解析多作物日变化驱动因子。

## 问题与动机
冠层观测到的日光诱导叶绿素荧光（SIF）受冠层结构散射与叶绿素重吸收强烈调制，需借助叶-冠层逃逸概率（σ^LC_F）将其降尺度为反映光合生理状态的叶片荧光量子效率（Φ^leaf_F），但各类基于反射率指数与物理模型的估算方法在真实多作物昼夜遥感观测中的一致性与误差来源仍缺乏系统检验。

## 方法
作者利用德国 4 种农作物（甜菜、冬小麦、马铃薯、玉米）早、中、晚三时相 1 m 分辨率 HyPlant 机载高光谱数据（175 波段 DUAL 与 0.28 nm 分辨率 FLUO 模块），系统对比 7 种远红光 F760（NIRv、FCVI、NIRvH1、NIRvH2、NIRvSR、saR2F、Rom760）与 4 种红光 F687（RedvLiu、RedvWie、CNL、Rom687）逃逸概率估算方法。通过 SCOPE 2.1 生成 3,000 组拉丁超立方模拟查找表并结合 10 主成分高斯过程回归（GPR）反演参考 σ^LC_F、fAPAR_chl、LCC、LAI 与叶倾角参数 LIDFa，进一步利用基于 SCOPE 查找表的线性校正改善红光回归偏转，并借助 GPR+SBBR 量化冠层结构、叶片生化与太阳几何因子的贡献度。

## 实验与结果
实测地面验证表明混合 GPR 模型对 LAI 反演精度高（R²=0.86、RMSE=0.62），对 LCC 呈中等一致（R²=0.69、RMSE=11.37 μg·cm⁻²）。以 SCOPE 为参考，远红光 σ^LC_F760 估算中 NIRvH2 综合最优（R²=0.811、RMSE=0.072、Bias=0.040、Slope=1.014），优于 saR2F（R²=0.831、RMSE=0.099）、NIRv（0.798/0.088）、NIRvH1（0.795/0.116）、NIRvSR（0.743/0.081）、FCVI（0.628/0.151）及 Rom760（0.296/0.406）。红光 σ^LC_F687 各方法分歧显著，仅 Rom687 具有中等相关性（R²=0.518、RMSE=0.133、Slope=0.132），远优于 RedvLiu（0.223/0.440）、RedvWie（0.322/0.431）与 CNL（0.306/0.245）；经 SCOPE 查找表线性校正后，Rom687-adjusted 将 RMSE 降至 0.126、偏差降至 0.001、斜率校准至 0.905。驱动力分析显示远红光逃逸概率主要由 LAI 与 LIDFa 主导，红光主要由叶绿素含量 LCC 主导，太阳角度（SZA/SAA）影响相对次要。

## 贡献与局限
该研究在真实多作物昼夜机载高光谱尺度上确立了远红光（NIRvH2）与红光（校正后 Rom687）SIF 逃逸概率估算的优选方案，并阐明了双波段逃逸概率受结构与生化因子分异控制的机制。局限在于基准参考依赖一维浑浊介质 SCOPE 模型（忽略了行播作物三维聚集效应，未来需结合 DART 或激光雷达），且观测局限于单一晴日（2019 年 6 月 26 日）、单一土壤背景及有限 LAI/LCC 变幅。

---
DOI: 10.1016/j.rse.2026.115804
