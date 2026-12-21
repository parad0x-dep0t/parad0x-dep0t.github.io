---
title: "Golden Ticket"
description: "Forging a domain-wide TGT with the krbtgt key — total, persistent impersonation of any account in the domain."
category_label: "Technique"
---

A **Golden Ticket** is a forged Kerberos **Ticket Granting Ticket (TGT)** signed
with the **krbtgt** account's key. Because every ticket in the domain is ultimately
trusted via krbtgt, a Golden Ticket lets you impersonate **any user** (including a
non-existent one) to **any service**, domain-wide. It's the endgame primitive and a
persistence mechanism. For authorized testing only.

## How it works

The KDC signs every TGT with the krbtgt account's hash. If you own that hash, you
can mint your own TGTs offline with arbitrary group membership (e.g. Domain Admins)
and the KDC will honour them. Unlike a
[Silver Ticket]({{ '/notes/silver-ticket/' | relative_url }}) — scoped to one
service on one host — a Golden Ticket is good everywhere.

## Requirements

- Domain SID
- **krbtgt** NT hash **or** AES key (pull it with
  [DCSync]({{ '/notes/dcsync/' | relative_url }}) or from `NTDS.dit`)
- Target domain name
- A username to impersonate (often `Administrator`)

## Forge it (Linux — Impacket)

```bash
impacket-ticketer -nthash <krbtgt-NT> -domain-sid <SID> -domain <DOMAIN> Administrator
# or with the AES key (stealthier, matches modern DCs)
impacket-ticketer -aesKey <krbtgt-AES> -domain-sid <SID> -domain <DOMAIN> Administrator
export KRB5CCNAME=$(pwd)/Administrator.ccache
impacket-psexec -k -no-pass <DOMAIN>/Administrator@<dc-fqdn>
```

## Forge it (Windows — Mimikatz)

```txt
kerberos::golden /user:Administrator /domain:<DOMAIN> /sid:<SID> /krbtgt:<krbtgt-NT> /ptt
```

## Tips

- **Golden vs Silver:** Golden needs the *krbtgt* key and works domain-wide (forged
  TGT); Silver needs a *service account* key and works for one service (forged TGS).
- Prefer the AES key over the RC4/NT hash — RC4 tickets stand out in modern logging.
- As persistence it survives user password resets. The only real remediation is
  rotating the krbtgt password **twice**, so defenders who know will do exactly that.
