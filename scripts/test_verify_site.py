"""Offline checks for sitemap coverage and link diagnostics."""
import io
import unittest
from contextlib import redirect_stdout
from unittest.mock import patch

import verify_site as site


def parse(source):
    markup = site.PageMarkup()
    markup.feed(source)
    markup.close()
    return markup


class IndexCoverageTests(unittest.TestCase):
    def test_explicit_noindex(self):
        self.assertTrue(parse('<META content="follow, NOINDEX" NAME=robots>').noindex)
        self.assertFalse(parse('<!-- <meta name=robots content=noindex> -->'
                               '<meta name=description content=noindex>').noindex)

    def test_redirect_requires_review(self):
        page = parse('<meta content="0; URL=/new/" http-equiv=refresh>')
        self.assertTrue(page.redirect)
        self.assertFalse(page.noindex)

    def test_equal_counts_do_not_mask_different_urls(self):
        with patch.object(site, "ERRORS", []) as errors, redirect_stdout(io.StringIO()):
            site.check_index_coverage({"/", "/practice/"}, {"/", "/old/"})
            self.assertEqual(len(errors), 2)
            self.assertIn("/practice/", errors[0])
            self.assertIn("/old/", errors[1])


class SlashTests(unittest.TestCase):
    def test_all_occurrences_including_queries_and_relative_links(self):
        page = parse('<a href="../test?q=x">a</a>\n<area href="/test#intro">'
                     '<a href="https://mylexsophia.com/test">b</a>'
                     '<a href="//mylexsophia.com/test">c</a>')
        self.assertEqual(list(page.missing_slashes("/dir/", {"/test/"})),
                         [("/dir/", 1, "/test")] + [("/dir/", 2, "/test")] * 3)

    def test_base_and_non_page_links(self):
        page = parse('<base href="/dir/"><a href=test>ok</a>'
                     '<a href="/dir/test/">slash</a><a href="file.pdf">file</a>'
                     '<a href="//elsewhere.com/dir/test">external</a>'
                     '<a href="mailto:test@example.com">mail</a>'
                     '<script>"<a href=/dir/test>"</script><!-- <a href=/dir/test> -->')
        self.assertEqual(list(page.missing_slashes("/", {"/dir/test/"})),
                         [("/", 1, "/dir/test")])


class PublishingChecks(unittest.TestCase):
    def test_inline_book_urls(self):
        ledger = {"amazon": {"link_format": "https://www.amazon.co.jp/dp/{asin}?tag=test"},
                  "books": [{"asin": "1234567890", "asin_status": "confirmed"},
                            {"asin": "1111111111", "asin_status": "isbn10",
                             "url_current": "https://link.amazon/demo"}]}
        allowed = site.affiliate_urls(ledger)
        with patch.object(site, "ERRORS", []) as errors:
            site.check_affiliates('<script>const book = {"url":"https://www.amazon.co.jp/dp/1234567890?tag=test"}</script>'
                                  '<a href="https://link.amazon/demo">Book</a>', "index.html", allowed)
            self.assertFalse(errors)
            site.check_affiliates('{"url":"https://www.amazon.co.jp/dp/1111111111?tag=test"}', "index.html", allowed)
            self.assertEqual(len(errors), 1)

    def test_article_image(self):
        for invalid in [None, "", " ", [], {}, {"url": ""}]:
            self.assertFalse(site.has_article_image(invalid))
        for valid in ["cover.jpg", ["cover.jpg"], {"@type": "ImageObject", "url": "cover.jpg"}]:
            self.assertTrue(site.has_article_image(valid))


if __name__ == "__main__":
    unittest.main()
