# TeleGapper: On the (un)reliability of privacy policies in Telegram Mini Apps 总结

## 基本信息
- **标题**: TeleGapper: On the (un)reliability of privacy policies in Telegram Mini Apps
- **作者**: Luca Ferrari、Mariano Ceccato、Luca Verderame
- **期刊 / 会议**: Computers & Security 2026
- **卷期 / 文章号**: 173，文章号105252
- **发表**: 2026-11-18
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105252 | 📄 [COSE_2026_telegapper-telegram-mini-apps-privacy-policies_105252.pdf](papers/COSE_2026_telegapper-telegram-mini-apps-privacy-policies_105252.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **代码**: https://github.com/Mobile-IoT-Security-Lab/TeleGapper

## 一句话概括
本文提出面向 Telegram Mini Apps 的黑盒动态隐私审计框架 TeleGapper，并对 278 个可运行的真实小程序开展首次大规模实证测量，揭示高达 59.4% 的应用存在未在适用隐私政策中披露的第三方数据流，且所有受测应用在启动阶段均未提供可见的同意或选择机制。

## 问题与动机
Telegram Mini Apps 活跃用户已达 1.5–1.9 亿，其架构与微信等封装式小程序截然不同：它们本质上是运行在 WebView 中、从开发者服务器动态加载且外联不受限的 Web 应用，启动瞬间即自动获得用户 IP 与含账号标识的 initData，而平台不提供可静态审计的代码包。由于大量小程序直接沿用宽泛的 Telegram 默认标准机器人隐私政策，外部用户与监管方难以核验其真实第三方数据流与隐私声明是否一致。

## 方法
作者首先从 Telegram 标准机器人隐私政策提炼出 5 类可观测的未披露数据流判定维度，随后构建仅需输入关联机器人名称的 Android 端黑盒动态分析框架 TeleGapper（基于 Appium 自动化、Root 权限的 Google Pixel 9 与 Burp Suite MITM 代理）。框架依次抓取适用隐私政策，将执行划分为 20 秒无交互的初始化加载阶段与 240 秒自动化探索阶段（支持 DOM、8×4 网格 Canvas 及混合交互三种模式，每款应用重置状态重复运行 5 次取并集），并通过预先在独立 100 款应用上构建的系统背景域名过滤列表、嵌套载荷递归解码与正则提取管道识别外发用户数据，再结合规则匹配与人工标注协议（区分自建后端与第三方广告/分析服务）核对披露一致性。

## 实验与结果
研究通过爬虫采集社区目录 tApps Center 的 991 条记录（2026 年 6 月），于 2026 年 7–8 月在意大利热那亚住宅网络下随机抽样 442 条，剔除 164 条失效或无入口条目（124 个前端不可达、27 个机器人已删除、13 个缺少个人页启动入口）后，对 278 款可运行 Mini Apps 完成实证评估（Tables 2–9）。关键发现包括：（1）59.4%（165/278）存在至少一条未披露第三方数据流，其中 63.0% 联系 2 个及以上未声明域名，平均 2.78 个（中位数 2，最高 14），流向高度集中于 Google Tag Manager、Adsgram、Yandex Metrica、Meta Analytics、TikTok Analytics 等广告与追踪服务；（2）78.8%（219/278）依赖 Telegram 默认政策，21.2%（59/278）提供自定义政策，两组未披露比例分别为 60.3% 与 55.9%，差异无统计显著性（p=0.55）；（3）未披露传输高度前置，85.5%（141/165）在页面加载、用户尚未交互前即已发生（53.3% 在启动与使用两阶段均出现，32.1% 仅启动出现），且 278 款应用启动界面均未呈现任何同意横幅或隐私配置控件；（4）外发数据中 95.2%（157/165）含可用于设备指纹识别的设备参数五元组，38.2%（63/165）含几乎未过滤的 Telegram initData 账号与个人资料信息，33.3% 同时传输两类数据。

## 贡献与局限
主要贡献在于：（1）完成 Telegram Mini Apps 生态中运行时网络流量与隐私政策一致性的首次系统实证研究，量化了默认政策透明度不足、启动前无同意追踪及失效链接占比高（抽样中 34.2% 已不可用）等生态隐患；（2）设计无需源码的 TeleGapper 黑盒动态审计框架，公开目录爬虫与 991 条元数据数据集，并提出面向平台的运行时核验、热更新重审与存活检测治理建议。局限在于：测量基于单一 Android 设备、单一非会员英语账号及单一欧盟网络视角，且属于易受 Web 热更新影响的时间快照；随机探索难以覆盖需登录或深层交互的路径，缺少个人页快捷入口的应用未被纳入；59 份自定义政策主要由单名作者按指南人工标注（仅 20 例歧义由三人合议，无独立双盲一致性统计），背景域名排除列表也可能引入漏报。

---
DOI: 10.1016/j.cose.2026.105252 | 📄 [COSE_2026_telegapper-telegram-mini-apps-privacy-policies_105252.pdf](papers/COSE_2026_telegapper-telegram-mini-apps-privacy-policies_105252.pdf)
