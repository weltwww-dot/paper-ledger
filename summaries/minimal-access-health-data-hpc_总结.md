## 基本信息
- **标题**: A minimal-access security architecture for processing sensitive health data on shared supercomputing infrastructure
- **作者**: Pim Witlox, Gwangmu Lee, Lukas Drescher et al.
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-10-08
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105195
- **PDF**: [OA_10.1016_j.cose.2026.105195.pdf](papers/OA_10.1016_j.cose.2026.105195.pdf)

## 一句话概括
提出最小访问权限的共享超算安全架构，让可信研究环境掌握策略和密钥，在接近原生性能下处理敏感健康数据。

## 问题与动机
共享 HPC 的管理员通常拥有隐含数据访问权，与敏感健康数据对机密性和问责的要求冲突。专用隔离设施难以提供超算规模，而同态加密等方案的性能成本又过高。

## 方法
由 TRE 控制平面管理超算上的 Trusted Compute Environment，通过网络织构分段、加密隧道、外部密钥管理和 TPM 锚定的 eBPF/SELinux 控制收缩基础设施管理权限。以 STRIDE 建立 22 个攻击场景，并把法规义务映射到自动执行触发器和隔离、证据保全、恢复或终止流程，按威胁区分预防、检测与遏制保证。

## 实验与结果
在 Alps 上对普通生产 vCluster 与完整 TRE 安全栈进行 A/B 测试，涵盖 GEMM、NCCL、存储以及 BrainBERT、Apertus 和 Qwen3 训练，最大规模为 80 个 GH200 节点、320 个 GPU。训练平均开销低于 4%，80 节点弱扩展效率为 82%–98%；Apertus 8B 损失轨迹分析为 p > 0.6，测试使用合成或公开数据。

## 贡献与局限
论文给出显式信任边界与密钥生命周期，并建立从威胁、法规条款到技术控制的可追踪关系。架构以诚实但好奇的基础设施提供方为主要模型，不能把软件级 root 攻击的检测遏制解释为硬件级机密计算保证。高优先级事件低于 10 秒的响应是尚待生产验证的设计目标，跨境联邦计算也未覆盖。

---
DOI: 10.1016/j.cose.2026.105195
