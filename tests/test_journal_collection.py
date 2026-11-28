import json
import os
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch
from urllib.parse import parse_qs, urlparse

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
sys.path.insert(0, str(SCRIPTS))

from fetch_incremental import effective_start_date, load_agriculture_decisions  # noqa: E402
from journal_collection import collect_journals, load_catalog, openalex_records  # noqa: E402
import run_update  # noqa: E402


CATALOG = [{"journal": "Example Journal", "openalex_issn": "1111-1111", "crossref_issn": "2222-2222"}]


class JournalCollectionTests(unittest.TestCase):
    def test_crossref_only_article_is_collected_and_reported(self):
        def fake_fetch(url):
            if urlparse(url).netloc == "api.openalex.org":
                return {"results": [], "meta": {"next_cursor": None}}
            self.assertNotIn("type%3Ajournal-article", url)
            self.assertIn("cursor=%2A", url)
            return {"message": {"items": [{"DOI": "10.1000/new", "title": ["Publisher-first paper"], "type": "journal-article", "published-online": {"date-parts": [[2026, 9, 6]]}}], "next-cursor": None}}

        records, audit = collect_journals(CATALOG, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=1)

        self.assertEqual([record["doi"] for record in records], ["10.1000/new"])
        self.assertEqual(audit["journals"][0]["crossref_only_dois"], ["10.1000/new"])

    def test_correction_is_excluded_with_an_audit_reason(self):
        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [], "meta": {"next_cursor": None}}
            return {"message": {"items": [{"DOI": "10.1000/correction", "title": ["Correction to: Original paper"], "type": "journal-article"}], "next-cursor": None}}

        records, audit = collect_journals(CATALOG, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=1)

        self.assertEqual(records, [])
        self.assertEqual(audit["journals"][0]["crossref"]["excluded"], {"title:correction": 1})

    def test_journal_housekeeping_pages_are_excluded(self):
        titles = (
            "Editorial Board",
            "CURRENT EVENTS",
            "INN/ENNS/JNNS - Membership Applic. Form",
            "IEEE Transactions on Artificial Intelligence Publication Information",
            "IEEE Transactions on Neural Networks and Learning Systems Information for Authors",
            "IEEE Computational Intelligence Society",
        )

        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [], "meta": {"next_cursor": None}}
            items = [{"DOI": f"10.1000/housekeeping-{index}", "title": [title], "type": "journal-article"} for index, title in enumerate(titles)]
            return {"message": {"items": items, "next-cursor": None}}

        records, audit = collect_journals(CATALOG, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=1)

        self.assertEqual(records, [])
        self.assertEqual(sum(audit["journals"][0]["crossref"]["excluded"].values()), len(titles))

    def test_article_with_society_in_its_title_is_not_filtered(self):
        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [], "meta": {"next_cursor": None}}
            return {"message": {"items": [{"DOI": "10.1000/society", "title": ["Security for a Digital Society"], "type": "journal-article", "published-online": {"date-parts": [[2026, 9, 6]]}}], "next-cursor": None}}

        records, _ = collect_journals(CATALOG, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=1)

        self.assertEqual([record["doi"] for record in records], ["10.1000/society"])

    def test_online_date_beats_a_later_print_date(self):
        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [{"doi": "https://doi.org/10.1000/date", "display_name": "Date precedence", "publication_year": 2026, "publication_date": "2026-09-05", "type": "article"}], "meta": {"next_cursor": None}}
            return {"message": {"items": [{"DOI": "10.1000/date", "title": ["Date precedence"], "type": "journal-article", "published-print": {"date-parts": [[2026, 10, 1]]}}], "next-cursor": None}}

        records, _ = collect_journals(CATALOG, "2026-09-01", "2026-10-01", fetch_json=fake_fetch, workers=1)

        self.assertEqual(records[0]["date"], "2026-09-05")

    def test_same_doi_from_two_catalog_entries_is_collected_once(self):
        catalog = [
            {"journal": "Example Journal A", "openalex_issn": "1111-1111", "crossref_issn": "2222-2222"},
            {"journal": "Example Journal B", "openalex_issn": "3333-3333", "crossref_issn": "4444-4444"},
        ]

        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [{"doi": "https://doi.org/10.1000/shared", "display_name": "Shared result", "publication_year": 2026, "publication_date": "2026-09-06", "type": "article"}], "meta": {"next_cursor": None}}
            return {"message": {"items": [], "next-cursor": None}}

        records, _ = collect_journals(catalog, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=1)

        self.assertEqual([record["doi"] for record in records], ["10.1000/shared"])

    def test_agriculture_screens_articles_across_all_source_tiers(self):
        catalog = [
            {**CATALOG[0], "agriculture_watch": "core"},
            {"journal": "Selective", "openalex_issn": "3333-3333", "crossref_issn": "4444-4444", "agriculture_watch": "selective"},
            {"journal": "Existing AI", "openalex_issn": "5555-5555", "crossref_issn": "6666-6666"},
        ]
        publications = {
            "2222-2222": [
                ("CROP", "Satellite mapping of maize planting areas", ""),
                ("livestock", "Deep learning for dairy cattle feeding", ""),
                ("orchard", "An experiment in apple orchards", "Related work used a machine learning model."),
            ],
            "4444-4444": [
                ("crop", "Satellite mapping of maize planting areas", ""),
                ("citrus", "Deep learning for citrus disease detection", ""),
                ("apple", "Genomic prediction of apple fruit quality", ""),
                ("abstract", "A deep learning approach for yield prediction", "<jats:p>The model predicts wheat yield in field trials.</jats:p>"),
                ("medical", "Deep learning for medical image segmentation", "Related work used this method on wheat crops."),
                ("vision", "A model for image crop classification", ""),
            ],
            "6666-6666": [
                ("field", "Deep learning for wheat disease detection", ""),
                ("security", "Cybersecurity for agricultural sensor networks", ""),
                ("generic", "Graph matching for image retrieval", ""),
            ],
        }

        def fake_fetch(url):
            if "openalex" in url:
                return {"results": []}
            issn = urlparse(url).path.split("/")[2]
            return {"message": {"items": [
                {"DOI": f"10.1000/{doi}", "title": [title], "abstract": abstract,
                 "type": "journal-article", "published-online": {"date-parts": [[2026, 9, 6]]}}
                for doi, title, abstract in publications[issn]
            ]}}

        records, audit = collect_journals(catalog, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=2)

        by_doi = {item["doi"]: item for item in records}
        self.assertEqual(set(by_doi), {
            "10.1000/crop", "10.1000/orchard", "10.1000/citrus", "10.1000/apple", "10.1000/field", "10.1000/security", "10.1000/generic",
        })
        self.assertEqual(len(records), len(by_doi))
        self.assertEqual(by_doi["10.1000/crop"]["source"], "Example Journal")
        for doi in ("crop", "orchard", "citrus", "apple", "field"):
            self.assertEqual(by_doi[f"10.1000/{doi}"]["direction"], "智慧农业")
        self.assertNotIn("direction", by_doi["10.1000/security"])
        self.assertEqual([item["doi"] for item in audit["agriculture_review"]], [
            "10.1000/abstract", "10.1000/medical",
        ])
        self.assertEqual(audit["agriculture_review"][0]["source"], "Selective")

    def test_agriculture_merging_keeps_cultivation_evidence_from_both_abstracts(self):
        catalog = [{**CATALOG[0], "agriculture_watch": "selective"}]
        title = "Deep learning for multispectral mapping"

        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [{
                    "doi": "10.1000/both", "display_name": title, "type": "article",
                    "abstract_inverted_index": {"yield": [1], "wheat": [0]},
                }]}
            return {"message": {"items": [{
                "DOI": "10.1000/both", "title": [title], "type": "journal-article",
                "abstract": "We introduce and evaluate a generic method for interpolation of multispectral signals.",
            }]}}

        records, audit = collect_journals(catalog, "2026-09-06", "2026-09-06", fetch_json=fake_fetch)

        self.assertEqual(records, [])
        self.assertEqual([item["doi"] for item in audit["agriculture_review"]], ["10.1000/both"])

    def test_agriculture_decisions_confirm_or_reject_scope(self):
        catalog = [
            {**CATALOG[0], "agriculture_watch": "core"},
            {"journal": "Selective", "openalex_issn": "3333-3333", "crossref_issn": "4444-4444", "agriculture_watch": "selective"},
        ]

        def fake_fetch(url):
            if "openalex" in url:
                return {"results": []}
            issn = urlparse(url).path.split("/")[2]
            if issn == "2222-2222":
                items = (("reject", "Satellite mapping of wheat"), ("known", "Wheat field study"))
            else:
                items = (("confirm", "Apple orchards"),)
            return {"message": {"items": [
                {"DOI": f"10.1000/{doi}", "title": [title], "type": "journal-article"}
                for doi, title in items
            ]}}

        records, audit = collect_journals(
            catalog, "2026-09-06", "2026-09-06", existing_dois=["10.1000/known"], fetch_json=fake_fetch,
            agriculture_decisions={"10.1000/confirm": True, "10.1000/reject": False},
        )

        self.assertEqual([record["doi"] for record in records], ["10.1000/confirm"])
        self.assertEqual(audit["agriculture_review"], [])

    def test_agriculture_review_registry_normalizes_keys_and_rejects_duplicates(self):
        with tempfile.TemporaryDirectory() as temporary:
            path = Path(temporary) / "decisions.json"
            self.assertEqual(load_agriculture_decisions(path), {})
            path.write_text('{"HTTPS://DOI.ORG/10.1000/Review": true}', encoding="utf-8")
            self.assertEqual(load_agriculture_decisions(path), {"10.1000/review": True})
            path.write_text('{"10.1000/Review": true, "10.1000/review": false}', encoding="utf-8")
            with self.assertRaises(ValueError):
                load_agriculture_decisions(path)

    def test_openalex_pages_without_a_key_and_uses_cursor_with_a_key(self):
        for key, parameter, expected in (("", "page", ["1", "2"]), ("test-key", "cursor", ["*", "more"])):
            with self.subTest(parameter=parameter), patch.dict(os.environ, {"OPENALEX_API_KEY": key}):
                seen = []

                def fake_fetch(url):
                    args = parse_qs(urlparse(url).query)
                    seen.append(args[parameter][0])
                    count = 100 if len(seen) == 1 else 1
                    start = 0 if len(seen) == 1 else 100
                    return {
                        "results": [
                            {"doi": f"10.1000/{index}", "display_name": f"Paper {index}", "type": "article"}
                            for index in range(start, start + count)
                        ],
                        "meta": {"count": 101, "next_cursor": "more" if len(seen) == 1 else None},
                    }

                records, _ = openalex_records(CATALOG[0], "2026-09-06", "2026-09-06", fetch_json=fake_fetch)
                self.assertEqual(seen, expected)
                self.assertEqual(len(records), 101)

    def test_agriculture_catalog_scope(self):
        path = SCRIPTS.parent / "data" / "journals.json"
        catalog = load_catalog(path)
        self.assertEqual(len(catalog), 43)
        self.assertEqual(sum(item.get("agriculture_watch") == "core" for item in catalog), 5)
        self.assertEqual(sum(item.get("agriculture_watch") == "selective" for item in catalog), 21)

    def test_jcs_crossref_issn_uses_the_journal_issn(self):
        catalog_path = Path(__file__).resolve().parents[1] / "data" / "journals.json"
        catalog = load_catalog(catalog_path)
        journal = next(item for item in catalog if item["journal"] == "Journal of Computer Security")

        self.assertEqual(journal["crossref_issn"], "1875-8924")

    def test_adapter_failure_is_explicit_in_the_audit(self):
        def fake_fetch(url):
            if "openalex" in url:
                return {"results": [], "meta": {"next_cursor": None}}
            raise OSError("publisher index unavailable")

        _, audit = collect_journals(CATALOG, "2026-09-06", "2026-09-06", fetch_json=fake_fetch, workers=1)

        self.assertIn("publisher index unavailable", audit["journals"][0]["crossref"]["error"])

    def test_lookback_does_not_expand_before_the_baseline(self):
        self.assertEqual(effective_start_date("2026-09-06", 7, date(2026, 9, 7)), "2026-08-31")
        self.assertEqual(effective_start_date("2026-08-01", 7, date(2026, 9, 7)), "2026-08-01")

    def test_failed_collection_audit_blocks_follow_up_steps(self):
        with tempfile.TemporaryDirectory() as temporary:
            audit_path = Path(temporary) / "collection_audit.json"
            audit_path.write_text(json.dumps({"journals": [{"journal": "Example Journal", "openalex": {"error": "timeout"}, "crossref": {"error": None}}]}), encoding="utf-8")
            with patch.object(run_update, "COLLECTION_AUDIT", audit_path):
                with self.assertRaisesRegex(SystemExit, "Example Journal"):
                    run_update.require_successful_collection_audit()


if __name__ == "__main__":
    unittest.main()
