---
title: "AS-REP Roasting"
description: "The one Kerberos attack that needs no prior auth — how it works and when it applies."
category_label: "Technique"
---

**AS-REP Roasting** is the most basic Kerberos attack and targets *pre-authentication*.
It's one of the few Kerberos attacks that require no prior authentication — the only
thing the attacker needs is a username (which other enumeration can supply). For
authorized testing only.

## How it works

With a username in hand, the attacker sends a crafted `AS_REQ` (Authentication
Service Request) to the KDC, impersonating that user. The KDC replies with an
`AS_REP` containing a portion encrypted with a key derived from the user's password.
That portion can be **cracked offline** to recover the password.

In short: you can obtain a TGT for any account that has **"Do not require Kerberos
pre-authentication"** enabled.

## Relation to Kerberoasting

AS-REP Roasting is similar to Kerberoasting, but it attacks the `AS-REP` instead of
the `TGS-REP`. It's rare in a well-run organization, which is what makes a vulnerable
account worth hunting for.

## Enumerating it

The "no pre-auth" setting can be enumerated with **Impacket**, **PowerView**, or the
built-in **PowerShell AD module**.

See the [AD Attack Primitives Cheatsheet]({{ '/notes/ad-attack-primitives/' | relative_url }})
for the exact NetExec one-liner.
