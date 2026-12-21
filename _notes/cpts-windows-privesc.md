---
title: "Windows Enumeration & PrivEsc"
description: "Windows enumeration and privilege-escalation checklist — through to post-Administrator secret dumping."
category_label: "CPTS Playbook"
section: "Procedures"
order: 12
---

The checklist I work down on a Windows host after landing a shell. For the vector
map and post-exploitation pillaging, see the
[PrivEsc Methodology]({{ '/notes/privesc-methodology/' | relative_url }}). Authorized targets only.

## Enumeration

- Users and groups
  - [ ] Local users and groups
  - [ ] Membership of interesting groups: Local Administrators, Remote Desktop Users (RDP), Remote Management Users (WinRM)
- OS information
  - [ ] Windows version and build number
  - [ ] Architecture (32 / 64 bit)
- Network information
  - [ ] IP addresses and interfaces
  - [ ] Active connections and listening ports
- Programs and processes
  - [ ] Installed applications and services
  - [ ] Running apps that are not installed system-wide
- [ ] Security features (AV, AppLocker, constrained language mode)

## Privilege escalation — global

- [ ] Run WinPEAS
- Vulnerable services:
  - [ ] Weak executable permissions
  - [ ] Alterable executable path
  - [ ] Unquoted service paths
  - [ ] Services prone to DLL hijacking
- [ ] `AlwaysInstallElevated` enabled
- [ ] CVEs in installed programs
- [ ] Known exploits for the Windows build

## Privilege escalation — per user

- [ ] The user's privileges (`whoami /priv`)
- [ ] Group memberships
- [ ] Secrets in shell environment variables
- [ ] Hunt for credentials
- [ ] Unquoted service paths
- [ ] Exploitable scheduled tasks
- [ ] Plant malicious SCF / `.lnk` files on writable SMB shares (hash theft)

## After Administrator

Dump secrets:

- [ ] Credentials via LaZagne
- [ ] SAM & LSA
- [ ] LSASS memory
- [ ] `NTDS.dit` (if a Domain Controller)
