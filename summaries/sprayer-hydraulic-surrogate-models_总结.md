## 基本信息
- **标题**: Intelligent Prediction of Spray Distribution and Hydraulic Behavior in an Automatic Spraying Machine for Precision Agriculture
- **作者**: Abdallah Elshawadfy Elwakeel, Abdallah Zein Elden, Saad F. Ahmed et al.
- **期刊 / 会议**: Journal of Field Robotics 2026
- **发表**: 2026-09-07
- **内容状态**: 完整
- **研究方向**: 智慧农业
- **DOI**: 10.1002/rob.70346
- **PDF**: [LOCAL_10.1002_rob.70346.pdf](papers/LOCAL_10.1002_rob.70346.pdf)

## 一句话概括
建立喷嘴型号、压力和高度到流量、有效喷幅、几何喷角及喷嘴间重叠的代理预测模型，为喷雾系统标定提供快速估计。

## 问题与动机
已有农业喷雾学习模型多关注液滴尺寸、冠层覆盖或图像检测，较少在同一框架内预测水力与横向几何响应。若把同一工况的重复测量拆入训练和验证集，还可能高估对新工况的预测能力，因此需要以工况为单位评估模型。

## 方法
在既有喷雾平台上以集雾台和独立重叠试验获得响应，将重复测量平均为工况级记录，并比较 Extra Trees、Random Forest、Histogram Gradient Boosting 与 SVR-RBF。验证按工况分组防止重复观测泄漏；喷角由实测喷幅和高度计算，重叠距离则单独实测建模，避免四项任务之间产生循环依赖。

## 实验与结果
四种空心锥陶瓷喷嘴在五档压力 6.0—9.5 bar 和三档高度 30—50 cm 下构成 60 个工况，每个重复三次，共 180 次试验。Extra Trees 对流量、喷幅和重叠的 R² 分别为 0.971、0.930、0.877，RMSE 分别为 49.25 mL/min、2.37 cm、3.13 cm；SVR-RBF 对几何喷角最佳，R² 为 0.918，RMSE 为 3.53°。

## 贡献与局限
工作形成了多响应喷雾标定数据与模型比较框架，并明确区分直接测量量和派生几何量。结果仅适用于所测喷嘴、水介质、静止平台和参数区间，尚未验证移动田间环境、沉积分布均匀性或实时闭环施药控制。

---
DOI: 10.1002/rob.70346
