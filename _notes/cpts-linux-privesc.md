---
title: "Linux Enumeration & PrivEsc"
description: "Linux enumeration and privilege-escalation checklist — global vectors and per-user checks."
category_label: "CPTS Playbook"
section: "Procedures"
order: 11
---
# **Enumeration**

- Enumerate users and groups
  - [ ] List local users
  - [ ] List local groups
  - [ ] Currently logged-on users
  - [ ] Last logins
  - Check membership of interesting groups: `wheel`, `docker`, `shadow`, `lxc`/`lxd`, `disk`, `adm`
- Enumerate OS information
  - [ ] Linux distribution
  - [ ] Kernel version
  - [ ] Architecture (32 / 64 bit)
  - [ ] Is it AD domain-joined?
- Enumerate network information
  - [ ] IP addresses and interfaces
  - [ ] Active connections and listening ports
- Enumerate programs and processes

# **Privilege Escalation — Global**

- [ ] Identify the distro and kernel version
- [ ] Check for credentials in web-app config files
- [ ] Check interesting directories (`/opt`, `/var/mail`, etc.)
- [ ] Check capabilities
- [ ] Check if `sudo` is vulnerable (CVE-2023-22809)
- [ ] Internal Nmap scan
- [ ] Check PwnKit
- [ ] Check LogRotate (3.8.8, 3.11.0, 3.15.0, 3.18.0)
- [ ] Monitor processes for anything interesting
- [ ] Look for writable Docker socket files
- [ ] Look for hijackable Tmux sessions
- [ ] Check for NFS shares with `no_root_squash`
- [ ] Check kernel exploits (DirtyCow, DirtyPipe)
- [ ] Sniff traffic with tcpdump — any cleartext creds?

# **Privilege Escalation — Per User**

- [ ] Check group memberships
- [ ] Check `sudo` rights
- [ ] Check environment variables
- [ ] Look for SSH keys in the home directory
- [ ] Check for hidden files in the home directory
- [ ] Check history files
- [ ] Hunt for interesting files
- [ ] Enumerate SUID / SGID binaries
- Check for exploitable cronjobs: system-wide, user-specific, and regularly repeating processes (hidden cron)
- [ ] Try to read other users' home dirs (`.ssh/id_rsa`, `.bash_history`)
- [ ] Try the user's password for other users
- [ ] Run `linpeas.sh`
