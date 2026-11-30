# Row-alignment navigation and path tracking for a cotton-field residual-film recovery machine using cotton-stalk sensing and geomagnetic-aided inertial navigation 总结

## 基本信息
- **标题**: Row-alignment navigation and path tracking for a cotton-field residual-film recovery machine using cotton-stalk sensing and geomagnetic-aided inertial navigation
- **作者**: Maile Zhou、Jiasen Zhang、Ding Zhang 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112525
- **发表**: 2026-10-12
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112525 | 📄 [LOCAL_10.1016_j.compag.2026.112525.pdf](papers/LOCAL_10.1016_j.compag.2026.112525.pdf)
## 一句话概括
研究用接触式棉秆感知和地磁辅助惯性航向，为棉田残膜回收机实现对行导航与后轮转向闭环控制。

## 问题与动机
回收作业扬尘会削弱非接触感知，棉行不规则也增加循行困难。液压转向存在死区与换向滞后，小幅修正容易引起振荡。

## 方法
交叉触杆测得摆角，与航向结合计算横向偏差，按实时棉行建立局部参考。后轮阿克曼几何与纯追踪给出目标转角，再用模糊PID和液压死区补偿驱动电控方向盘，以实际轮角反馈校正。

## 实验与结果
实际棉田设置2–4、5–7和8–10 km/h三个速度区间验证。最高速度组横向偏差极值保持在±7 cm内，94.8%的观测落入±5 cm，而航向偏差极值为1.47°和−1.59°，说明仍有短时横向超限。

## 贡献与局限
贡献是把抗扬尘接触感知、偏差解析和液压转向接成可运行的循行系统。该方法不生成全局作业路径。死区仅经静态空载标定，长缺株、大曲率及复杂地形下的可靠性仍需验证。

---
DOI: 10.1016/j.compag.2026.112525 | 📄 [LOCAL_10.1016_j.compag.2026.112525.pdf](papers/LOCAL_10.1016_j.compag.2026.112525.pdf)
