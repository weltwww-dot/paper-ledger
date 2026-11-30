# Direct surface reflectance retrieval from UAV multispectral imagery using onboard upward-looking spectrometer with MLR under variable illuminations 总结

## 基本信息
- **标题**: Direct surface reflectance retrieval from UAV multispectral imagery using onboard upward-looking spectrometer with MLR under variable illuminations
- **作者**: Jiayang Xie、Yutao Shen、Wenjuan Li 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112470
- **发表**: 2026-10-01
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112470 | 📄 [LOCAL_10.1016_j.compag.2026.112470.pdf](papers/LOCAL_10.1016_j.compag.2026.112470.pdf)
## 一句话概括
研究将云台稳定的机载上视光谱仪与多光谱相机同步，利用四波段多元线性回归缓解变光照下作物反射率估计不一致。

## 问题与动机
飞行前后参考板标定难以捕获云移动造成的即时辐照变化，普通上视传感器又受姿态与方向响应影响，妨碍跨时段作物遥感比较。

## 方法
校正上视光谱仪的倾斜和水平各向异性响应，利用参考板构建回归模型。从光谱仪数据模拟30纳米带宽读数，选取722、773、800及915纳米四波段，另用小白菜日内15次飞行与大面积水稻田云变条件独立验证。

## 实验与结果
建模测试的反射率均方根误差为1.37个百分点，地面独立验证和无人机日内验证分别为2.24及2.03个百分点。水稻均一条带的反射率变异系数由146.6%降至7.3%，六种植被指数的一致性指标改善83.2%—96.2%。

## 贡献与局限
为田间变光照多光谱采集提供即时辐射校正方法，但四探测器低成本硬件尚属光谱积分模拟方案。研究假设朗伯反射，未充分校正冠层方向性、单幅内部光照差异及更高飞行高度的大气影响。

---
DOI: 10.1016/j.compag.2026.112470 | 📄 [LOCAL_10.1016_j.compag.2026.112470.pdf](papers/LOCAL_10.1016_j.compag.2026.112470.pdf)
