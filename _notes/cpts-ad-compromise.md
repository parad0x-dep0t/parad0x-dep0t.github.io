---
title: "Active Directory Compromise"
description: "My step-by-step AD attack procedure — from live-host enumeration to foothold to full-domain attack paths."
category_label: "CPTS Playbook"
section: "Procedures"
order: 10
---
# **Live Host Enumeration**

- [ ] Conduct a ping sweep on the IP range
- [ ] Use NetExec on the IP range (better information)
- [ ] Use Responder to catch IP addresses

> Be sure to properly understand the role of each host. Do your service enumeration.

# **User Enumeration**

<details markdown="1">
<summary>**With foothold**</summary>

- [ ] Get user list via SMB

</details>

<details markdown="1">
<summary>**Without foothold**</summary>

- [ ] Attempt to get user list via SMB Null Authentication
- [ ] Attempt to get user list via LDAP Anonymous Bind
- [ ] Attempt to get user list via RPCClient
- [ ] Attempt to get user list via RID brute-forcing
- [ ] Attempt to get user list via Kerbrute-ing

> At least try the SMB, LDAP, RPCClient and RID methods — none is guaranteed to find all users.

</details>

# **Get Foothold**

- [ ] Find Kerberoastable users from the user list
- [ ] Find AS-REP-roastable users from the user list
- [ ] Use Responder to catch credential hashes
- [ ] Try SMB Null Authentication to spider shares for credentials
- [ ] Get `SYSTEM` / `root` on a domain-joined host to get a computer account
- [ ] As a last resort, try password spraying with the user list

> Password spraying can lock accounts due to repeated failed attempts — use cautiously.

# **Attacks**

- [ ] Use SharpHound to collect data for BloodHound
- [ ] Check compromised hosts in BloodHound for outbound attack paths
- [ ] Use NetExec to check command execution via SMB, WinRM, and RDP for each compromised user
- [ ] Kerberoast / AS-REP roast
- [ ] Look for credentials in GPOs (`gpp_password`, `autologin`)
- [ ] For each compromised user, spider readable SMB shares for sensitive info
- [ ] For each compromised user, conduct SMB hash-theft on writable shares
- [ ] Look for passwords in user description fields
- [ ] Check the DC's SYSVOL share for scripts containing credentials
- [ ] NoPac / PrintNightmare / PetitPotam
- [ ] Try compromised local-admin hashes on other hosts
- [ ] Try Responder on different hosts
- [ ] Look for users with the `PASSWD_NOTREQD` flag
- [ ] Password spray using previously found passwords
