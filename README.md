# parad0x-dep0t.github.io

My personal offensive-security site — pentest writeups, methodology, and CTF-style
lab walkthroughs. Built with Jekyll, deploys to GitHub Pages.

## Deploy to `parad0x-dep0t.github.io`

1. Create a repo named **`parad0x-dep0t.github.io`** on GitHub (must match your username exactly (parad0x-dep0t)).
2. Push these files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "init: parad0x security site"
   git branch -M main
   git remote add origin https://github.com/parad0x-dep0t/parad0x-dep0t.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The included workflow (`.github/workflows/pages.yml`) builds and deploys on every push.
4. Your site goes live at `https://parad0x-dep0t.github.io`.

## Run locally

```bash
bundle install
bundle exec jekyll serve
# → http://127.0.0.1:4000
```

## Structure

```
_config.yml        # site settings — edit title, social links here
index.html         # home page
writeups.html      # /writeups/ index
notes.html         # /notes/ index
about.md           # /about/
_posts/            # writeups (YYYY-MM-DD-title.md)
_notes/            # methodology / cheatsheets
_layouts/          # page templates
_includes/         # sidebar, head, footer
assets/css/        # dark terminal theme
```

## Add a writeup

Create `_posts/2026-11-17-title.md`:

```markdown
---
title: Box Name
description: One-line summary.
date: 2026-11-17
platform: Windows      # or Linux
category_label: AD      # free text tag
difficulty: Medium
lab: HackSmarter        # shows the redaction disclaimer banner
tags: [kerberoasting, adcs]
---

Your content here.
```

## Edit who you are

Open `_config.yml` and update `title`, `author`, `email`, and the `social:` block.
Fill in `twitter`, `linkedin`, `hackthebox` to show those links in the sidebar
(leave blank to hide).

---

All labs documented here are intentionally vulnerable training environments.
Content is for education and authorized testing only.
