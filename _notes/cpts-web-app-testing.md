---
title: "Web Application Testing"
description: "Quick web-app enumeration checklist to kick off testing."
category_label: "CPTS Playbook"
section: "Procedures"
order: 13
---
# **Enumeration**

- [ ] `whatweb`
- [ ] Subdomain enumeration
- [ ] Fuzz web pages (without extensions)
  - [ ] Fuzz common file types
- [ ] `robots.txt`
- [ ] `.git`
- [ ] `sitemap.xml`
- [ ] `exiftool` on any document files found — any interesting metadata?
- [ ] `nikto`

For the full web methodology, see the [Web Application Pentest Checklist]({{ '/notes/web-app-pentest-checklist/' | relative_url }}).
