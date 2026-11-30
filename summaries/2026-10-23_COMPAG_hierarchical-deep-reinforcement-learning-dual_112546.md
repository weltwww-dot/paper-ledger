# Hierarchical deep reinforcement learning for dual-arm robotic pear blossom pollination in dense orchard environments 总结

## 基本信息
- **标题**: Hierarchical deep reinforcement learning for dual-arm robotic pear blossom pollination in dense orchard environments
- **作者**: Xiaojian Gai、Chang Xu、Yanfang Li 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254，文章号112546
- **发表**: 2026-10-23
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112546 | 📄 [LOCAL_10.1016_j.compag.2026.112546.pdf](papers/LOCAL_10.1016_j.compag.2026.112546.pdf)
## 一句话概括
研究用Transformer-JointQ高层分配花朵目标、PCCS-MATD3低层协调双臂运动，实现密集梨花场景的分层授粉作业；真实果园6、8、10目标场景的机器人任务完成率为95%、95%和90%。

## 问题与动机
梨花花期短、目标密集，单臂逐朵操作难以满足效率要求；双臂增加吞吐量的同时，也把目标分配、负载平衡、共享空间避碰和连续运动控制耦合起来。研究将其作为分层决策问题，希望在复杂自然场景下兼顾作业完成、动作平滑与双臂协调。

## 方法
高层Transformer-JointQ通过注意力编码候选花朵和双臂状态，以联合状态—动作价值评估可行目标组合，并处理可达性与共享空间约束。低层PCCS-MATD3在多智能体TD3中加入动态偏好、时间平滑及双臂协调约束，连续输出关节控制。田间以YOLO11检测梨花、深度信息恢复三维位置，将感知、任务调度和喷施动作串联。

## 实验与结果
仿真6、10、15朵目标场景中，高层完成率分别99.5%、98.5%和99.0%，低层PCCS-MATD3完成率99%。在山东青岛莱西梨园，以6、8、10个有效目标构成局部场景，各测试20次，成功次数分别19、19、18次。成功判据为花朵区域水敏纸喷雾覆盖率达到30%，由ImageJ测量；8目标时完成率较改进Hungarian和Attention-PPO分别高10和5个百分点。该判据评价机器人喷施执行，不等于受精或坐果成功。

## 贡献与局限
贡献是以关系建模和联合价值协调高层分配，同时用连续控制约束改善双臂平滑性、碰撞安全和任务执行一致性，并在自然果园验证流程。原文指出照明、枝叶遮挡和风致目标运动仍影响定位和接近；现有评估以机器人层面任务为主，受精率、坐果及果实发育尚需更大规模长期试验。整树和连续果园作业还需移动操作、多机器人协作与持续感知。

---
DOI: 10.1016/j.compag.2026.112546 | 📄 [LOCAL_10.1016_j.compag.2026.112546.pdf](papers/LOCAL_10.1016_j.compag.2026.112546.pdf)
