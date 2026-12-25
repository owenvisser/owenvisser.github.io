# Refresh local-preview copies of the HTML blog posts inside blog.html.
# Run from any directory: python build_blog.py
from pathlib import Path
from html.parser import HTMLParser

root = Path(__file__).resolve().parent
page = root / 'blog.html'
html = page.read_text(encoding='utf-8')

class PostLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.posts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'a' and 'post-link' in attrs.get('class', '').split():
            self.posts.append((attrs['href'][1:], attrs['data-file']))

parser = PostLinks()
parser.feed(html)
start = '<!-- BEGIN GENERATED POSTS -->'
end = '<!-- END GENERATED POSTS -->'
templates = []
for slug, filename in parser.posts:
    content = (root / filename).read_text(encoding='utf-8').strip()
    templates.append(f'<template id="post-{slug}">\n{content}\n</template>')
page.write_text(html.split(start, 1)[0] + start + '\n' + '\n'.join(templates) + '\n    ' + end + html.split(end, 1)[1], encoding='utf-8')
