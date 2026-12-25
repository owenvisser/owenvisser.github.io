# Owen Visser — GitHub Pages website

All pages share `css/site.css`, a white Georgia-serif reading layout with a sticky contents sidebar.

- `index.html`: homepage, biography, CV and profile links.
- `academic.html`: education, research, publications, presentations, service and awards.
- `professional_history.html`: roles and technical skills.
- `software.html`: packages, tutorials, repositories and side projects.
- `blog.html`: blog contents and article viewer; post source files are in `blog/`.
- `travel.html`: photo journal, intentionally unlisted in the primary navigation.
- `img/`, `files/`, and legacy `js/`, `sass/`, `vendor/` assets remain in their original paths.

## Local preview (PowerShell)

From the website folder:

```powershell
Start-Process .\index.html
```

No local web server is needed. The blog uses embedded preview copies of its post files locally, and reads the original files on GitHub Pages.

## Add or edit a blog post

1. Create or edit an ordinary HTML fragment in `blog/` (see existing examples).
2. For a new post, add a link to `#post-list` in `blog.html`, newest first:

```html
<a class="post-link" href="#my-post" data-file="blog/my-post.html">
  <time datetime="2026-12-25">Dec 25, 2026</time>
  <strong>My Post</strong>
</a>
```

3. Refresh the local-preview copies after editing a post or adding one:

```powershell
python .\build_blog.py
```

Use `py .\build_blog.py` if your Windows Python installation uses `py`. Do not manually edit the generated templates in `blog.html`. The hosted site loads the individual HTML post files directly. The first sidebar entry is the default; each article also has a URL such as `blog.html#my-post`.

## Publish

Copy the contents of this folder into the existing GitHub Pages repository root, preserving the folder paths. Keep your existing `.git` directory. Commit and push the updated files as usual. The three blog articles are example posts, not original research articles.
