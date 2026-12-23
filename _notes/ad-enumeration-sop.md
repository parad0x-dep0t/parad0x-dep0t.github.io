---
title: "AD Enumeration & Privesc SOP"
description: "My standard operating procedure for Active Directory boxes, from first Nmap to post-foothold privilege checks."
category_label: "Methodology"
---

My go-to checklist for Active Directory engagements. The guiding rule: **don't get
stuck on one attack path: if one doesn't work, enumerate another and move on.**

This note is the *why* and the order of operations. For the tick-box version see
[Active Directory Compromise]({{ '/notes/cpts-ad-compromise/' | relative_url }}),
for the one-liners the [AD Attack Primitives Cheatsheet]({{ '/notes/ad-attack-primitives/' | relative_url }}),
and for the state-by-state map of every path the [AD Attack Map]({{ '/notes/ad-attack-map/' | relative_url }}).

## Initial enumeration

- Run Nmap (both TCP **and** UDP).
- Work the results port-by-port in numeric order (21, 25, 53, …).
- Generate a hosts file with NetExec and add it to `/etc/hosts`.
- No creds → run NetExec against SMB with null auth, then guest auth.
- With creds → run NetExec against SMB and check share permissions.
- Walk **every** share you can read (`SYSVOL`, `IPC$`, anything) for credentials or useful info.
- Try the `gpp_password` module against SYSVOL.
- Build a user list with `--users` and `--rid-brute`.
- Do Timeroasting, AS-REP roasting, and Kerberoasting (NetExec or Impacket).
- Whenever you get credentials (plaintext **or** hashes), spray them across all users and protocols: LDAP, WinRM, RDP, SMB.

> Don't tunnel-vision on a single path. If an attack stalls, pivot and come back later.

## Listen and relay (cheap, start it early)

Runs in the background while I do everything else, and often beats roasting to a result:

- Start `responder -I eth0` to catch LLMNR/NBT-NS/mDNS auth. If I intend to relay, turn its own SMB/HTTP servers off.
- Try IPv6: `mitm6 -d <domain>` paired with `ntlmrelayx`. IPv6 is usually unmanaged and wins over IPv4.
- Find SMB that isn't signed (`nxc smb <range> --gen-relay-list relay.txt`): those are relay targets.
- With creds, coerce a machine account (PetitPotam / printerbug / coercer) and relay it to LDAP (RBCD / shadow creds), to ADCS web enrollment (ESC8), or to a DCSync endpoint.

> Capturing a hash is a credential. Either crack it, or relay it: never let it sit.

## Map the paths (once I have any credential)

- Collect with BloodHound (`bloodhound-python ... -c all` or SharpHound) and read **outbound** edges from every account I own.
- Flag the four things that end engagements fast: **ACL edges** (WriteOwner / GenericAll / ForceChangePassword / WriteDacl), **delegation** (unconstrained / constrained / RBCD), **LAPS readers**, and **GPO write**.
- Run `certipy find -u <u> -p <p> -dc-ip <dc> -vulnerable` for an ADCS escalation (ESC1 to ESC10).
- Spray every credential I find across LDAP / SMB / WinRM / RDP before assuming it is low-value.

## After a foothold (Windows)

Assume we have a shell. Work through:

- **Privileges**: `whoami /priv`. Look for `SeImpersonate`, `SeRestore`, `SeBackup`, `SeVolume`, `SeShutdown`, `SeTcb`.
- **User files**: `tree /f /a` on the Users folder to map everything readable.
- **Install dirs**: list `C:\` and both `Program Files` folders; note uncommon apps. If XAMPP/IIS is present, check config files (`inetroot`) for credentials.
- **History**: read the PowerShell history file for every user.
- **Automated**: run PowerUp.ps1, winPEAS.exe, or PrivEscCheck.ps1.
- **Escalate**: `SeImpersonate`/`SeAssignPrimaryToken` on a service account (IIS/MSSQL) is PrintSpoofer or a Potato; otherwise UAC bypass (FodHelper/WSReset), and AppLocker/CLM/AMSI bypass when tooling is blocked. Check HiveNightmare (CVE-2021-36934) and SMBGhost (CVE-2020-0796) on unpatched hosts.
- **Harvest**: once local admin, dump `--sam`, `--lsa`, `-M lsassy` and DPAPI (DonPAPI), then spray every secret that comes out across the domain.

## Recurring credential sources

From real boxes, these keep paying off:

- GPP passwords in `SYSVOL\Groups.xml`.
- Service-account profiles under `\Users` (pivot with `RunasCS.exe`).
- PowerShell `ConsoleHost_history.txt`.
- Scripts in IT/admin shares with hardcoded creds.
- Saved browser credentials (e.g. `hack-browser-data`).
- Internal web/chat apps (tunnel with Chisel, then read the chat).

## Don't stop at Domain Admin

Map trusts (`Get-DomainTrustMapping`) before calling it done:

- **Child to parent** in one forest: golden ticket with an extra SID for Enterprise Admins (`<RootDomainSID>-519`) via SID history.
- **Forest to forest**: SID history on groups with RID > 1000 (if SID filtering allows), MSSQL trusted links (`Get-SQLServerLinkCrawl`), or `ForeignGroupMember` edges in BloodHound.

All of the above is technique-level methodology, applied only to intentionally
vulnerable, authorized training labs.
