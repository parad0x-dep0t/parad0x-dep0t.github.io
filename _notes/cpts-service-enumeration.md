---
title: "Service Enumeration"
description: "Per-service enumeration command reference — FTP, SSH, SMTP, DNS, SMB, NFS, SNMP, LDAP, MSSQL, MySQL, Oracle TNS, IPMI, RDP and more."
category_label: "CPTS Playbook"
section: "Information Gathering"
order: 1
---

Work open ports in numeric order and squeeze each service for version info,
anonymous access, and loose configuration before moving on. Commands below are
technique-level and assume authorized, in-scope targets only.

## FTP (21)

| Action | Description |
|---|---|
| `sudo nmap -sC -sV -p 21 -v <target>` | Version, default scripts, anonymous-login check. Noisy. |
| `sudo nmap -sV -p21 --script ftp-anon <target>` | Check for anonymous authentication. |
| `ftp <target>` / `nc -nv <target> 21` / `telnet <target> 21` | Different ways to connect. |
| `wget -m --no-passive ftp://<user>:<password>@<target>` | Recursively download everything readable. |

Common anonymous logins: `anonymous:anonymous`, `anonymous:` (blank), `ftp:ftp`, `guest:guest`. Control is TCP 21, data TCP 20.

## SSH (22)

| Action | Description |
|---|---|
| `ssh-audit <target>` | Audit the service for weak algorithms and misconfigs. |
| `ssh <user>@<target>` | Log in. |
| `ssh -i private.key <user>@<target>` | Log in with a private key. |
| `ssh <user>@<target> -o PreferredAuthentications=password` | Force password auth. |
| `cat /etc/ssh/sshd_config \| grep -E 'PermitRootLogin\|PubkeyAuthentication'` | With a shell, check if root login or pubkey auth is enabled. |

## SMTP (25, 465, 587)

Default port 25; SMTPS commonly uses 465/587.

| Action | Description |
|---|---|
| `sudo nmap -sC -sV -p25 -v <target>` | Fingerprint the mail server; scripts list valid SMTP commands. |
| `telnet <target> 25` | Connect via telnet. |
| `sudo nmap -p25 --script smtp-open-relay -v <target>` | Test for an open relay. |
| `smtp-user-enum -M <mode> -U <wordlist> -t <target>` | Enumerate usernames (modes `VRFY`, `EXPN`, `RCPT`). Reliability varies. |
| `swaks --server <target> --auth LOGIN --auth-user <user> --from <user> --to <victim> --body '<body>'` | Send mail with swaks (prefix file args with `@`). |

Useful commands: `HELO/EHLO`, `MAIL FROM`, `RCPT TO`, `DATA`, `VRFY` / `EXPN` (user enumeration), `RSET`, `QUIT`.

## DNS (53)

| Action | Description |
|---|---|
| `sudo nmap -p53 -sV -sC -T4 -v <target>` | Scan for DNS with version/script info. |
| `dnsrecon -d <domain>` / `-D <wordlist> -t brt` | Automated and brute-force enumeration. |
| `host -t <record-type> <domain>` / `host -l <domain> <nameserver>` | Query records; attempt a zone transfer. |
| `dig axfr <domain> @<target>` | Zone transfer — if subdomains come back, it's vulnerable. Try it on discovered subdomains too. |
| `nslookup -type=AXFR <domain> <nameserver>` | Zone transfer via nslookup (usually blocked). |

## Finger (79)

| Action | Description |
|---|---|
| `nc -vn <target> 79` | Banner grab. |
| `finger @<target>` / `finger <user>@<target>` | List users / query a user (legacy systems). |

## Kerberos (88)

`sudo nmap <target> -sV -v -p 88` — if present, the host is very likely a Domain Controller. The KDC issues a **TGT** (to request further service tickets) and **TGS** (to access a specific service), keeping credentials off the wire.

## POP3 / IMAP (110, 143, 993, 995)

| Action | Description |
|---|---|
| `sudo nmap --script "pop3-capabilities or pop3-ntlm-info" -sV -v -p 110,995 <target>` | POP3 capabilities / NTLM info. |
| `sudo nmap -sCV -p 110,143,993,995 <target>` | Fingerprint POP3/IMAP; output often leaks the FQDN and org info. |
| `telnet <target> 110` / `openssl s_client -connect <target>:995` | Connect unencrypted / encrypted (POP3S). |
| `openssl s_client -connect <target>:imaps` | Connect to IMAPS, then authenticate below. |

POP3 commands: `USER`, `PASS`, `STAT`, `LIST`, `RETR <id>`, `DELE <id>`, `QUIT`.

IMAP flow (every line needs a tag — any string — because the server replies `<tag> <command> [args]`):

```text
<tag0> LOGIN <user> <password>
<tag1> LIST "" "*"
<tag2> SELECT "<MAILBOX>"
<tag3> FETCH 1 (BODY[])
```

## NFS (111, 2049)

| Action | Description |
|---|---|
| `sudo nmap --script nfs* -sV -p111,2049 -v <target>` | Footprint NFS (shares, stats, contents). |
| `showmount -e <target>` | Show available NFS shares. |
| `sudo mount -t nfs <target>:/<share> <local-dir> -o nolock` | Mount a share locally (not via proxychains). |
| `sudo umount <local-dir>` | Unmount the share. |

## SMB (139, 445)

