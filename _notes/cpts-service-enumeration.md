---
title: "Service Enumeration"
description: "Per-service enumeration command reference — FTP, SSH, SMTP, DNS, SMB, SNMP, LDAP, MSSQL, MySQL, RDP and more."
category_label: "CPTS Playbook"
section: "Information Gathering"
order: 1
---
# **FTP (21)**

| **Action** | **Description** |
| --- | --- |
| `sudo nmap -sC -sV -p 21 -v <target>` | Nmap scan of the FTP service to identify versions, scripts, and anonymous login. Quite noisy. |
| `sudo nmap -sV -p21 --script ftp-anon <target-ip>` | Checks for anonymous authentication on the FTP server. |
| `ftp <target>`  `nc -nv <target> 21`  `telnet <target> 21` | Different ways to connect to a remote FTP service. |
| `wget -m --no-passive ftp://<user>:<password>@<target-ip>` | Recursively downloads all accessible files from the FTP server. |

Common anonymous login credentials: `anonymous:anonymous`, `anonymous:` (blank), `ftp:ftp`, `guest:guest`. Default ports: TCP 21 (control), TCP 20 (data).

# **SSH (22)**

| **Action** | **Description** |
| --- | --- |
| `ssh-audit <target>` | Security audit of the SSH service for vulns and misconfigs. |
| `ssh <user>@<target>` | Log in to the SSH server. |
| `ssh -i private.key <user>@<target>` | Log in using a private key. |
| `ssh <user>@<target> -o PreferredAuthentications=password` | Force password-based auth. |
| `cat /etc/ssh/sshd_config \| grep -E 'PermitRootLogin\|PubkeyAuthentication'` | With a shell, check if root login or pubkey auth is enabled. |

# **SMTP (25, 465, 587)**

Default port 25; encrypted SMTPS may use 465/587.

| **Action** | **Description** |
| --- | --- |
| `sudo nmap -sC -sV -p25 -v <target>` | Fingerprints the mail server; default scripts list valid SMTP commands. |
| `telnet <target> 25` | Connect to SMTP via telnet. |
| `sudo nmap -p25 --script smtp-open-relay -v <target>` | Test for an open relay. |
| `smtp-user-enum -M <mode> -U <wordlist> -t <target>` | Enumerate usernames (modes VRFY, EXPN, RCPT). Reliability varies by config. |
| `swaks --server <target> --auth LOGIN --auth-user <user> --from <user> --to <victim> --body '<body>'` | Send an email with swaks (prefix files with @). |

Useful SMTP commands: `HELO/EHLO`, `MAIL FROM`, `RCPT TO`, `DATA`, `VRFY` and `EXPN` (user enumeration), `RSET`, `QUIT`.

# **DNS (53)**

| **Action** | **Description** |
| --- | --- |
| `sudo nmap -p53 -sV -sC -T4 -v <target-ip>` | Scan for DNS services with version/script info. |
| `dnsrecon -d <domain>` / `-D <wordlist> -t brt` | Automated and brute-force DNS enumeration. |
| `host -t <record-type> <domain>` / `host -l <domain> <nameserver>` | Query specific records; attempt a zone transfer. |
| `nslookup -type=AXFR <domain> <nameserver>` | Attempt a zone transfer with nslookup (usually blocked). |

# **Finger (79)**

| **Action** | **Description** |
| --- | --- |
| `nc -vn <IP> 79` | Banner grab via Finger. |
| `finger @<IP>` / `finger <USER>@<IP>` | List users / query a specific user (legacy systems). |

# **Kerberos (88)**

`sudo nmap <target> -sV -v -p 88` — if present, the host is very likely a Domain Controller. The KDC issues a **TGT** (request further service tickets) and **TGS** (access a specific service), keeping credentials off the wire.

# **POP3 (110, 995)**

| **Action** | **Description** |
| --- | --- |
| `sudo nmap --script "pop3-capabilities or pop3-ntlm-info" -sV -v -p <port> <target>` | Identify POP3 capabilities. |
| `telnet <target> 110` / `openssl s_client -connect <target>:995` | Connect unencrypted / encrypted (POP3S). |

