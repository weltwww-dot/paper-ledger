## 基本信息
- **标题**: A chaos-enhanced trusted authentication scheme for in-vehicle networks
- **作者**: Xiangxue Wang, Qiuxiang Gu, Feifei Xu et al.
- **期刊 / 会议**: International Journal of Information Security 2026
- **发表**: 2026-11-28
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01351-w
- **PDF**: [LOCAL_10.1007_s10207-026-01351-w.pdf](papers/LOCAL_10.1007_s10207-026-01351-w.pdf)

## 一句话概括
提出面向车载网关与 ECU 的轻量级双向认证方案，将硬件预认证、混沌密钥扰动与隐式密钥更新结合，增强资源受限车载网络的身份可信性。

## 问题与动机
CAN 通信缺少内建身份认证、机密性和完整性保护，外部接口被攻陷后，伪造 ECU 或重放消息可能威胁整车运行。既有认证方案还面临计算负担、密钥同步和硬件依赖等问题，需要兼顾嵌入式开销与会话安全。

## 方法
先用 PUF 预认证检查 ECU 硬件合法性，再通过 SipHash 支持的双向 Challenge–Response 完成密码认证。Tent-HC 在一维 Tent 映射中加入由 Hamming weight 驱动的循环移位与 XOR 扰动，用于混淆 SM4 轮密钥；网关和 ECU 利用共享初态的 cellular automata 同步更新会话密钥，避免明文传输新密钥。

## 实验与结果
在 S32K344 平台的双节点 CAN-FD 测试台上进行 10 组独立测试，每组包含 20 轮认证，平均端到端延迟约 7.5 ms，其中计算约 2.3 ms，单次密钥更新约 58.33 μs。与 Woo、Palaniswamy、Cui 和 Lai 等方案的对比采用本地操作耗时归一化估算，本文计算路径估计为 232.79 μs，并非相同代码的端到端重实现基准。

## 贡献与局限
主要贡献是 Tent-HC 的轻量级状态反馈设计，以及把 PUF、改进 SM4、SipHash 和隐式密钥演化整合到车载会话认证流程。现有测试反映固定总线配置下的平均性能，尚不能给出高负载竞争下的最坏响应时间保证；汽车温度、电压和老化条件下的 PUF 重构可靠性也仍需实验研究。

---
DOI: 10.1007/s10207-026-01351-w
