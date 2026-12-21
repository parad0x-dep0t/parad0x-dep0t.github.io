---
title: "AD Enumeration & Privesc SOP"
description: "My standard operating procedure for Active Directory boxes — from first Nmap to post-foothold privilege checks."
category_label: "Methodology"
---

My go-to checklist for Active Directory engagements. The guiding rule: **don't get
stuck on one attack path — if one doesn't work, enumerate another and move on.**

This note is the *why* and the order of operations. For the tick-box version see
[Active Directory Compromise]({{ '/notes/cpts-ad-compromise/' | relative_url }}),
and for the one-liners the [AD Attack Primitives Cheatsheet]({{ '/notes/ad-attack-primitives/' | relative_url }}).

## Initial enumeration

- Run Nmap (both TCP **and** UDP).
- Work the results port-by-port in numeric order (21, 25, 53, …).
- Generate a hosts file with NetExec and add it to `/etc/hosts`.
- No creds → run NetExec against SMB with null auth, then guest auth.
- With creds → run NetExec against SMB and check share permissions.
- Walk **every** share you can read (`SYSVOL`, `IPC$`, anything) for credentials or useful info.
- Try the `gpp_password` module against SYSVOL.
- Build a user list with `--users` and `--rid-brute`.
- Do Timeroasting, AS-REP roasting, and Kerberoasting (NetExec or Impacket).
- Whenever you get credentials (plaintext **or** hashes), spray them across all users and protocols — LDAP, WinRM, RDP, SMB.

> Don't tunnel-vision on a single path. If an attack stalls, pivot and come back later.

## After a foothold (Windows)

Assume we have a shell. Work through:

- **Privileges** — `whoami /priv`. Look for `SeImpersonate`, `SeRestore`, `SeBackup`, `SeVolume`, `SeShutdown`, `SeTcb`.
- **User files** — `tree /f /a` on the Users folder to map everything readable.
- **Install dirs** — list `C:\` and both `Program Files` folders; note uncommon apps. If XAMPP/IIS is present, check config files (`inetroot`) for credentials.
- **History** — read the PowerShell history file for every user.
- **Automated** — run PowerUp.ps1, winPEAS.exe, or PrivEscCheck.ps1.

## Recurring credential sources

From real boxes, these keep paying off:

- GPP passwords in `SYSVOL\Groups.xml`.
- Service-account profiles under `\Users` (pivot with `RunasCS.exe`).
- PowerShell `ConsoleHost_history.txt`.
- Scripts in IT/admin shares with hardcoded creds.
- Saved browser credentials (e.g. `hack-browser-data`).
- Internal web/chat apps (tunnel with Chisel, then read the chat).

All of the above is technique-level methodology, applied only to intentionally
vulnerable, authorized training labs.
