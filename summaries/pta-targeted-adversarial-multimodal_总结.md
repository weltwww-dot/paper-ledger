## 基本信息
- **标题**: Improving Generalizability and Undetectability for Targeted Adversarial Attacks on Multimodal Pre-Trained Models
- **作者**: Zhifang Zhang, Jiahan Zhang, Shengjie Zhou et al.
- **期刊 / 会议**: IEEE Transactions on Pattern Analysis and Machine Intelligence 2026
- **发表**: 2026-09-02
- **内容状态**: 完整
- **研究方向**: 信息安全
- **DOI**: 10.1109/tpami.2026.3729971
- **PDF**: [LOCAL_10.1109_tpami.2026.3729971.pdf](papers/LOCAL_10.1109_tpami.2026.3729971.pdf)

## 一句话概括
从理论上揭示多模态预训练模型定向对抗样本泛化性与隐蔽性的嵌入空间权衡，提出双模态代理定向攻击PTA兼顾跨相似目标高成功率与抗异常检测隐蔽性。

## 问题与动机
面向ImageBind、LanguageBind等对比学习多模态预训练模型的现有定向对抗攻击（如Illusion Attack）存在两大实用瓶颈：一是对单一目标文本过拟合，当用户查询或分类提示略有语义变化时攻击成功率骤降（泛化性差）；二是优化后对抗嵌入偏离良性源模态流形，极易被简单的嵌入空间异常检测拦截（隐蔽性差），而单纯增加目标样本还会进一步加剧暴露风险。

## 方法
作者首先形式化定义定向对抗样本的泛化性与抗检测隐蔽性，并从理论上刻画二者在共享嵌入空间受模态鸿沟与分布方差制约的内在权衡关系。基于此提出代理定向攻击（PTA）：同时引入多个目标模态代理（近似未知目标查询/提示分布）与源模态代理（近似同概念良性源模态流形），以平衡系数α联合优化目标对齐损失与源流形隐蔽损失，并给出含贪心去重、中位数绝对偏差离群剔除与球面K-means覆盖聚类的代理筛选算法PROXYSELECT。该方法仅需离线预计算代理嵌入，在线优化几乎零额外开销。

## 实验与结果
在ImageBind、LanguageBind、One-PEACE及CLIP/AudioCLIP上，覆盖ImageNet、MSCOCO、XmediaNet、AudioSet、AudioCaps的图像/文本/音频多模态分类与跨模态检索任务，对比Illusion Attack、CrossFire、MF-ii及四类非定向攻击，并测试异常检测、黑盒（Square Attack与跨模型迁移）、未知目标模态以及TeCoA对抗微调、输入变换与DiffPure净化防御。MSCOCO检索中，PTA在One-PEACE/ImageBind/LanguageBind上的R@1 ASR分别达30.69%、71.31%和87.09%，大幅超越Illusion Attack的9.59%、20.33%和29.41%；XmediaNet异常检测防御下，PTA将One-PEACE分类ASRD由66.25%提升至87.92%；在V100上相较标准PGD仅增加0.16%时间与0.03%显存开销。

## 贡献与局限
系统剖析了多模态跨模态定向对抗攻击在未知语义变体泛化与嵌入流形隐蔽之间的理论机理，提出的PTA与PROXYSELECT在白盒、黑盒、多源模态及多种防御下均显著强化攻击威力，同时也为“增加提示词多样性可缓解广义定向攻击”提供了防御启示。局限在于当代理集存在严重领域偏移、噪声或狭隘偏置时攻击效能会下降，离散文本模态受token扰动空间限制攻击成功率仍远低于图像和音频，且在个别对抗微调设置（如TeCoA下XmediaNet分类ε=16/255）并非处处绝对占优。

---
DOI: 10.1109/tpami.2026.3729971
