import importlib.util
from pathlib import Path
import unittest
from urllib.error import HTTPError
from unittest.mock import patch


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "smart_pdf.py"
SPEC = importlib.util.spec_from_file_location("smart_pdf", SCRIPT)
smart_pdf = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(smart_pdf)


class SmartPdfTests(unittest.TestCase):
    def test_arxiv_record_needs_no_network_probe(self):
        result = smart_pdf.probe({"doi": "10.1/example", "arxiv_id": "2501.01234v2"}, timeout=1)
        self.assertEqual(result["status"], "arxiv")
        self.assertEqual(result["url"], "https://arxiv.org/pdf/2501.01234")

    def test_closed_record_is_recorded_without_network_probe(self):
        result = smart_pdf.probe({"doi": "10.1/example", "is_oa": False}, timeout=1)
        self.assertEqual(result, {"doi": "10.1/example", "status": "not-oa", "url": ""})

    def test_pdf_suffix_returning_html_is_not_downloadable(self):
        url = "https://publisher.example/articles/a.pdf"
        page = "https://publisher.example/articles/a"
        body = b'<html><a href="/articles/a.pdf">PDF</a></html>'
        with patch.object(smart_pdf, "http_get", return_value=(page, "text/html", body)):
            result = smart_pdf.probe({"best_pdf_url": url}, timeout=1)
        self.assertNotIn(result["status"], {"direct", "article-pdf"})

    def test_pdf_content_type_without_signature_is_not_downloadable(self):
        url = "https://publisher.example/download/a"
        with patch.object(smart_pdf, "http_get", return_value=(url, "application/pdf", b"invalid")):
            result = smart_pdf.probe({"best_pdf_url": url}, timeout=1)
        self.assertNotIn(result["status"], {"direct", "article-pdf"})

    def test_direct_pdf_signature_is_checked_over_http(self):
        url = "https://publisher.example/articles/a.pdf"
        with patch.object(smart_pdf, "http_get", return_value=(url, "application/octet-stream", b"%PDF-1.7")) as get:
            result = smart_pdf.probe({"best_pdf_url": url}, timeout=1)
        get.assert_called_once_with(url, timeout=1)
        self.assertEqual(result, {"doi": "", "status": "direct", "url": url})

    def test_rate_limit_preserves_retry_after_without_trying_the_doi(self):
        url = "https://publisher.example/articles/a.pdf"
        error = HTTPError(url, 429, "Too Many Requests", {"Retry-After": "120"}, None)
        with patch.object(smart_pdf, "http_get", side_effect=error) as get:
            result = smart_pdf.probe({"best_pdf_url": url, "doi": "10.1/example"}, timeout=1)
        get.assert_called_once_with(url, timeout=1)
        self.assertEqual(result, {"doi": "10.1/example", "status": "rate_limited", "url": "", "retry_after": "120"})
