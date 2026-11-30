# A deterministic control-theoretic framework for resilient resource orchestration in 6G network slicing 总结

## 基本信息
- **标题**: A deterministic control-theoretic framework for resilient resource orchestration in 6G network slicing
- **作者**: Mordecai Opoku Ohemeng、Frederick T. Sheldon
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-11-18
- **日期来源**: Available online 18 November 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105250 | 📄 [LOCAL_10.1016_j.cose.2026.105250.pdf](papers/LOCAL_10.1016_j.cose.2026.105250.pdf)
## 一句话概括
PCTS 把 6G 切片资源保护写成受稳定性约束的闭环调度问题。

## 问题与动机
共享基础设施中的异常遥测与资源扰动可能相互放大,调度器还必须在严格的近实时窗口内作出响应。

## 方法
利用状态观测器重建系统状态,用创新量筛查异常遥测,再在输入到状态稳定性约束下调度资源。

## 实验与结果
在 100 次独立蒙特卡洛仿真中,报告召回率 0.9907、AUC 0.9952。切片并行剖析中,向量化实现的每切片处理时间最低约 0.0032 毫秒。

## 贡献与局限
把检测与稳定性验证放入同一调度框架。实验依赖模型化的信道噪声、攻击与切片动态,运行开销仍需真实近实时控制器复验。

---
DOI: 10.1016/j.cose.2026.105250 | 📄 [LOCAL_10.1016_j.cose.2026.105250.pdf](papers/LOCAL_10.1016_j.cose.2026.105250.pdf)
