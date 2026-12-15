---
title: "Windows Enumeration & PrivEsc"
description: "Windows enumeration and privilege-escalation checklist — through to post-Administrator secret dumping."
category_label: "CPTS Playbook"
section: "Procedures"
order: 12
---
# **Enumeration**

- Enumerate users and groups
  - [ ] List local users and groups
  - Check membership of interesting groups: Local Administrators, Remote Desktop Users (RDP), Remote Management Users (WinRM)
- Enumerate OS information
  - [ ] Windows version and build number
  - [ ] Architecture (32 / 64 bit)
- Enumerate network information
  - [ ] IP addresses and interfaces
  - [ ] Active connections and listening ports
- Enumerate programs and processes
  - [ ] List installed applications and services
  - [ ] Look for running apps that are not installed
- [ ] Enumerate security features

# **Privilege Escalation — Global**

- [ ] Try WinPEAS
- Look for vulnerable services:
  - [ ] Weak executable permissions
  - [ ] Alterable executable path
  - [ ] Unquoted service paths
  - [ ] Services prone to DLL hijacking
- [ ] Check if `AlwaysInstallElevated` is enabled
- [ ] Search for CVEs in installed programs
- [ ] Check for known exploits for the Windows version

# **Privilege Escalation — Per User**

- [ ] Check the user's privileges
- [ ] Check group memberships
- [ ] Look for secrets in shell environment variables
- [ ] Hunt for credentials
- [ ] Look for unquoted service paths
- [ ] Look for exploitable scheduled tasks
- [ ] Try planting malicious SCF and `.lnk` files on writable SMB shares

# **After Administrator**

- Dump secrets:
  - [ ] Credentials via LaZagne
  - [ ] Dump SAM & LSA
  - [ ] Dump LSASS memory
  - [ ] Dump `NTDS.dit` (if Domain Controller)
