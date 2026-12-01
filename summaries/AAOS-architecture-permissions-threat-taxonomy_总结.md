## 基本信息
- **标题**: Android Automotive OS under the hood: Architecture and security threat classification
- **作者**: Faiyaz Khan, Hanbo Yu, Junjie Wu et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-09-23
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105175
- **PDF**: [OA_10.1016_j.cose.2026.105175.pdf](papers/OA_10.1016_j.cose.2026.105175.pdf)

## 一句话概括
通过检查 AAOS 11–15 五个连续版本，系统梳理 Android Automotive 的架构、权限与车辆属性，并按攻击来源、机制和影响建立汽车场景威胁分类。

## 问题与动机
AAOS 把 Android 应用生态与车辆服务深度连接，第三方应用和 OEM 定制扩大了攻击面。已有汽车安全综述偏重 CAN 或一般攻击，难以解释 AAOS 特有的权限、隐藏 API 和跨层服务访问风险。

## 方法
静态检查源码中的 manifest 权限、car-lib 公共方法及注解，追踪 CarService 和 Vehicle HAL 等组件，并与官方文档对照。再以攻击来源、攻击机制和汽车场景损害三个维度整理研究案例，将公开 CVE 映射到框架以检查其解释能力。

## 实验与结果
五版本源码分析显示，signature|privileged 权限从 AAOS 11 的 79 项增至 AAOS 15 的 129 项，带 @RequiresPermission 的 API 方法从 244 个增至 487 个。文献与 CVE 案例映射发现，公开漏洞多集中在应用层，包括权限滥用、提权与拒绝服务；这些是架构和漏洞分布结果，并非新检测器的准确率测试。

## 贡献与局限
论文提供跨版本、贴近实现的 AAOS 安全画像，并用汽车特定损害补充一般 CIA 分类。官方文档与实现不一致、OEM 扩展不透明、隐藏 API 和动态权限粒度不足仍限制审计，CVE 对利用机制及实际车辆损害的描述也不足以支持完整后果判断。

---
DOI: 10.1016/j.cose.2026.105175
