# Cloud in the crosshairs: exposing vulnerabilities in web-based management interfaces of open-source IaaS platforms 总结

## 基本信息
- **标题**: Cloud in the crosshairs: exposing vulnerabilities in web-based management interfaces of open-source IaaS platforms
- **作者**: Alexandros Perrakis、Efstratios Chatzoglou、Vyron Kampourakis 等
- **期刊 / 会议**: International Journal of Information Security 2026
- **发表**: 2026-08-20
- **日期来源**: Published online: 20 August 2026
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1007/s10207-026-01319-w | 📄 [IJIS_2026_public_s10207-026-01319-w.pdf](papers/IJIS_2026_public_s10207-026-01319-w.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
实证审计揭示开源 IaaS 管理界面中重复出现的认证、输入校验和部署配置缺陷。

## 问题与动机
管理端可访问高权限云资源,界面与 API 上很小的授权不一致就可能造成严重影响。

## 方法
在受控测试环境中对 10 个常用开源平台组合自动检查与人工审查,归类和负责披露问题,再从故障成因整理防护建议。

## 实验与结果
共确认 16 个漏洞,涉及 9 类问题,获得 6 个新 CVE。高影响问题集中在管理端身份和服务配置的信任边界。

## 贡献与局限
把实证发现用于管理面加固。范围限于特定平台版本、Web 界面和测试配置,不能据此估计整个云生态的漏洞率。

---
DOI: 10.1007/s10207-026-01319-w | 📄 [IJIS_2026_public_s10207-026-01319-w.pdf](papers/IJIS_2026_public_s10207-026-01319-w.pdf)