| Action | Description |
|---|---|
| `nxc smb <target> -u '' -p '' --shares` | Anonymous login, list shares. |
| `nxc smb <target> -u 'guest' -p '' --shares` | Guest login, list shares. |
| `nxc smb <target> -u <user> -p '<password>' --shares` | Authenticated share listing. |
| `smbclient -L <target>` / `smbclient -N //<target>/<share>` | List shares / connect anonymously. |
| `smbmap -H <target>` | Map share permissions. |
| `sudo mount //<target>/<share> <local-dir> -o username=<u>,password=<p>` | Mount a share (good for large files). |
| `nxc smb <target> -u <u> -p '<p>' -M spider_plus -o DOWNLOAD_FLAG=TRUE` | Download all files from non-excluded shares. |
| `enum4linux-ng.py <target> -A` | Full automated SMB/RPC enumeration. |

**rpcclient:** `rpcclient -U "" -N <target>` then `srvinfo`, `enumdomains`, `querydominfo`, `netshareenumall`, `enumdomusers`, `queryuser <RID>`.

## SNMP (161, 162, 10161, 10162)

Want v1/v2c — the community string is sent in plaintext and v1/v2c have no real auth. v3 adds username/password auth and encryption.

| Action | Description |
|---|---|
| `sudo nmap -sUV -p 161,162,10161,10162 -v <target>` | Identify the SNMP version. |
| `snmpwalk -v2c -c public <target>` | Walk the MIB (`public` is the default community string). |
| `snmpwalk -v2c -c public <target> NET-SNMP-EXTEND-MIB::nsExtendObjects` | Most useful branch — often reveals custom script output. |
| `onesixtyone -c <snmp-wordlist> <target>` | Brute-force the community string. |

Other tools: `snmpcheck`, `braa`.

## LDAP (389, 636, 3268, 3269)

| Command | Description |
|---|---|
| `ldapsearch -x -H ldap://<target>` | Anonymous bind, basic info. |
| `ldapsearch -x -H ldap://<target> -b "dc=domain,dc=com"` | Anonymous bind with a base DN. |
| `nxc ldap <target> -u '<user>' -p '<pass>'` | Authenticated LDAP enumeration. |
| `python windapsearch.py -d domain.com --dc-ip <target>` | Comprehensive Windows LDAP enumeration. |

## MSSQL (1433)

| Action | Description |
|---|---|
| `sudo nmap --script ms-sql-info,ms-sql-ntlm-info,ms-sql-empty-password -sV -p1433 <target>` | Fingerprint; check for an empty `sa` password. |
| `nxc mssql <target> -u <u> -p <p> -d <domain>` | Authenticate with an AD account. |
| `nxc mssql <target> -u <u> -p <p> --local-auth` | Authenticate with a SQL account. |
| `impacket-mssqlclient <u>:<p>@<target> -windows-auth` | Impacket client with Windows auth. `Pwn3d!` means DBA. |

## MySQL (3306, 33060)

| Action | Description |
|---|---|
| `sudo nmap -sV -sC -p3306 --script mysql* <target>` | Fingerprint and run MySQL NSE scripts. |
| `mysql -u <user> -p'<password>' -h <target>` | Connect (no space between `-p` and the password). |

Enumerate once in: `SHOW DATABASES;`, `USE <db>;`, `SHOW TABLES;`, `SHOW COLUMNS FROM <table>;`, `SELECT * FROM <table>;`, `SELECT * FROM <table> WHERE <column> = "<string>";`.

## Oracle TNS (1521)

| Action | Description |
|---|---|
| `nmap -p1521 -sV <target> --open` | Detect the listener. |
| `nmap -p1521 -sV <target> --open --script oracle-sid-brute` | Brute-force the SID. |
| `odat all -s <target>` | Full enumeration with ODAT once a SID is known. |
| `odat sidguesser -s <target>` | Brute-force the SID with ODAT. |
| `sudo odat passwordguesser -s <target> -d <sid>` | Credential brute force. |
| `sqlplus <user>/<pass>@<target>/<sid> as sysdba` | Log in as sysdba (admin). |

## IPMI (623/UDP)

| Action | Description |
|---|---|
| `sudo nmap -sU --script ipmi-version -p 623 <target>` | Identify the IPMI version. |
| `msf > use auxiliary/scanner/ipmi/ipmi_version` | Metasploit version scan. |
| `msf > use auxiliary/scanner/ipmi/ipmi_dumphashes` | Dump password hashes via the IPMI 2.0 RAKP flaw — crack offline. |

## Rsync & R-services

| Action | Description |
|---|---|
| `nmap -sV -p 873 <target>` | Detect rsync (port 873). |
| `rsync -av --list-only rsync://<target>/<share>` | List a shared module's contents, then pull files. |

`r-services` (`rsh`/`rlogin` 513, `rexec`/`rcp` 512/514) trust `/etc/hosts.equiv` and `~/.rhosts`; a permissive entry grants a shell with no password. `rlogin -l <user> <target>`.

## RDP (3389)

| Action | Description |
|---|---|
| `sudo nmap -sV -sC -p3389 --script rdp* <target>` | Footprint RDP (encryption, hostname). Noisy. |
| `xfreerdp /u:<user> /p:'<password>' /v:<target> /dynamic-resolution` | Log in from Linux with high fidelity. |
| `xfreerdp /u:<user> /p:'<password>' /v:<target> /drive:linux,<local-dir>` | Log in while mounting a local directory (handy for exfil). |
