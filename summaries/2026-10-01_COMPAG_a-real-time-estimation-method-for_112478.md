# A real-time estimation method for wheeled agricultural machinery slip parameters in paddy fields based on the prediction-residual approach 总结

## 基本信息
- **标题**: A real-time estimation method for wheeled agricultural machinery slip parameters in paddy fields based on the prediction-residual approach
- **作者**: Dawen Feng、Boyang Wang、Jing He 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112478
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112478 | 📄 [LOCAL_10.1016_j.compag.2026.112478.pdf](papers/LOCAL_10.1016_j.compag.2026.112478.pdf)
## 一句话概括
研究利用预测轨迹与GNSS实测位置的几何残差，实时估计水田轮式农机的纵向滑转率和侧偏角。

## 问题与动机
水田泥泞与土壤扰动容易引发打滑，影响导航控制精度。依赖复杂轮土模型或昂贵传感器的方案，往往难以兼顾环境适应性与实时性。

## 方法
在自行车运动学模型中引入纵、横向缩放因子，以位置残差构造最小二乘目标并求闭式解。协方差自适应卡尔曼滤波平滑估计后，再换算滑移参数，并以独立惯导定位系统作参考验证。

## 实验与结果
水田变曲率行驶中，纵向滑转率RMSE为0.0390，侧偏角RMSE为0.0860 rad。相较标准EKF，两项误差分别下降55.2%和21.8%，且快速变化时的跟踪滞后较小。

## 贡献与局限
方法无需土壤参数输入，为水田农机提供计算简洁的滑移状态估计。侧偏估计对定位噪声敏感，GNSS中断、复杂三维地形和不同土壤条件仍限制推广。

---
DOI: 10.1016/j.compag.2026.112478 | 📄 [LOCAL_10.1016_j.compag.2026.112478.pdf](papers/LOCAL_10.1016_j.compag.2026.112478.pdf)
