---
title: "Active Directory Compromise"
description: "My step-by-step AD attack procedure — from live-host enumeration to foothold to full-domain attack paths."
category_label: "CPTS Playbook"
section: "Procedures"
order: 10
---

The checklist I run on a domain, foothold to DA. For the *why* behind the order —
and the credential sources that keep paying off — see the
[AD Enumeration & Privesc SOP]({{ '/notes/ad-enumeration-sop/' | relative_url }});
for the one-liners, the [AD Attack Primitives Cheatsheet]({{ '/notes/ad-attack-primitives/' | relative_url }}).
Authorized targets only.

## Live host enumeration

- [ ] Ping-sweep the IP range
- [ ] Run NetExec across the range (richer than a ping sweep)
- [ ] Run Responder to catch hosts reaching out

> Understand each host's role before attacking it — do your service enumeration first.

## User enumeration

<details markdown="1">
<summary>**With a foothold**</summary>

- [ ] Pull the user list over SMB

</details>

<details markdown="1">
<summary>**Without a foothold**</summary>

- [ ] SMB null-session user list
- [ ] LDAP anonymous-bind user list
- [ ] rpcclient user list
- [ ] RID brute-forcing
- [ ] Kerbrute user enumeration

> Try SMB, LDAP, rpcclient and RID — none alone is guaranteed to return every user.

</details>

## Get a foothold

- [ ] Find Kerberoastable users in the list
- [ ] Find AS-REP-roastable users in the list
- [ ] Run Responder to capture credential hashes
- [ ] Spider readable shares via SMB null session for credentials
- [ ] Get `SYSTEM` / `root` on a domain-joined host for a machine account
- [ ] As a last resort, password-spray the user list

> Spraying can lock accounts on repeated failures — use it cautiously.

## Attacks

- [ ] Collect with SharpHound and map outbound paths in BloodHound
- [ ] For each compromised user, test exec over SMB, WinRM and RDP with NetExec
- [ ] Kerberoast / AS-REP roast
- [ ] Hunt credentials in GPOs (`gpp_password`, `autologin`)
- [ ] Spider each user's readable SMB shares for secrets
- [ ] SMB hash theft on writable shares
- [ ] Check user description fields for passwords
- [ ] Read the DC's `SYSVOL` for scripts with hardcoded creds
- [ ] NoPac / PrintNightmare / PetitPotam where applicable
- [ ] Replay local-admin hashes on other hosts
- [ ] Re-run Responder from different hosts
- [ ] Look for accounts with `PASSWD_NOTREQD`
- [ ] Spray any newly recovered passwords
