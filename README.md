# NexTerm — Professional Desktop SSH & Systems Workspace

<div align="center">

[![Go](https://img.shields.io/badge/Go-1.22+-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://go.dev)
[![Wails v2](https://img.shields.io/badge/Wails-v2.9+-df1a5a?style=for-the-badge&logo=wails&logoColor=white)](https://wails.io)
[![xterm.js](https://img.shields.io/badge/xterm.js-v5.3+-000000?style=for-the-badge&logo=gnometerminal&logoColor=white)](https://xtermjs.org)
[![Windows](https://img.shields.io/badge/Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white)](https://microsoft.com/windows)
[![macOS](https://img.shields.io/badge/macOS-000000?style=for-the-badge&logo=apple&logoColor=white)](https://apple.com/macos)
[![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://kernel.org)
[![License](https://img.shields.io/badge/License-MIT-green.badge?style=for-the-badge)](#license)
[![GitHub Release](https://img.shields.io/github/v/release/kunal-live/NexTerm?style=for-the-badge&color=8b5cf6&logo=github)](https://github.com/kunal-live/NexTerm/releases/latest)
[![Launch Video](https://img.shields.io/badge/Launch_Video-1080p_Tour-8b5cf6?style=for-the-badge&logo=youtube&logoColor=white)](#-video-showcase-connect-beyond-limits)
[![Download NexTerm for Windows](https://img.shields.io/badge/Download_v1.4.4-Windows_Installer_%28.exe%29-0078D6?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/kunal-live/NexTerm/releases/latest/download/NexTerm-Setup.exe)
[![Windows Portable](https://img.shields.io/badge/Download_v1.4.4-Windows_Portable_%28.zip%29-005A9E?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-windows-x64-portable.zip)
[![Windows Standalone](https://img.shields.io/badge/Download_v1.4.4-Windows_Standalone_%28.exe%29-0083B0?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/kunal-live/NexTerm/releases/latest/download/nexterm.exe)
[![macOS Apple Silicon Download](https://img.shields.io/badge/Download_v1.4.4-macOS_Apple_Silicon_%28.zip%29-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-macos-arm64.zip)
[![macOS Intel Download](https://img.shields.io/badge/Download_v1.4.4-macOS_Intel_%28.zip%29-333333?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-macos-amd64.zip)
[![Linux Download](https://img.shields.io/badge/Download_v1.4.4-Linux_x64_%28.tar.gz%29-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-linux-x64.tar.gz)
[![SHA256 Checksums](https://img.shields.io/badge/Checksums-SHA256SUMS-10b981?style=for-the-badge&logo=git&logoColor=white)](https://github.com/kunal-live/NexTerm/releases/latest/download/SHA256SUMS)

**NexTerm** is an all-in-one, cross-platform desktop SSH client, terminal emulator, SFTP browser, and remote infrastructure workstation built with **Go**, **Wails v2**, and **xterm.js**. Engineered for native execution on **Windows**, **macOS** (Apple Silicon & Intel), and **Linux**, it provides enterprise-grade security controls, visual SSH tunnel management, bastion jump hosts, live server performance monitoring, multi-execution command broadcasting, macro automation, and multi-protocol connectivity.

### 📥 Download NexTerm v1.4.4 for All Operating Systems

> Choose the download package for your operating system below. Each official release includes the compiled native NexTerm binary and embedded UI; no Go, Node.js, Python, or Git installations are required. Download the installer for the simplest desktop setup, or the portable package to extract and run without administrator privileges.

| Operating System | Package Type | Direct 1-Click Download (Latest) | Versioned Archive (v1.4.4) | Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| **Windows 10 / 11 (64-bit)** | 📦 NSIS Setup Installer (`.exe`) | **[⬇️ NexTerm-Setup.exe](https://github.com/kunal-live/NexTerm/releases/latest/download/NexTerm-Setup.exe)** | **[⬇️ NexTerm-Setup-v1.4.4.exe](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/NexTerm-Setup-v1.4.4.exe)** | **None** (Self-contained) |
| **Windows 10 / 11 (64-bit)** | ⚡ Portable Archive (`.zip`) | **[⬇️ Nexterm-windows-x64-portable.zip](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-windows-x64-portable.zip)** | **[⬇️ Nexterm-v1.4.4-windows-amd64-portable.zip](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/Nexterm-v1.4.4-windows-amd64-portable.zip)** | **None** (Extract & Run) |
| **Windows 10 / 11 (64-bit)** | 🚀 Standalone Binary (`.exe`) | **[⬇️ nexterm.exe](https://github.com/kunal-live/NexTerm/releases/latest/download/nexterm.exe)** | **[⬇️ nexterm.exe](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/nexterm.exe)** | **None** (Zero-Install) |
| **macOS (M1 / M2 / M3 / M4 Apple Silicon)** | 🍏 App Bundle (`.zip`) | **[⬇️ Nexterm-macos-arm64.zip](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-macos-arm64.zip)** | **[⬇️ Nexterm-v1.4.4-macos-arm64.zip](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/Nexterm-v1.4.4-macos-arm64.zip)** | **None** (macOS 12+) |
| **macOS (Intel x86_64)** | 🍏 App Bundle (`.zip`) | **[⬇️ Nexterm-macos-amd64.zip](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-macos-amd64.zip)** | **[⬇️ Nexterm-v1.4.4-macos-amd64.zip](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/Nexterm-v1.4.4-macos-amd64.zip)** | **None** (macOS 12+) |
| **Linux (Ubuntu, Debian, Fedora, Arch)** | 🐧 Binary Archive (`.tar.gz`) | **[⬇️ Nexterm-linux-x64.tar.gz](https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-linux-x64.tar.gz)** | **[⬇️ Nexterm-v1.4.4-linux-amd64.tar.gz](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/Nexterm-v1.4.4-linux-amd64.tar.gz)** | GTK 3 & WebKit2GTK |
| **Cryptographic Hashes** | 🔐 SHA-256 Checksums | **[📄 SHA256SUMS](https://github.com/kunal-live/NexTerm/releases/latest/download/SHA256SUMS)** | **[📄 SHA256SUMS](https://github.com/kunal-live/NexTerm/releases/download/v1.4.4/SHA256SUMS)** | `sha256sum -c SHA256SUMS` |

> ⚠️ **Important Note for Non-Developers**: Do **NOT** click the green **`Code ➔ Download ZIP`** button on GitHub. That button only downloads raw source code. Use the platform download above instead.
> 🍏 **macOS First-Launch Tip**: Unzip and drag `Nexterm.app` into `/Applications` before launching (so macOS doesn't lock it inside App Translocation). If Gatekeeper warns about an unverified developer, right-click `Nexterm.app` → **Open** or run `xattr -cr /Applications/Nexterm.app`.

**[👉 View All Releases & Notes](https://github.com/kunal-live/NexTerm/releases)** • **[🚀 GitHub Release v1.4.4](https://github.com/kunal-live/NexTerm/releases/tag/v1.4.4)** • **[🎬 Watch the 2-Minute Video Tour](#-video-showcase-connect-beyond-limits)**

</div>

---

<div align="center">

<img src="assets/nexterm-main.png" alt="NexTerm Application Workspace" width="100%" />

</div>

---

## 🚀 What's New in v1.4.4

> **Release Name**: *Updater Hardening, GitHub Direct Downloads & UI Craft Polish*  
> **Release Package**: [📦 GitHub Release v1.4.4](https://github.com/kunal-live/NexTerm/releases/tag/v1.4.4) • [All Releases & Downloads](https://github.com/kunal-live/NexTerm/releases)

- 🛠️ **Updater Reliability & Pre-Flight Safety Checks**: Detects macOS App Translocation and non-writable install directories before restarting, switches macOS bundle swaps to `ditto`, and validates extracted `.app` bundles before exiting.
- 🌐 **Working In-App GitHub Links & Manual Download Fallback**: Wired **View on GitHub** and **Download from GitHub** directly through the native Wails browser launcher, plus clean failure status indicators and formatted Markdown release notes.
- 📦 **Deterministic Release Packaging & Intel Mac Links**: Unified versioned/unversioned release archives so `SHA256SUMS` hashes stay consistent across macOS, Windows, and Linux builds, and added Intel macOS (`amd64`) downloads to the README.
- ✨ **Full UI Craft & Contrast Polish**: Eliminated contrast gaps, glowing shadows, and undersized text across all views.

<details>
<summary><b>Previous: What's New in v1.4.3 — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.4.3">Release v1.4.3</a></b></summary>

- ⚡ **Cross-Platform Auto-Updater (Windows, macOS & Linux)**: In-app auto-updating and hot-restart is now fully supported across all operating systems. macOS automatically unpacks `.app` bundles, clears Gatekeeper quarantine flags (`xattr -cr`), and hot-swaps the application; Linux extracts tarballs and atomically swaps the binary with zero manual steps.
- 🔄 **Continuous Background Device Sync**: Running NexTerm instances continuously discover newly pushed releases and updates via active 15-minute background polling and automatic window-focus sync.
- 🍏 **Full macOS Keyboard & Clipboard Parity**: Added native macOS Application, Edit, and Window menus ensuring seamless `Cmd+C` (Copy), `Cmd+V` (Paste), `Cmd+X` (Cut), and `Cmd+A` (Select All) in terminals, input forms, modals, and settings.
- 🐚 **macOS Login Shell & Homebrew PATH Integration**: Local terminal sessions on macOS now default to interactive login shells (`/bin/zsh -l`) with complete `/opt/homebrew/bin`, `/opt/homebrew/sbin`, and `/usr/local/bin` environment paths and `TERM=xterm-256color`.
- 🔐 **Cryptographic Verification Across All Platforms**: All platforms verify downloaded payloads against cryptographic SHA-256 manifests (`SHA256SUMS`) before staging and executing updates.

</details>

<details>
<summary><b>Previous: What's New in v1.4.1 (2026-11-03) — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.4.1">Release v1.4.1</a></b></summary>

- 🧩 **Modular Domain Architecture**: Refactored monolithic core into isolated domain controllers (`session`, `credentials`, `logging`, `terminal`, `sftp`, `network`, `system`), improving maintainability, auditability, and test isolation.
- 🛡️ **Backend App Lock & Secret Gating**: Enforced strict app-lock and master password state verification on backend secret access, preventing unauthorized retrieval of credentials even if UI boundaries are bypassed.
- ⚡ **Concurrency & Mutex Optimization**: Eliminated global mutex bottlenecks with per-tab `SessionLogManager` locks, preventing log handle leaks and thread contention under heavy multi-terminal workloads.
- 🚦 **Operational Policy Enforcement**: Integrated dangerous command blocking and protocol restrictions into `BroadcastCommand`, `ExecuteMulti`, and `RunSSHCommand`.
- 🔐 **Hardened Security & Display Protocols**: Enforced owner-only permissions (`0600`) on session exports and upgraded X11 display forwarding with `MIT-MAGIC-COOKIE-1` token authentication.
- 🧹 **Precision Sensitive Data Redaction**: Refined regex redaction filters to prevent false positives with Unix shell flags (such as `mkdir -p`, `ls -print`, `grep -pattern`).
- 🧪 **Enterprise Test Coverage**: Added comprehensive test suites across session management, app-lockout lifecycle, and security policies.

</details>

<details>
<summary><b>Previous: What's New in v1.4.0 (2026-10-26) — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.4.0">Release v1.4.0</a></b></summary>

- 🌐 **Network Proxy Routing (SOCKS5, SOCKS4, HTTP CONNECT)**: Native proxy client supporting direct SSH connections and chained bastion jump hosts with full credential authentication.
- 🖥️ **MobaXterm RDP Feature Parity**: Device redirection (local drives/hotplug, clipboard, printers, COM ports, smart cards), remote/local audio playback & microphone capture, and network performance bandwidth auto-detection.
- ⚡ **High-Throughput Concurrent SFTP Pipelines**: 32KB max packet payloads with concurrent asynchronous streaming (`UseConcurrentWrites`, `UseConcurrentReads`) and pipeline-driven transfers via `ReadFrom` and `WriteTo`.
- 🔄 **In-App Auto-Updater with Hot-Restart**: Automated background update checks via GitHub Releases, 1-click in-app upgrades, and instant application restart.
- 🔍 **Live Session Connection Tester (`TestSessionConnection`)**: Pre-flight validation of SSH credentials, reachability, and round-trip latency (ms) directly inside the session configuration dialog.
- 🛡️ **Independent App Lock & Multi-Stage Lockout**: Dedicated workstation lock with PIN/password protection, exponential cooldowns against brute-force attempts, and a live background server reachability monitor.
- 🎨 **Home Dashboard & Hero Enhancements**: Refreshed dashboard with environment filtering (Production, Staging, Dev) and celestial hero animations.
- 🧹 **Binary Optimization**: Removed redundant assets and dependencies to reduce embedded binary size and memory footprint.

</details>

<details>
<summary><b>Previous: What's New in v1.3.0 (2026-10-04) — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.3.0">Release v1.3.0</a></b></summary>

- 🔒 **Master Password Vault Protection**: Optional Master Password encryption layer over the platform-native credential vault, featuring password hint recovery and a built-in cryptographic password generator.
- 🛡️ **App Lock & Idle Inactivity Auto-Lock**: Instantly lock the entire workstation with a master toggle or configure automated idle timeout locks to safeguard active terminal connections.
- 🔑 **Real In-App SSH KeyGen**: Native Ed25519 and RSA-4096 SSH key pair generator with 1-click OpenSSH export.
- 🕵️ **Real-Time Session Log Redaction**: Automatic in-flight scrubbing of passwords, bearer tokens, and private keys from terminal buffers and session logs.
- 🌌 **Overhauled Theme Gallery & Universe Animations**: Interactive Theme Gallery with category filters (Cyberpunk, Matrix, Dracula, Solarized, Nord, Celestial) and an interactive particle canvas on the welcome screen.
- 🤖 **Universal AI DevOps Assistant**: Integrated diagnostic AI companion to assist with shell commands, log debugging, and automation scripts.
- ♿ **Full WCAG 2.1 Accessibility & Compliance**: Added complete ARIA semantics, interactive GDPR privacy consent controls, and enterprise documentation ([PRIVACY.md](PRIVACY.md), [TERMS.md](TERMS.md), [COOKIE_POLICY.md](COOKIE_POLICY.md)).
- 📥 **Direct Platform Downloads**: Windows setup installer and portable archive, macOS app bundle, and Linux binary archive are attached to each GitHub release. Linux requires GTK 3 and WebKit2GTK runtime libraries.

</details>

<details>
<summary><b>Previous: What's New in v1.2.0 (2026-09-18) — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.2.0">Release v1.2.0</a></b></summary>

- ⚡ **Wails v2.15.0 Core Engine Upgrade**: Upgraded underlying desktop runtime for faster window rendering and reduced memory footprint.
- 🪟 **Adaptive Maximized Startup**: Application launches directly into an optimized maximized desktop state.
- 🧙 **Multi-Protocol Session Wizards**: Dedicated connection wizards for SSH, SFTP, Serial (COM), RDP (`mstsc.exe`), and ConPTY Local Shells.
- 🖥️ **X11 Forwarding & Local X Server Manager**: Automated detection and tunneling for local Windows X servers (VcXsrv, Xming, GWSL).
- 💾 **Portable Session Tree Backup**: Native JSON session tree backup, export, and import with merge capabilities.

</details>

<details>
<summary><b>Previous: What's New in v1.1.0 (2026-08-10) — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.1.0">Release v1.1.0</a></b></summary>

- 📁 **Graphical SFTP Browser & Embedded Editor**: File tree navigation, drag-and-drop remote uploads, and in-app code editor for remote file editing.
- 🪟 **Split Terminals**: 2-Way Vertical, 2-Way Horizontal, and 4-Way 2x2 terminal layouts with dynamic `xterm-addon-fit` recalculation.
- ⚡ **MultiExec Command Broadcasting**: Real-time simultaneous command broadcasting across connected sessions.
- 📜 **Terminal Macro Automation Engine**: Keystroke recording and replay playbooks for system diagnostics.
- 📈 **Live Server Performance Dashboard**: Visual sparklines for CPU utilization, RAM usage, and network RX/TX bandwidth.

</details>

<details>
<summary><b>Previous: What's New in v1.0.0 (2026-07-01) — <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.0.0">Release v1.0.0</a></b></summary>

- 🚀 **Initial Open Source Release**: Native cross-platform SSH client built with Go, Wails v2, and xterm.js.
- 🔑 **Platform Credential Vault**: Native credential storage using Windows DPAPI, macOS Keychain, or Linux Secret Service.
- ⇄ **Visual SSH Port Forwarding**: Local, Remote, and SOCKS5 dynamic proxy tunneling manager.
- 🛡️ **SSH Bastion / Jump Host**: Multi-stage jump proxy authentication.
- 🛠️ **Network Toolbox**: Integrated ICMP Ping, DNS Resolver, TCP Port Scanner, and SHA/MD5 hash calculator.

</details>

---

## 🌟 Key Features

```text
┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Nexterm - SSH & Terminal Manager                                                           —  □  ✕   │
├──────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Terminal   Sessions   View   Tools   Tunneling   Settings   Macros   Help                            │
├──────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ [Session ⌵] [Local ⌵] [Servers ⌵] [Split] [MultiExec] [Broadcast] [Monitor] [Tunneling] [Packages]...│
├──────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ ☰  NexTerm  CONNECT BEYOND LIMITS  │ 🔍 Search servers, sessions... [Ctrl+K] │ 🖥️  🌙  🔔(10)  ⚙️    │
├────────────────────────────────────┼─────────────────────────────────────────────────────────────────┤
│ Quick connect...                   │ [🏠] [🟢 (1) srv-linux-prod-01 TEST] [🔵 (2) PowerShell] [+] ⚙ │
├────────────────────────────────────┼─────────────────────────────────────────────────────────────────┤
│ 📁 SFTP BROWSER (/home/admin)      │ • Connecting to admin@10.0.0.15:22...                           │
│ ├─ 📁 .cache                       │ • Authenticating user 'admin'...                                │
│ ├─ 📁 .config                      │ • Connected to 10.0.0.15                                        │
│ ├─ 📁 .local                       │                                                                 │
│ ├─ 📁 .ssh                         │ [admin@srv-linux-prod-01 ~]$ █                                  │
│ └─ 📁 Documents                    │                                                                 │
├────────────────────────────────────┴─────────────────────────────────────────────────────────────────┤
│ 🟢 admin (10.0.0.15) • [1] srv-linux-prod-01 • SSH • CPU 2.4% • RAM 11.6/30.9 GB • 2 active tabs    │
└──────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### 📁 1. Graphical SFTP Browser & Embedded Editor (Nexterm Editor)
- **High-Throughput Concurrent Pipelines**: Tuned to MobaXterm-grade performance with 32KB max packet payloads, parallel asynchronous read/write streams, and zero-bottleneck `ReadFrom` / `WriteTo` transfer pipelines.
- **Shared Authentication**: Reuses the active SSH connection seamlessly without asking for passwords again.
- **Remote File Management**: Browse remote directory trees, create folders (`mkdir`), delete, rename, and download with native file save dialogs.
- **Drag-and-Drop Remote Upload**: Drop local files or directories directly onto the SFTP grid to upload in background.
- **Embedded Text Editor**: 1-click **Edit** opens remote configuration files, scripts, and logs in an in-app syntax editor with instant remote saving.

### ⇄ 2. Nexterm Tunnel Graphical Port Forwarding Manager
- **Local Port Forwarding**: Expose remote database ports (e.g., Oracle `1521`, MySQL `3306`, Postgres `5432`) locally on `127.0.0.1`.
- **Remote Port Forwarding**: Expose local test servers and services to remote SSH destinations.
- **Dynamic SOCKS5 Proxy**: Turn any remote SSH server into a secure local SOCKS5 proxy (e.g., `127.0.0.1:1080`).
- **Visual Status Management**: Real-time 🟢 Active / ⚪ Inactive status indicators, persistent configuration in `tunnels.json`, and 1-click start/stop.

### 🛡️ 3. SSH Gateway, Bastion Jump Host & Network Proxies
- **Universal Proxy Client**: Built-in support for **SOCKS5**, **SOCKS4**, and **HTTP CONNECT** forward proxies (`Proxy-Authorization: Basic`) with encrypted credential vaulting.
- **Transparent Bastion Tunnels**: Connect to private hosts within isolated VPCs through intermediate Jump / Bastion hosts.
- **Two-Stage Multi-Stage Authentication**: Independent credential configuration for Bastion and Target hosts (Passwords, Vault Keys, or Private Key files).
- **Proxy Chaining**: Traverse corporate forward proxies to reach external bastions or target servers.

### 🪟 4. Split Terminals (2-Way & 4-Way 2x2 Grid)
- **Flexible Layouts**:
  - `Single` full terminal view
  - `2-Way Vertical` (`Ctrl+Shift+\`)
  - `2-Way Horizontal` (`Ctrl+Shift+-`)
  - `4-Way 2x2 Grid`
- **Dynamic PTY Fit**: Automated column/row recalculation with `xterm-addon-fit` ensuring zero visual corruption or clipping.

### ⚡ 5. MultiExec Command Broadcasting
- Broadcast shell commands simultaneously across multiple remote servers in real time.
- **Scoped Targets**:
  - `All Connected Sessions`
  - `Selected Folder Hierarchy`
  - `Active Tab Only`

### 📜 6. Terminal Macro Automation Engine
- Record terminal keystrokes, save with custom names, and replay with 1-click on any single session or session group.
- **Pre-Seeded Playbooks**:
  - `System Diagnostics`: `uname -a; df -h; free -m; uptime; top -b -n 1 | head -n 20`
  - `Docker Container Status`: `docker ps -a; docker stats --no-stream`
  - `Nginx Service Reload`: `sudo nginx -t && sudo systemctl reload nginx`
  - `Network Ports Diagnostics`: `ss -tulpn; ip addr; netstat -rn`

### 🖥️ 7. Multi-Protocol Session Wizard
- **SSH**: Interactive PTY with Keep-Alive, Bastion Jump Host, SOCKS4/5/HTTP proxy support, and live latency validation (`TestSessionConnection`).
- **SFTP**: Standalone remote file explorer session with high-throughput 32KB concurrent pipelines.
- **RDP (Remote Desktop)**:
  - **Windows**: Native hardware-accelerated `mstsc.exe` integration with local disk/folder redirection (`drivestoredirect:s:*`), bidirectional clipboard sync (`redirectclipboard:i:1`), remote/local audio playback (`audiomode`), microphone capture, redirected printers, COM ports, smart cards, and experience performance presets.
  - **Linux**: External launcher integration supporting `xfreerdp` and `remmina`.
  - **macOS**: External launcher integration opening Microsoft Remote Desktop.
- **Serial (COM)**: Automated COM port discovery (`COM1`–`COM8`) with configurable Baud Rates (9600 to 115200), Parity, Data Bits, and Stop Bits.
- **Local Shells**: Native PowerShell, Command Prompt (CMD), and WSL on Windows; Bash and Zsh on macOS and Linux.

### 🛠️ 8. Integrated Network Toolbox
- **ICMP Ping**: Real-time ping latency test with packet loss statistics.
- **DNS Resolver**: Queries A, AAAA, and CNAME records for any domain or IP.
- **Concurrent Multi-Port Scanner**: Multi-threaded TCP port scanner testing common ports (21, 22, 80, 443, 1521, 3306, 5432, 8080) or custom port ranges.
- **Checksum & Hash Generator**: Computes SHA256, SHA1, and MD5 hashes.
- **SSH KeyGen**: Generates Ed25519 or RSA-4096 SSH key pairs in OpenSSH format.

### 🔒 9. Enterprise Security, App Lock & NexTerm Customizer
- **Independent App Lock**: Lock the entire workstation on demand or on idle timeout with a dedicated PIN or Master Password.
- **Multi-Stage Brute Force Lockout**: Progressive exponential backoff timers protecting active sessions against unauthorized physical access.
- **Live Server Reachability Monitor**: Background reachability polling with visual status pings on the home dashboard.
- **Security Policy Enforcement**: Administrator toggles to allow or forbid specific protocols (SSH, SFTP, Telnet, FTP, RDP, VNC, Serial), enforce password complexity, or disable dangerous commands.
- **NexTerm Customizer**: Corporate white-label branding (Application Name, Logo Text, custom Startup/Splash messaging, and default company session catalogs).

### 🔑 10. Platform-Native Credential Vault (Windows DPAPI, macOS Keychain, Linux Secret Service)
- Zero plain-text credentials on disk. All passwords, passphrases, and private keys are encrypted using native OS security APIs:
  - **Windows**: Windows DPAPI (`CryptProtectData`) scoped to the active Windows user profile.
  - **macOS**: Native macOS Keychain Services (`/usr/bin/security`).
  - **Linux**: Freedesktop Secret Service API (`secret-tool` / GNOME Keyring / KWallet).

### 📈 11. Live Server Monitoring Dashboard
- **Real-Time Visual Sparklines**: Live canvas-rendered graphs for CPU utilization, RAM usage, and network RX/TX bandwidth (refreshed every 2.5s).
- **Out-of-Band SSH Probing**: Background diagnostic probes run on a dedicated SSH channel without interrupting or printing to your active interactive shell.
- **Process & Port Management**: Inspect listening ports, associated daemons, and PIDs. Terminate runaway processes with a single click.
- **Interactive User Management**: View active TTY logins and disconnect idle or unauthorized user sessions directly from the dashboard.
- **Storage Metrics**: Visual disk usage bars across all mounted remote filesystems.

### 🖥️ 12. X11 Forwarding & Local X Server Manager
- **Remote GUI App Display**: Seamless SSH X11 tunneling (`x11-req`) forwarding remote Linux graphical applications (e.g. `xclock`, `gedit`, `firefox`, database installers) directly to your Windows desktop.
- **Local X Server Detection & Launch**: Automatically detects and launches local Windows X servers (VcXsrv, Xming, GWSL) on display `:0` with secure MIT-MAGIC-COOKIE-1 authentication.

### 💾 13. Portable Session Tree Backup, Export & Import
- **Native File Dialogs**: Export your entire hierarchical session tree (folders, host configurations, environments, and jump host bindings) into a portable JSON backup file.
- **1-Click Import & Merge**: Restore or transfer session catalogs from another machine seamlessly with native file picker integration.

### 🎛️ 14. Adaptive Multi-Pane Workspace & Resizable Sidebar
- **Resizable Sidebar**: Drag the custom splitter bar to adjust the navigation and session panel width, with persistent state saved across sessions.
- **Intelligent Header Layering**: Eliminates redundant global tab bars when multiple split panes are open, providing a clean, single-layer header per pane.
- **Collapsible SFTP Dual Manager**: Easily toggle or drag the SFTP panel to expand terminal real estate when focusing on command execution.

### ⚡ 15. Modern Quick-Access Action Toolbar & Theme Engine
- **One-Click Actions**: Instant access to `Session ⌵`, `Local ⌵`, `Servers ⌵`, `Split`, `MultiExec`, `Broadcast`, `Monitor`, `Tunneling`, `Packages`, `Settings`, and `Help` with custom vibrant neon vector line-art.
- **Interactive State Feedback**: Active state indicators with neon purple glow (`border: 1px solid rgba(168, 85, 247, 0.6)`), live tab counts, and smooth dropdown animations.
- **Adaptive Theme Switcher**: 1-click toggle between sleek dark glassmorphism (Dark Modern) and bright readable desktop styling (Light Modern).

### 🔄 16. In-App Auto-Updater with Hot-Restart
- **Background Release Detection**: Direct integration with official GitHub Releases API to detect new tagged releases.
- **Seamless Self-Update**: Download new version packages in the background and hot-restart into the updated application with a single click.
- **Channel Controls**: Toggle between automated check-on-launch or manual on-demand checks from the Help & Settings menu.

### 🤖 17. Oracle BRM Assistant Service (`BRMAssistantService`)
A specialized diagnostic assistant built for telecommunications and billing engineers managing Oracle Billing and Revenue Management (BRM):
- **Automated Environment Detection**: Automatically discovers local and remote `$PIN_HOME` installations, locating `cm.pinlog`, `dm_oracle.pinlog`, and `pin.conf`.
- **Intelligent Question Classification & Diagnostics**: Classifies queries across Opcode definitions, PCM errors, billing run issues, configuration anomalies, and system architecture.
- **Opcode Knowledge Base**: Comprehensive reference for core opcodes (e.g. `PCM_OP_CUST_COMMIT_CUSTOMER`, `PCM_OP_BILL_MAKE_BILL`, `PCM_OP_PYMT_COLLECT`, `PCM_OP_ACT_USAGE`, `PCM_OP_AR_BILL_SETTLE`).
- **PCM Error Diagnostic Engine**: Detailed root cause explanations and suggested remediation steps for error codes (e.g. `PIN_ERR_BAD_ARG`, `PIN_ERR_NOT_FOUND`, `PIN_ERR_NAP_CONNECT_FAILED`, `PIN_ERR_STORAGE`).
- **Live Log Inspection & Error Highlighting**: Real-time inspection of Connection Manager (`cm`) and Data Manager (`dm`) logs with regex-based error pattern highlighting.

---

## 🏗️ Architecture

```mermaid
graph TD
    subgraph Frontend ["Frontend (HTML5 / Vanilla CSS / xterm.js)"]
        UI[Workspace & Tabbar]
        SFTPUI[SFTP Browser & NexTerm Editor]
        TunnelUI[NexTerm Tunnel Manager]
        MacroUI[Macro Recorder & Runner]
        ToolsUI[Network Toolbox Modal]
        SplitMgr[Split Layout Controller]
        BRMUI[BRM Assistant UI]
        UpdaterUI[Auto-Updater Modal]
    end

    subgraph Wails ["Wails v2 Desktop Bridge (app.go)"]
        Bridge[App Domain Facades]
    end

    subgraph Backend ["Go Backend Services (internal/)"]
        SSH[sshsession: SSH, Bastion & Proxy Engine]
        Agent[sshsession: SSH Agent & Pageant]
        HostKey[hostkey: TOFU Host Key Verification & Fingerprints]
        SFTPMgr[sftp: High-Throughput SFTP Manager]
        TunnelMgr[tunnel: SSH Tunnel Engine]
        MacroMgr[macro: Macro Automation Engine]
        NetTools[nettools: Ping, DNS, PortScan, Hash]
        SecMgr[security: Policy & Dangerous Command Guard]
        CredMgr[service: Master Password & App Lockout]
        Vault[vault: Windows DPAPI / macOS Keychain / Linux Secret Service]
        LogMgr[service: Session Log Manager & Audit Trail]
        BRM[service: Oracle BRM AI Assistant Engine]
        Store[store: Hierarchical Session Tree Store]
        Updater[service: GitHub Auto-Updater]
    end

    UI --> Bridge
    SFTPUI --> Bridge
    TunnelUI --> Bridge
    MacroUI --> Bridge
    ToolsUI --> Bridge
    SplitMgr --> Bridge
    BRMUI --> Bridge
    UpdaterUI --> Bridge

    Bridge --> SSH
    Bridge --> Agent
    Bridge --> HostKey
    Bridge --> SFTPMgr
    Bridge --> TunnelMgr
    Bridge --> MacroMgr
    Bridge --> NetTools
    Bridge --> SecMgr
    Bridge --> CredMgr
    Bridge --> Vault
    Bridge --> LogMgr
    Bridge --> BRM
    Bridge --> Store
    Bridge --> Updater

    SSH -->|TOFU Verification| HostKey
    SSH -->|Agent / Key Auth| Agent
    SSH -->|Jump Host Proxy| Bastion[SSH Bastion Gateway]
    Bastion --> Target[Remote Linux/Unix Hosts]
    SFTPMgr -->|Shares SSH Client| Target
    TunnelMgr -->|Local / Remote / SOCKS5| Target
```

---

## 🚀 Getting Started

### 🌐 Multi-Platform Support
NexTerm is designed for native execution across:
- **Windows**: Windows 10 & Windows 11 (`x86_64`, `ARM64`)
- **macOS**: macOS 11+ Big Sur through Sequoia (Native Apple Silicon `arm64` M1/M2/M3/M4 & Intel `x86_64`)
- **Linux**: Ubuntu, Debian, Fedora, Arch Linux, RHEL, openSUSE (`x86_64`, `arm64`)

### Prerequisites
- **Go 1.22+** ([go.dev](https://go.dev/dl/))
- **Wails CLI v2.9+** ([wails.io](https://wails.io/docs/gettingstarted/installation))
  ```bash
  go install github.com/wailsapp/wails/v2/cmd/wails@latest
  ```
- **Node.js 18+** (Optional, for frontend asset modification)
- **Linux Dependencies** (Linux only):
  ```bash
  # Ubuntu 22.04 / Debian 11/12
  sudo apt-get update && sudo apt-get install -y libgtk-3-dev libwebkit2gtk-4.0-dev

  # Ubuntu 24.04+ (requires WebKit2GTK 4.1)
  sudo apt-get update && sudo apt-get install -y libgtk-3-dev libwebkit2gtk-4.1-dev

  # Fedora / RHEL
  sudo dnf install -y gtk3-devel webkit2gtk4.1-devel

  # Arch Linux
  sudo pacman -S gtk3 webkit2gtk
  ```

### Quick Launch (Windows)
Double-click `run.bat` or execute in PowerShell:
```cmd
run.bat
```

### 🍎 macOS — First Launch (Gatekeeper Bypass)

Because NexTerm is not yet distributed through the Mac App Store, macOS Gatekeeper may show:
> *"NexTerm" cannot be opened because Apple cannot check it for malicious software.*

**Option 1 — Right-Click to Open (Easiest)**
1. Right-click (or Control-click) `Nexterm.app` in Finder
2. Select **Open** from the context menu
3. Click **Open** in the confirmation dialog
4. macOS remembers your choice — future launches work normally

**Option 2 — Remove Quarantine via Terminal**
```bash
xattr -rd com.apple.quarantine /Applications/Nexterm.app
# Then launch normally by double-clicking
```

**Option 3 — System Settings**
1. Try to open the app (it will be blocked)
2. Go to **System Settings → Privacy & Security**
3. Scroll down to find the *"Nexterm was blocked"* message
4. Click **Open Anyway** → **Open**

### Build from Source
Compile optimized release binaries for your operating system:

**Windows:**
```powershell
wails build -platform windows/amd64 -clean
# Output: build\bin\nexterm.exe
```

**macOS (Apple Silicon & Intel):**
```bash
wails build -platform darwin/arm64 -clean   # Apple Silicon (M1/M2/M3/M4)
wails build -platform darwin/amd64 -clean   # Intel Mac
# Output: build/bin/Nexterm.app
```

**Linux:**
```bash
wails build -platform linux/amd64 -clean

# On Ubuntu 24.04+ (WebKit2GTK 4.1):
wails build -platform linux/amd64 -tags webkit2_41 -clean
# Output: build/bin/nexterm
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + K` | Open Universal Command Palette |
| `Ctrl + N` | New SSH Session Dialog |
| `Ctrl + T` | Open Local Terminal Tab (PowerShell on Windows, bash/zsh on macOS/Linux) |
| `Ctrl + W` | Close Active Tab |
| `Ctrl + Shift + F` | Terminal In-Buffer Text Search |
| `Ctrl + Shift + \` | 2-Way Vertical Split |
| `Ctrl + Shift + -` | 2-Way Horizontal Split |
| `Alt + M` | Toggle MultiExec Command Broadcast |
| `Ctrl + Tab` | Next Tab |
| `Ctrl + Shift + Tab` | Previous Tab |
| `Ctrl + Shift + C` | Copy Selected Terminal Text |
| `Ctrl + Shift + V` / `Right Click` | Paste into Terminal |

## 🔒 Security, Privacy & Compliance

NexTerm is engineered around **local-first privacy and complete data sovereignty**:
- **[Privacy Policy](PRIVACY.md)**: Full disclosure on local data storage, zero telemetry, and platform credential vault security.
- **[Terms & Conditions](TERMS.md)**: Open-source usage guidelines, acceptable use for remote systems, and limitation of liability.
- **[Cookie Policy](COOKIE_POLICY.md)**: Verification of zero HTTP/tracking cookies, local browser storage usage, and X11 Magic Cookie clarification.

---

## 🎬 Video Showcase: Connect Beyond Limits

Experience the official 2-minute feature tour of NexTerm with professional keynote voiceover, demonstrating native Go/Wails performance, multi-protocol session wizards, visual SSH tunneling, high-throughput concurrent SFTP, 4-way split terminals, real-time command broadcasting, and DPAPI vault security:

<div align="center">

<video src="https://github.com/kunal-live/NexTerm/raw/main/assets/nexterm-launch-video.mp4" controls="controls" width="100%" poster="assets/nexterm-launch-poster.jpg">
  Your browser does not support the video tag.
</video>

<br/>

[![Watch NexTerm Launch Video](assets/nexterm-launch-poster.jpg)](https://github.com/kunal-live/NexTerm/raw/main/assets/nexterm-launch-video.mp4)

<p>
  <a href="https://github.com/kunal-live/NexTerm/raw/main/assets/nexterm-launch-video.mp4"><b>▶️ Watch / Download Direct Video (1080p MP4)</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases/tag/v1.4.4"><b>📦 GitHub Release v1.4.4</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases/latest/download/NexTerm-Setup.exe"><b>🪟 Windows Setup (v1.4.4)</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-windows-x64-portable.zip"><b>⚡ Windows Portable (v1.4.4)</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-macos-arm64.zip"><b>🍏 macOS Apple Silicon (v1.4.4)</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-macos-amd64.zip"><b>🍏 macOS Intel (v1.4.4)</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases/latest/download/Nexterm-linux-x64.tar.gz"><b>🐧 Linux x64 (v1.4.4)</b></a> • 
  <a href="https://github.com/kunal-live/NexTerm/releases"><b>📁 View All Releases</b></a>
</p>

</div>

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
