---
title: "Web Application Testing"
description: "How I kick off a web-app assessment — fingerprint, map the surface, discover content, then hand off to the full checklist."
category_label: "CPTS Playbook"
section: "Procedures"
order: 13
---

The opening moves on a web target: figure out what it's running, map the attack
surface, and discover hidden content before I start testing individual bugs. Once
the surface is mapped, I work the
[Web Application Pentest Checklist]({{ '/notes/web-app-pentest-checklist/' | relative_url }})
category by category. Authorized targets only.

## Fingerprint the stack

- [ ] `whatweb <url>` — server, framework, CMS, versions
- [ ] Response headers (`Server`, `X-Powered-By`, `Set-Cookie` shape)
- [ ] Wappalyzer / builtwith for the client-side stack
- [ ] TLS: certificate names/SANs (extra hostnames), supported versions
- [ ] `nikto -h <url>` — quick misconfig and known-file sweep

## Map the surface

- [ ] Subdomain enumeration (`ffuf`/`amass`), then resolve and probe live hosts
- [ ] Virtual-host fuzzing against the IP (`ffuf -H "Host: FUZZ.<domain>"`)
- [ ] Spider the app (Burp) to collect links, params and forms
- [ ] Identify auth surface: register, login, password reset, 2FA, SSO/OAuth
- [ ] Identify roles and privilege boundaries (anon vs user vs admin)
- [ ] Catalogue APIs — REST/GraphQL endpoints, and params in JS bundles

## Content discovery

- [ ] Directory/file fuzzing, no extension (`ffuf`/`feroxbuster`)
- [ ] Fuzz common extensions for the detected stack (`.php`, `.aspx`, `.bak`, `.zip`)
- [ ] `robots.txt`, `sitemap.xml`, `security.txt`
- [ ] Exposed VCS: `.git/`, `.svn/` (dump and review history for secrets)
- [ ] `exiftool` on any documents found — metadata, usernames, paths
- [ ] Source maps and comments in JS for endpoints, keys and debug routes

## Then

- [ ] Work the [Web Application Pentest Checklist]({{ '/notes/web-app-pentest-checklist/' | relative_url }}) against the mapped surface, prioritising auth, access control (IDOR) and injection.
