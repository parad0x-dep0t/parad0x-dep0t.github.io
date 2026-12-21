# CLAUDE.md — project context for parad0x-dep0t.github.io

This is **parad0x's** personal offensive-security site: pentest writeups, methodology
notes, and CTF-style lab walkthroughs. Jekyll static site, deployed to GitHub Pages.

- **Live:** https://parad0x-dep0t.github.io
- **Repo:** github.com/parad0x-dep0t/parad0x-dep0t.github.io (user site → served from `main`)
- **Source of content:** the user's Notion workspace (pages are hand-converted into Jekyll posts/notes).

## Stack & deploy

- **Jekyll** via the `github-pages` gem (see `Gemfile`). No external theme — all layouts are local.
- **Build/deploy:** GitHub Actions (`.github/workflows/pages.yml`) builds on every push to `main` and deploys to Pages. Goes live ~1–2 min after push.
- **Pages source** is set to "GitHub Actions" in repo Settings → Pages.
- Local dev: `bundle install` then `bundle exec jekyll serve` → http://127.0.0.1:4000
- CSS/JS are cache-busted with `?v={{ site.time }}` in `head.html` / `default.html`, so edits land immediately for visitors.

## Layout of the repo

```
_config.yml           site settings; `social:` block; `notes` collection; plugins
index.html            HOME = searchable dashboard (hero + #q search + #chips + #grid of all cards)
writeups.html         /writeups/  — filterable grid of posts (chips filter by platform)
notes.html            /notes/     — filterable grid of notes (chips filter by category)
about.md              /about/
search.json           Jekyll-generated JSON index powering the command palette
_posts/               writeups (filename: YYYY-MM-DD-slug.md)
_notes/               notes collection (filename: slug.md)
_layouts/             default.html, post.html (writeups + notes), page.html
_includes/            head.html, sidebar.html, footer.html, card.html
assets/css/style.css  the whole dark-terminal theme
assets/js/app.js      card filtering + command palette + auto-contents (vanilla JS, no deps)
assets/img/<slug>/    hosted screenshots for writeups
```

## How the UX works (so you don't break it)

- **Command palette:** `app.js` fetches `search.json` and opens on `/` or Ctrl/Cmd-K. Searches title + group + section + tags + body.
- **Card grid filtering:** a page has `#q` (search input), `#chips` (buttons; `data-field="group"` or `"platform"`), and `#grid` of `.ccard`s rendered by `_includes/card.html`. Each card carries `data-group`, `data-platform`, `data-text`. JS hides non-matching cards.
- **Auto "contents":** `post.html` wraps content in `.post-body` and has an empty `<nav id="toc">`. `app.js` builds a jump-list if the article has ≥4 headings (skipping headings inside `<details>`/`.callout`).
- **Gotcha already fixed:** `[hidden] { display:none !important }` sits at the top of `style.css` — needed because `.palette`/`.ccard` set `display:flex`, which otherwise overrides the `hidden` attribute. Keep it.

## Adding content

**New writeup** → `_posts/YYYY-MM-DD-slug.md`:
```yaml
---
title: "Box Name"
description: "One-line path summary."
date: 2026-11-17
platform: "Windows"            # or Linux — drives the platform chip/badge
category_label: "Active Directory"
difficulty: "Hard"
lab: "HackSmarter"             # presence shows the redaction disclaimer banner
tags: [kerberoasting, adcs]
---
```

**New note** → `_notes/slug.md`:
```yaml
---
title: "Thing"
description: "One-liner."
category_label: "Methodology"  # Methodology | Checklist | Cheatsheet | Technique | CPTS Playbook
section: "Procedures"          # optional sub-label (used by CPTS pages)
order: 10                      # optional int for ordering
---
```
If you add a new `category_label`, add a matching chip (`data-f="<exact value>"`) to `index.html` and `notes.html`.

**Screenshots:** put files under `assets/img/<slug>/` and reference with
`![alt]({{ '/assets/img/<slug>/x.png' | relative_url }})`.

## CONTENT SAFETY RULES — do not violate

The user holds OSCP/CPTS. Publishing certain content can get certifications **revoked**.
- **Only publish** retired/allowed lab writeups and technique-level methodology.
- **NEVER publish:** OSCP/CPTS **exam** content, OffSec **lab** solutions (e.g. OSCP-A/B/C, Medtech, Poseidon, challenge labs), or anything marked incomplete that reveals an active-lab solution.
- **Redact** flags, cracked passwords, and real secrets. A lab's *given* starting credentials are fine to show.
- The three published writeups (Orion, Messenger, Fragments) were the user's vetted "Public Walkthroughs." Fragments is intentionally marked **in progress** (not rooted).

## Current state / open items

- **Content:** 3 writeups (Orion, Messenger, Fragments) + 11 notes (incl. a CPTS Playbook section: Service Enumeration, AD Compromise, Linux/Windows PrivEsc, Web App Testing).
- **Screenshots:** 9 curated images hosted (topology + a BloodHound graph + a proof shot per box). ~100 more exist in Notion but were intentionally not bulk-imported.
- **Pentester Path** (Notion) was deliberately NOT mass-imported (28 generic HTB Academy module notes). Add specific modules only on request.
- **TODO the user may ask for:**
  - Fill real social links in `_config.yml` (`social.twitter/linkedin/hackthebox` are blank → hidden in sidebar).
  - Update the name on `about.md` (currently "parad0x").
  - Add specific Pentester Path modules.
  - Host more screenshots if wanted.

## Conventions

- Keep it a **static, dependency-free** site — vanilla JS only, no build step beyond Jekyll.
- Writeups use `##` for section headings; cheatsheet notes use `#` (styled down via `.post-body > h1`).
- Commit to `main`; the Action deploys. Branch only if the user asks.