Commands: `USER`, `PASS`, `STAT`, `LIST`, `RETR <id>`, `DELE <id>`, `QUIT`.

# **NFS (111, 2049)**

| **Action** | **Description** |
| --- | --- |
| `sudo nmap --script nfs* -sV -p111,2049 -v <target>` | Footprint NFS. |
| `showmount -e <target>` | Show available NFS shares. |
| `sudo mount -t nfs <target>:/<share> <local-dir> -o nolock` | Mount a share locally (not via proxychains). |
| `sudo umount <local-dir>` | Unmount the share. |

# **SMB (139, 445)**

| **Action** | **Description** |
| --- | --- |
| `nxc smb <target> -u '' -p '' --shares` | Anonymous login, list shares. |
| `nxc smb <target> -u 'guest' -p '' --shares` | Guest login, list shares. |
| `nxc smb <target> -u <user> -p '<password>' --shares` | Authenticated share listing. |
| `smbclient -L <target>` / `smbclient -N //<target>/<share>` | List shares / connect anonymously to a share. |
| `sudo mount //<target>/<share> <local-dir> -o username=<u>,password=<p>` | Mount an SMB share (good for large files). |
| `nxc smb <target> -u <u> -p '<p>' -M spider_plus -o DOWNLOAD_FLAG=TRUE` | Download all files from non-excluded shares. |

**RPC-Client:** `rpcclient -U "" -N <target>` then `srvinfo`, `enumdomains`, `querydominfo`, `netshareenumall`, `enumdomusers`, `queryuser <RID>`.

# **SNMP (161, 162, 10161, 10162)**

| **Action** | **Description** |
| --- | --- |
| `sudo nmap -sUV -p 161,162,10161,10162 -v <target>` | Identify SNMP version (want v1/v2c). |
| `snmpcheck <target>` | Retrieve and organize SNMP info. |
| `onesixtyone -c <snmp-wordlist> <target>` | Brute-force the community string. |
| `snmpwalk -v2c -c public <target> NET-SNMP-EXTEND-MIB::nsExtendObjects` | Most important command — often reveals custom script output. |

# **LDAP (389, 636, 3268, 3269)**

| **Command** | **Description** |
| --- | --- |
| `ldapsearch -x -H ldap://<target>` | Anonymous bind, basic info. |
| `ldapsearch -x -H ldap://<target> -b "dc=domain,dc=com"` | Anonymous bind with base DN. |
| `nxc ldap <target> -u 'user' -p 'pass'` | Authenticated LDAP enumeration. |
| `python windapsearch.py -d domain.com --dc-ip <target>` | Comprehensive Windows LDAP enumeration. |

# **MSSQL (1433)**

| **Action** | **Description** |
| --- | --- |
| `nxc mssql <target> -u <u> -p <p> -d <domain>` | Authenticate with an AD account. |
| `nxc mssql <target> -u <u> -p <p> --local-auth` | Authenticate with a SQL account. |
| `impacket-mssqlclient <u>:<p>@<target> -windows-auth` | Impacket MSSQL client with Windows auth. A `Pwn3d!` means DBA. |

# **MySQL (3306)**

`sudo nmap -sV -sC -p 3306 <target>` then `mysql -u <user> -p -h <target>`. Enum: `SHOW databases;`, `USE <db>;`, `SHOW TABLES;`, <code>DESCRIBE 
| **Action** | **Description** |
| --- | --- |
| `odat sidguesser -s <target>` | Brute-force the SID. |
| `sudo odat passwordguesser -s <target> -d <sid>` | Credential brute force. |
| `sqlplus <user>/<pass>@<target>/<sid> as sysdba` | Log in as sysdba (admin). |

# **RDP (3389)**

| **Action** | **Description** |
| --- | --- |
| `sudo nmap -sV -sC -p3389 --script rdp* <target>` | Footprint RDP (encryption, hostname). Noisy. |
| `xfreerdp /u:<user> /p:'<password>' /v:<target> /dynamic-resolution` | Log in from Linux with high fidelity. |
| `xfreerdp ... /drive:linux,<local-directory>` | Log in while mounting a local directory (good for exfil). |
