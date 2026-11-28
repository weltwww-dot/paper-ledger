from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import fill_theme_tags as classifier
from theme_gate import theme_issues


class ThemeTagTests(unittest.TestCase):
    def test_preserves_specific_security_topics(self):
        tags = classifier.classify({"title": "Federated Unlearning Activated Backdoor Attacks", "summary": "", "direction": "信息安全"})
        self.assertIn("后门与投毒", tags)
        self.assertIn("联邦学习", tags)

    def test_classifies_data_engineering_fallback(self):
        tags = classifier.classify({"title": "A scalable storage engine", "summary": "", "direction": "数据工程"})
        self.assertEqual(tags, ["数据管理与检索"])

    def test_classifies_general_ai_fallback(self):
        tags = classifier.classify({"title": "A new neural architecture", "summary": "", "direction": "人工智能"})
        self.assertEqual(tags, ["机器学习方法"])


    def test_agricultural_tags_require_a_main_topic_and_allow_two_distinct_auxiliaries(self):
        paper = {"title": "Maize yield forecasting", "doi": "10.1000/crop", "direction": "农业计算与人工智能"}
        self.assertEqual(classifier.classify(paper), [])
        valid = ["产量预测", "深度学习", "卫星影像"]
        for tags in ([valid[1]], [*valid, "第四个标签"], ["产量预测", "产量预测"], []):
            issues = theme_issues([{**paper, "tags": tags}], {paper["doi"]: tags})
            self.assertEqual(len(issues), 1)
        self.assertEqual(theme_issues([{**paper, "tags": valid}], {paper["doi"]: valid}), [])
        self.assertEqual(len(theme_issues([{**paper, "tags": ["产量预测"]}], {paper["doi"]: valid})), 1)
        renamed = {**paper, "direction": "智慧农业", "tags": ["倒伏风险预测"]}
        self.assertEqual(classifier.classify(renamed), [])
        self.assertEqual(theme_issues([renamed], {paper["doi"]: renamed["tags"]}), [])
