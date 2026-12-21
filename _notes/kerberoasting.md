---
title: "Kerberoasting"
description: "Cracking service-account passwords from TGS tickets any domain user can request — the classic path to a privileged account."
category_label: "Technique"
---

**Kerberoasting** abuses a feature of Kerberos: any authenticated domain user can
request a service ticket (TGS) for any account that has a **Service Principal Name
(SPN)** set. Part of that ticket is encrypted with the service account's password
hash, so it can be **cracked offline** — no elevated rights, no touching the target
service. For authorized testing only.

## How it works

Service accounts (SQL, IIS, custom apps) run under domain users and carry an SPN.
When you request a TGS for that SPN, the KDC encrypts a portion of the ticket with
a key derived from the **service account's** password. Request it, extract the
hash, and crack it at your leisure. Service accounts often have old, weak,
human-chosen passwords and excessive privileges — which is what makes this so
productive.

## Requirements

- Any valid domain credentials (plaintext, NT hash, or a Kerberos ticket).
- One or more accounts with an SPN set (`servicePrincipalName`).

## Roasting it

```bash
# NetExec — dump all roastable hashes
nxc ldap <dc> -u <u> -p <p> --kerberoasting kerb.txt
# Impacket
impacket-GetUserSPNs -request -dc-ip <dc> <domain>/<u>:<p> -outputfile kerb.txt
```

```powershell
# Rubeus (from a domain-joined host)
Rubeus.exe kerberoast /outfile:kerb.txt
```

Crack with hashcat: `hashcat -m 13100 kerb.txt <wordlist>`.

## Targeted Kerberoasting

If you hold `GenericWrite`/`GenericAll` over a user that has **no** SPN, set one
temporarily, roast it, then remove it — see the
[AD Attack Primitives Cheatsheet]({{ '/notes/ad-attack-primitives/' | relative_url }}).

## Tips

- An `etype 23` (RC4) hash cracks far more easily than `etype 17/18` (AES). If you
  only get AES, pivot to another path rather than grinding.
- Low and slow: you can roast with any single user, so it's a reliable first move
  once you have one credential.
- Kin to [AS-REP Roasting]({{ '/notes/as-rep-roasting/' | relative_url }}), which
  attacks the `AS-REP` and needs no credentials at all.
