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


if __name__ == "__main__":
    unittest.main()
