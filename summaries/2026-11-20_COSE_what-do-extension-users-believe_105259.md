# What Do Extension Users Believe Browser Extensions Can Do? Capability Beliefs, Trust, and Preferences for Plain-Language Permission Wording 总结

## 基本信息
- **标题**: What Do Extension Users Believe Browser Extensions Can Do? Capability Beliefs, Trust, and Preferences for Plain-Language Permission Wording
- **作者**: Awad Bin Naeem、Abdelhamid Zaidi、Biswaranjan Senapati 等
- **期刊 / 会议**: Computers & Security 2026
- **卷期 / 文章号**: 173（2027），文章号105259
- **发表**: 2026-11-20
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结
- **研究方向**: 信息安全
- **DOI**: 10.1016/j.cose.2026.105259 | 📄 [COSE_2026_what-do-extension-users-believe_105259.pdf](papers/COSE_2026_what-do-extension-users-believe_105259.pdf)
- **PDF许可**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 一句话概括
通过扩展权限静态分析、用户问卷和商店评论，研究发现用户对浏览器扩展与操作系统能力的边界认识失准；多数受访者偏好通俗权限说明，但研究未证明这种措辞能改善理解。

## 问题与动机
浏览器扩展凭借广泛的站点权限即可读取和修改敏感网页内容，而用户通常只在安装时看到简短权限提示。不同用途的扩展可能具有相近的技术访问能力，因此需要区分用户对扩展一般能力的信念、对开发者的信任，以及对某条权限声明的实际理解，判断用户是否认识到浏览器权限与操作系统权限之间的界限。

## 方法
研究选择 AdBlock、Adblock Plus、Grammarly、ZenMate VPN 和 Evernote Web Clipper，以 ExtAnalysis 核对声明权限，并按技术前提将九种能力情境分为五类。问卷测量能力判断、信任与通俗措辞偏好，使用受访者内配对统计比较真实能力与不具备的操作系统能力；另对 Chrome、Firefox 和 Safari 的英语评论进行四主题 LDA 建模，并以 syuzhet、bing、afinn 和 NRC EmoLex 分析情感，辅以人工标注及星级相关性验证。

## 实验与结果
问卷共招募327人，排除54名非扩展用户后分析273人；商店语料共423条评论，其中 Chrome 214条、Firefox 134条、Safari 75条。57.9%–68.1%的受访者认可三项实际具备的能力，59.7%–65.9%却也认为扩展能够执行三项需要原生应用支持的操作系统操作，两类肯定回答数在受访者内未显示差异。浏览器与扩展开发者信任均值分别为2.80和2.44分，满分5分；78.4%至少一定程度偏好通俗说明，但该比例来自不对称量表。评论主要围绕功能，50条人工标注评论与 afinn 分类的一致性 κ 为0.72。

## 贡献与局限
主要贡献是建立具有明确技术前提的能力情境工具，并把用户信念与真实声明权限及安装后评论联系起来，揭示双向误判。样本为年轻、高学历、自愿参加的便利样本，未记录居住国家；问卷各部分无法按个人关联，题目顺序固定，措辞偏好量表不对称，因此不能推断措辞的因果效果或权限理解提升。评论也非概率样本，态度题与先前会议研究存在重叠，不能全部视作新增证据。

---
DOI: 10.1016/j.cose.2026.105259 | 📄 [COSE_2026_what-do-extension-users-believe_105259.pdf](papers/COSE_2026_what-do-extension-users-believe_105259.pdf)
