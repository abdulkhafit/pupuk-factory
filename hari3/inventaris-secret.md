# Draft Inventaris Secret

Status: **draft**. Diisi dari `~/catatan_peserta/catatan-akun.md` **tanpa nilai** (nama + izin + pemilik saja).
⚠️ Sebelum commit: `grep -rnE 'github_pat_[A-Za-z0-9]{10}|ghp_[A-Za-z0-9]{20}|sk[-_][A-Za-z0-9]{20}|lin_api_[A-Za-z0-9]{10}|xox[abp]-[0-9]|xapp-[0-9]|dapi[0-9a-f]{20}' hari3/ || echo "✓ bersih"`

| # | Nama | Disimpan di | Dipakai oleh | Izin (cakupan) | Pemilik | Kedaluwarsa | Cara cabut |
|---|---|---|---|---|---|---|---|
| 1 | `AGENT_BOT_TOKEN` | GitHub secret | `agent.yml` (push + PR) | repo `pupuk-factory` saja: Contents RW, Pull requests RW | abdulkhafit | 30 Januari 2027 (30 hari) | GitHub → Settings → Developer settings → Fine-grained tokens → Delete |
| 2 | `MODEL_API_KEY` | GitHub secret | agent (+ AI review bila `AI_REVIEW_API_KEY` kosong) | akses API model `pintar.ai` (`api.pupuk.ai`) | abdulkhafit | tidak tercatat (tanpa tanggal pasti) | dashboard penyedia model → cabut/rotasi key |
| 2b | `AI_REVIEW_API_KEY` (opsional, Hari 3) | GitHub secret | AI review (key terpisah per tugas) | belum dipasang (memakai `MODEL_API_KEY`) | abdulkhafit | - | dashboard penyedia model |
| 3 | `LINEAR_AGENT_CI_KEY` | GitHub secret | `agent.yml` (kabar gagal, validasi tiket) | Read + Create comments · team Pupuk Factory saja | abdulkhafit | tidak ada kedaluwarsa (Linear PAT) | Linear → Settings → Security & access → Delete key |
| 4 | `GITHUB_DISPATCH_TOKEN` | `triage/.env` (laptop) | bot → picu agent | repo `pupuk-factory` saja: Contents RW | abdulkhafit | 30 hari (belum dicatat tanggal pasti) | GitHub → Settings → Developer settings → Fine-grained tokens → Delete |
| 5 | `LINEAR_API_KEY` | `triage/.env` (laptop) | bot → buat/lengkapi tiket | Read + Create and update issues · team Pupuk Factory saja | abdulkhafit | tidak ada kedaluwarsa (Linear PAT) | Linear → Settings → Security & access → Delete key |
| 6 | `MODEL_API_KEY` (triage) | `triage/.env` (laptop) | bot → klasifikasi | akses API model `pintar.ai` (`api.pupuk.ai`) — key sama dengan agent | abdulkhafit | tidak tercatat (tanpa tanggal pasti) | dashboard penyedia model → cabut/rotasi key |
| 7 | `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN` | `triage/.env` (laptop) | bot Slack (`triage-pupuk`, Socket Mode) | `connections:write` + baca/balas channel `#bug-report` | abdulkhafit | tidak ada kedaluwarsa (sampai dicabut) | api.slack.com/apps → `triage-pupuk` → Revoke token / Delete app |
| 8 | `SENTRY_TOKEN` | `triage/.env` (laptop) | bot → baca stack trace | `event:read` saja (Issue & Event = Read) | abdulkhafit | tidak ada kedaluwarsa (Personal Token) | Sentry → Settings → Account → API → Personal Tokens → Delete |
| 9 | DSN Sentry | shell (tidak disimpan di repo) | `api-go` (`-tags sentry`) | kirim error ke project `go` saja | abdulkhafit | selama project aktif (bisa di-rotate di Client Keys) | Sentry → Project Settings → Client Keys (DSN) → Revoke/Delete |
| 10 | Integrasi pihak ketiga (Linear ↔ GitHub, Sentry ↔ Linear/Slack, Slack app) | akun SaaS (GitHub, Linear, Sentry, Slack) | sinkronisasi PR↔tiket↔alert | izin diminta vs dibutuhkan: perlu audit berkala per integrasi | abdulkhafit | tidak ada kedaluwarsa | cabut integrasi di Settings masing-masing layanan SaaS |

## Temuan (isi)
- Token yang izinnya lebih luas dari kebutuhan: `MODEL_API_KEY` dipakai bersama untuk agent, AI review, dan triage (belum dipisah per tugas dengan `AI_REVIEW_API_KEY` / budget terpisah); `AGENT_BOT_TOKEN` punya izin tulis repo (bergantung pada branch protection agar tidak push langsung ke `main`).
- Token tanpa tanggal kedaluwarsa: `LINEAR_AGENT_CI_KEY`, `LINEAR_API_KEY`, `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN`, `SENTRY_TOKEN`, serta `MODEL_API_KEY` (dan tanggal kedaluwarsa `GITHUB_DISPATCH_TOKEN` belum dicatat eksplisit).
- Secret yang hanya ada di laptop satu orang (risiko bila orang itu cuti/keluar): seluruh isi `triage/.env` (`GITHUB_DISPATCH_TOKEN`, `LINEAR_API_KEY`, `MODEL_API_KEY`, `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN`, `SENTRY_TOKEN`) — untuk produksi harus dipindah ke secret manager server.
- Contoh nyata latihan: token/key lama **terikat repo/team lama** → 403/"tidak ditemukan" saat repo/team berganti → rotasi = bagian rencana, bukan kejutan.
