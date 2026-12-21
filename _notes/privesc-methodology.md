---
title: "Linux & Windows PrivEsc Methodology"
description: "The privilege-escalation technique map I work down on Linux and Windows hosts, plus post-exploitation pillaging."
category_label: "Methodology"
---

A quick technique map for host privilege escalation — the vectors worth checking,
grouped by OS. This is the overview; the step-by-step checklists live in
[Linux Enumeration & PrivEsc]({{ '/notes/cpts-linux-privesc/' | relative_url }}) and
[Windows Enumeration & PrivEsc]({{ '/notes/cpts-windows-privesc/' | relative_url }}).
Techniques only, for authorized testing.

## Linux — first steps

- Scan the network with Nmap; enumerate services on every open port (TCP **and** UDP).
- If a web app is present, fuzz directories and vhosts with dirsearch / ffuf / gobuster.

## Linux PrivEsc vectors

- Sudo misconfigurations
- SUID binaries
- Cron jobs
- Kernel exploits
- `PATH` abuse
- Capabilities
- Vulnerable services
- LXD / Docker group
- Logrotate
- Exploitable libraries
- Find a CVE and exploit it

## Windows PrivEsc vectors

- **Access token abuse** — `SeImpersonate`, `SeTakeOwnershipPrivilege`, etc.
- **Privileged group membership** — Backup Operators, DnsAdmins, etc.
- UAC bypass
- **Kernel exploits** — SeriousSAM / HiveNightmare, PrintNightmare
- Legacy OS exploitation (EternalBlue)
- Unquoted service paths
- Weak service permissions
- Scheduled-task abuse
- Permissive registry ACLs
- Modifiable registry autorun binary
- AlwaysInstallElevated
- Vulnerable third-party programs
- Malicious SCF and `.lnk` files (hash stealing)
- Citrix breakout
- VMDK / VHD / VHDX files

## Pillaging (post-exploitation)

- Credential hunting — SMB/NFS shares, `unattend.xml`, config files
- Credential sniffing
- SAM, LSA, LSASS, and NTDS.dit secret dumping
- Browser cookie / credential stealing
