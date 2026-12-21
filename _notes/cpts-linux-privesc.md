---
title: "Linux Enumeration & PrivEsc"
description: "Linux enumeration and privilege-escalation checklist — global vectors and per-user checks."
category_label: "CPTS Playbook"
section: "Procedures"
order: 11
---

The checklist I work down on a Linux host after landing a shell. For the vector
map and post-exploitation pillaging, see the
[PrivEsc Methodology]({{ '/notes/privesc-methodology/' | relative_url }}). Authorized targets only.

## Enumeration

- Users and groups
  - [ ] Local users
  - [ ] Local groups
  - [ ] Currently logged-on users
  - [ ] Last logins
  - [ ] Membership of interesting groups: `wheel`, `docker`, `shadow`, `lxc`/`lxd`, `disk`, `adm`
- OS information
  - [ ] Distribution
  - [ ] Kernel version
  - [ ] Architecture (32 / 64 bit)
  - [ ] AD domain-joined?
- Network information
  - [ ] IP addresses and interfaces
  - [ ] Active connections and listening ports
- [ ] Programs and processes

## Privilege escalation — global

- [ ] Identify the distro and kernel version
- [ ] Credentials in web-app config files
- [ ] Interesting directories (`/opt`, `/var/mail`, etc.)
- [ ] Capabilities (`getcap -r / 2>/dev/null`)
- [ ] Vulnerable `sudo` (e.g. CVE-2023-22809)
- [ ] Internal Nmap scan
- [ ] PwnKit (CVE-2021-4034)
- [ ] Logrotate (3.8.8, 3.11.0, 3.15.0, 3.18.0)
- [ ] Monitor processes for anything interesting (`pspy`)
- [ ] Writable Docker socket
- [ ] Hijackable tmux sessions
- [ ] NFS shares with `no_root_squash`
- [ ] Kernel exploits (DirtyCow, DirtyPipe)
- [ ] Sniff traffic with tcpdump — cleartext creds?

## Privilege escalation — per user

- [ ] Group memberships
- [ ] `sudo` rights (`sudo -l`)
- [ ] Environment variables
- [ ] SSH keys in the home directory
- [ ] Hidden files in the home directory
- [ ] History files
- [ ] Interesting files generally
- [ ] SUID / SGID binaries
- [ ] Exploitable cronjobs: system-wide, user-specific, and hidden/repeating
- [ ] Read other users' home dirs (`.ssh/id_rsa`, `.bash_history`)
- [ ] Try the user's password for other users
- [ ] Run `linpeas.sh`
