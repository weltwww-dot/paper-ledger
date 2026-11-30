# A robust robotic system for 3D sensing and obstacle-avoidance harvesting in complex orchards using agronomic tree models 总结

## 基本信息
- **标题**: A robust robotic system for 3D sensing and obstacle-avoidance harvesting in complex orchards using agronomic tree models
- **作者**: Yougang Bao、Shanjun Li、Shuai Sun 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 258（2027），文章号112733
- **发表**: 2026-11-27
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112733 | 📄 [LOCAL_10.1016_j.compag.2026.112733.pdf](papers/LOCAL_10.1016_j.compag.2026.112733.pdf)
## 一句话概括
将柑橘矮化多主枝树形的结构信息转化为采摘规划约束，SGDB-RRT-Connect 在武汉果园枝叶遮挡和斜生果场景的采摘成功率分别达到89.1%和87.3%。

## 问题与动机
密集柑橘冠层中的枝叶遮挡、狭窄通道及不规则果实姿态使通用采样规划低效，并可能出现可达但无法安全切梗的情况。树形管理积累了枝径、枝倾角和空间分层等农艺知识，但常未进入机器人障碍建模与采样规则；研究希望把这些结构语义转化为可执行的感知—规划约束。

## 方法
平台结合 RealSense D435i、FJD Trion P1 激光扫描仪、xArm6、伸缩升降塔和夹剪末端执行器。多视点点云经 RANSAC–ICP 配准、结构分割及枝骨架提取，结合果实定位形成八叉树障碍模型和两级碰撞检测。以低主干矮冠多主枝 LTDCMBT 结构为先验，将枝径、倾角、局部密度、通道宽度与安全半径用于 Skeleton-Guided Dual-Bias RRT-Connect 的采样偏置和自适应步长，平滑路径后再次检验安全性。

## 实验与结果
研究测量15株代表性 Ehime No. 38 树的结构，并开展重建冠层仿真、室内遮挡及湖北武汉果园试验。独立重复的室内评价中避障成功率为94.3%、采摘成功率为92.4%；田间对五种规划器在两种场景各进行110次目标果试验，共1,100次尝试，提出方法在枝叶遮挡与斜生果场景的采摘成功率分别为89.1%与87.3%。相对 RRT-Connect，包含失败尝试的平均规划时间在室内、枝叶遮挡和斜生果场景分别缩短21.5%、17.6%、15.7%；强逆光下有效分割率82.0%、有效果实点云提取率76.0%，均低于顺光表现。

## 贡献与局限
贡献在于把农艺树形语义贯穿三维重建、碰撞建模和采样规划，并在物理采收中检验结果。强逆光、深阴影和狭窄内冠仍损害感知与接近，规划成功也不保证果梗对准和切割成功。原型的多传感器和离线结构扫描增加成本与标定负担；田间采用停车采摘，尚未定量验证连续行驶振动下的感知控制稳定性，跨独立树样本和更广果园条件的泛化仍需评估。

---
DOI: 10.1016/j.compag.2026.112733 | 📄 [LOCAL_10.1016_j.compag.2026.112733.pdf](papers/LOCAL_10.1016_j.compag.2026.112733.pdf)
