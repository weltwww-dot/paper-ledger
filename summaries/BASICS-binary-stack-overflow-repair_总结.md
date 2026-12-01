## 基本信息
- **标题**: BASICS: Binary Analysis and Stack Integrity Checker System for Buffer Overflow Mitigation
- **作者**: Luís Ferreirinha, Ibéria Medeiros
- **期刊 / 会议**: Computers & Security 2026
- **发表**: 2026-09-30
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105165
- **PDF**: [LOCAL_10.1016_j.cose.2026.105165.pdf](papers/LOCAL_10.1016_j.cose.2026.105165.pdf)
- **代码**: https://github.com/Singularitty/BASICS

## 一句话概括
提出 BASICS，在缺少源码时直接分析 x86-64 Linux 二进制，将栈安全属性验证、溢出定位、二进制补丁和有限输入验证串成自动化流程。

## 问题与动机
C/C++ 栈缓冲区溢出仍影响大量部署软件，而直接分析二进制常面临覆盖率、误报和计算成本的取舍。发现漏洞后等待源码修复又会延长暴露窗口，因此需要把检测证据直接用于二进制修补。

## 方法
从恢复的控制流图与有界 concolic execution 构建栈内存状态空间 MemStaCe，把 LTL 安全属性转为 Büchi automata 进行模型检查。利用反例轨迹定位危险调用并通过 E9Patch 插入 trampoline 补丁，再用恶意、良性和边界输入分别验证漏洞缓解与可观察行为保持。

## 实验与结果
在 151 个 SARD 程序和 3524 个 Juliet CWE-121 二进制上，与 CWE_Checker、Flawfinder、Manticore、BinAbsInspector 比较。SARD 上 precision、recall、accuracy 分别为 86.4%、74.5%、87.4%，累计分析耗时 13 分钟；Juliet 上 precision 为 86.1%，但 recall 降至 51.1%，另对真实开源项目和 Linux 软件包开展扩展评估。

## 贡献与局限
论文把明确的栈安全规格与漏洞定位、补丁安装及验证连接起来，提供了可直接作用于部署二进制的工具。方法受有界探索、调用摘要精度和支持的危险函数限制，补丁验证只覆盖已执行输入，不能视为完整功能等价证明。

---
DOI: 10.1016/j.cose.2026.105165
