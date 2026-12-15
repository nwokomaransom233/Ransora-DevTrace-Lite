# Stage 1 Environment Audit — Ransora DevTrace Lite

- **Project:** Ransora DevTrace Lite (Level 1)
- **Audit Date:** 2026-12-15
- **Operating System:** Windows (x64)
- **Workspace Directory:** `c:\Users\USER\Downloads\Ransora-DevTrace-Lite`
- **Stage 1 Status:** **PASSED — All 10 Environment Requirements Verified**

---

## Verified Environment Summary

| # | Requirement | Status | Verified Result |
|---|---|---|---|
| 1 | Node.js version | Verified | `v22.23.2` (`C:\Users\USER\nodejs\node.exe`) |
| 2 | npm version | Verified | `10.9.8` (`C:\Users\USER\nodejs\npm.cmd`) |
| 3 | Git version | Verified | `git version 2.55.0.windows.3` (`C:\Program Files\Git\cmd\git.exe`) |
| 4 | Git global `user.name` & `user.email` | Verified | `user.name=Nwokoma Ransom Chidubem`<br>`user.email=nwokomaransom233@gmail.com` |
| 5 | Git default branch configuration | Verified | `init.defaultbranch=main` |
| 6 | Existing Git editor configuration | Preserved | `core.editor="C:\Users\USER\AppData\Local\Programs\Microsoft VS Code\bin\code" --wait` |
| 7 | PostgreSQL version (`psql --version`) | Verified | `psql (PostgreSQL) 17.12` (`C:\Program Files\PostgreSQL\17\bin\psql.exe`, on `PATH`) |
| 8 | PostgreSQL Windows service status | Verified | Service `postgresql-x64-17` — Status: `Running`, StartType: `Automatic` |
| 9 | PostgreSQL local connection availability | Verified | `pg_isready -h localhost -p 5432` -> `localhost:5432 - accepting connections` (exit code `0`)<br>`Test-NetConnection -ComputerName localhost -Port 5432` -> `TcpTestSucceeded: True` |
| 10 | VS Code & Antigravity availability | Verified | VS Code `1.129.0` (x64, `code` CLI on `PATH` & `Code.exe` present); Antigravity (`Antigravity.exe` present & active) |

---

## Command Verification Evidence

### 1–2. Node.js & npm
- `node -v` -> `v22.23.2` (`C:\Users\USER\nodejs\node.exe`)
- `npm -v` -> `10.9.8` (`C:\Users\USER\nodejs\npm.cmd`)

### 3–6. Git & Global Configuration
- `git --version` -> `git version 2.55.0.windows.3` (`C:\Program Files\Git\cmd\git.exe`)
- `git config --global --list`:
  ```text
  core.editor="C:\Users\USER\AppData\Local\Programs\Microsoft VS Code\bin\code" --wait
  user.email=nwokomaransom233@gmail.com
  user.name=Nwokoma Ransom Chidubem
  init.defaultbranch=main
  ```

### 7–9. PostgreSQL 17.12 (Verified Without Credentials)
- `psql --version` -> `psql (PostgreSQL) 17.12` (`C:\Program Files\PostgreSQL\17\bin\psql.exe`)
- `Get-Service -Name "*postgres*"`:
  ```text
  Name              DisplayName        Status  StartType
  ----              -----------        ------  ---------
  postgresql-x64-17 postgresql-x64-17  Running Automatic
  ```
- `pg_isready -h localhost -p 5432` -> `localhost:5432 - accepting connections` (exit code `0`)
- `Test-NetConnection -ComputerName localhost -Port 5432` -> `TcpTestSucceeded: True`

### 10. Editors & Terminals
- **VS Code:** `1.129.0` (`125df4672b8a6a34975303c6b0baa124e560a4f7`, `x64`), CLI at `C:\Users\USER\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd`, executable at `C:\Users\USER\AppData\Local\Programs\Microsoft VS Code\Code.exe`.
- **Antigravity:** Executable verified at `C:\Users\USER\AppData\Local\Programs\Antigravity\Antigravity.exe`.
- **Available Terminals:** Windows PowerShell `5.1.19041.6456`, Command Prompt (`cmd.exe`), Git Bash (`C:\Program Files\Git\bin\bash.exe`).

---

## Level 1 vs. Level 2 Architectural Boundary

PostgreSQL 17.12 installation, Windows service execution, and local socket readiness are verified here for Level 1 environment readiness only. In accordance with Level 1 requirements:
- No database credentials are stored or exposed anywhere in this repository.
- Level 1 application persistence uses an isolated in-memory repository layer.
- PostgreSQL database integration is reserved for Level 2.
