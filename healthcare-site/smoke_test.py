from html.parser import HTMLParser
from pathlib import Path
import re

ROOT = Path(__file__).parent
html = (ROOT / "index.html").read_text(encoding="utf-8")
css = (ROOT / "styles.css").read_text(encoding="utf-8")

class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.hrefs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.hrefs.append(attrs["href"][1:])

audit = Audit()
audit.feed(html)
assert len(audit.ids) == len(set(audit.ids)), "Duplicate HTML id found"
missing = sorted(set(audit.hrefs) - set(audit.ids))
assert not missing, f"Broken in-page links: {missing}"
assert "<main" in html and "<header" in html and "<footer" in html
assert re.search(r"@media\\s*\\(max-width:\\s*720px\\)", css)
assert re.search(r"@media\\s*\\(max-width:\\s*420px\\)", css)
assert "prefers-reduced-motion" in css
print(f"HTML/CSS smoke audit passed: {len(audit.ids)} unique IDs, {len(audit.hrefs)} in-page links, responsive breakpoints present.")
