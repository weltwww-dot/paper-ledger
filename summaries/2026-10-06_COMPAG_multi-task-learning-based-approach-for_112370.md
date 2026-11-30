# Multi-task learning based approach for carambola fruits detection and stems segmentation 总结

## 基本信息
- **标题**: Multi-task learning based approach for carambola fruits detection and stems segmentation
- **作者**: Jie Li、Licheng Yang、Guiliang Gong 等
- **期刊 / 会议**: Computers and Electronics in Agriculture 2026
- **卷期 / 文章号**: 254（2026），文章号 112370
- **发表**: 2026-10-06
- **日期来源**: 出版社正式 PDF 首页 Available online
- **内容状态**: 完整 · 已基于出版社正式版全文完成中文六段式总结，正文在出版社页面获取
- **研究方向**: 智慧农业
- **DOI**: 10.1016/j.compag.2026.112370 | 📄 [LOCAL_10.1016_j.compag.2026.112370.pdf](papers/LOCAL_10.1016_j.compag.2026.112370.pdf)
## 一句话概括
YOLO-MCM联合识别杨桃成熟度与分割果梗，再由果梗骨架确定二维采摘点，为自动采摘提供视觉目标。

## 问题与动机
将果实检测与采摘点识别分开处理，会增加计算负担并割裂果梗关联信息。杨桃形状不规则，果梗又容易被叶片遮挡，要求模型兼顾多种视觉任务。

## 方法
在6782张果园图像上扩展YOLOv7，共享特征提取并增设果梗分割分支。引入可变形卷积、多尺度注意力及WIoUv3，以不确定性权重和PCGrad协调任务训练，再通过果梗匹配与形态学骨架提取采摘点。

## 实验与结果
成熟度检测mAP50为90.2%，果梗分割mIoU为80.3%，完整处理速度为36.2帧/秒。100张测试图像中，人工可判定的142个采摘点正确识别129个，准确率90.8%。

## 贡献与局限
研究将成熟度、果梗轮廓与采摘点整合到同一视觉流程。采摘点准确率仅针对可见且可人工判定目标，遮挡会破坏果梗匹配，二维结果尚需三维定位与机器人执行验证。

---
DOI: 10.1016/j.compag.2026.112370 | 📄 [LOCAL_10.1016_j.compag.2026.112370.pdf](papers/LOCAL_10.1016_j.compag.2026.112370.pdf)
