# An integrated UAV point-cloud framework for estimating the apparent volume of closed litchi canopies: multidirectional acquisition and structural-deficiency compensation 总结

## 基本信息
- **标题**: An integrated UAV point-cloud framework for estimating the apparent volume of closed litchi canopies: multidirectional acquisition and structural-deficiency compensation
- **作者**: Yuhang Zhang、Juan Wang、Sheng Wen 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258，文章号112695
- **发表**: 2026-11-20
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112695 | 📄 [LOCAL_10.1016_j.compag.2026.112695.pdf](papers/LOCAL_10.1016_j.compag.2026.112695.pdf)
## 一句话概括
交叉环绕倾斜摄影与栅格棱柱平均法结合，可缓解封闭荔枝冠层的点云结构缺失，在100株内部交叉验证中实现9.73%的平均相对误差。

## 问题与动机
封闭果树冠层内部、下层与局部遮挡区难以被无人机完整采样，直接按占据体素计量可能低估体积，凸包又容易跨过凹陷而高估。研究针对包含内部空隙的冠层外形表观体积，联合优化采集几何、缺失评价和体积算法，避免把不可见区域直接当作空空间。

## 方法
比较机载 LiDAR、五方向倾斜摄影 FDOP 和交叉环绕倾斜摄影 CCOP，以水平网格结构缺失指数评价点云质量。提出 GPAM：用有效投影网格描绘不规则边界，按格内平均相对高度积分棱柱体积，降低内部缺测导致的体积损失。在共同 CCOP 输入上比较凸包 CH、体素 VOX、α-shape 与 GPAM，以分层五折交叉验证在80株校准、20株评价间隔离参数选择和精度评估。

## 实验与结果
在海南定安龙门镇红卫农场取100株 Feizixiao 荔枝，2、5、8、12年树龄各对应一个样地，每样地25株。CCOP 点云密度为 LiDAR 的7.0–9.5倍、FDOP 的3.2–4.3倍，平均结构缺失指数45.82%，低于56.18%和57.63%。折外 CH、VOX、α-shape、GPAM 的平均相对误差依次为32.18%、51.06%、23.38%、9.73%；GPAM RMSE=2.208 m³，MBE=+0.046 m³，R²=0.975。

## 贡献与局限
研究形成采集—质量评价—计算联动流程，说明多方向采集与适配缺失模式的算法可提高封闭冠层表观体积估计。GPAM 的垂向填充假设可能高估开放冠层中的真实空隙，不能用于证明枝叶实体体积恢复。各树龄仅一个样地，内部交叉验证不等于跨果园验证；单品种、地点、季节和10 m航高，以及人工分割和切片参考误差均限制推广，传感器与航线差异也无法完全分离。

---
DOI: 10.1016/j.compag.2026.112695 | 📄 [LOCAL_10.1016_j.compag.2026.112695.pdf](papers/LOCAL_10.1016_j.compag.2026.112695.pdf)
