# Draft Action Plan Pasca Pelatihan (30/60/90 hari)

Status: **draft**. Dijalankan tim sendiri. Tiap aksi punya pemilik + ukuran selesai yang bisa dicek.

| # | Hari | Aksi | Tahap / lensa | Pemilik | Target tanggal | Ukuran selesai |
|---|---|---|---|---|---|---|
| 1 | 30 | Pasang `AGENTS.md`, steering, DoD, checklist review, & branch protection `main` (min 1 approval) di repo pilot | ③ ⑥ · 🛡️ | Champion Pilot (`abdulkhafit`) + Tech Lead | 2026-12-23 | file golden path di-merge ke `main` + `cek-guardrail.sh` #18 ✅ |
| 2 | 30 | Kerjakan 10 tiket pertama dengan agent + review checklist (wajib baca komentar AI review) | ④ ⑥ · 📊 | Squad Pilot (15 dev) | 2027-01-08 | ≥ 10 PR agent merged, accept rate ≥ 80%, rework rate ≤ 15% tercatat |
| 3 | 30 | Lengkapi inventaris secret, aktifkan rotasi/kedaluwarsa token, dan pindahkan `triage/.env` dari laptop ke server/secret manager | 🛡️ | DevOps / Platform + Champion Pilot | 2027-01-08 | `inventaris-secret.md` 0 ❌, 0 token tanpa kedaluwarsa, bot triage aktif di server |
| 4 | 60 | Aktifkan pipeline agent CI untuk label `siap-agent` + `Validasi tiket di Linear` (mode produksi: key kosong → `exit 1`) + `BATAS_DISPATCH_PER_JAM` + migrasi PAT ke GitHub App | ④ ⑧ · 🛡️ | Platform + Champion Pilot | 2027-01-25 | ≥ 1 PR otomatis/minggu, 0 run tiket Done/Canceled, commit & PR atas nama GitHub App |
| 5 | 60 | Routing model per tugas lewat gateway resmi kantor + pisahkan key (`AI_REVIEW_API_KEY`) + uji turunkan model triage (`uji-model-triage.sh`) + budget/rate limit | ② ④ ⑤ · 💰 | Platform / AI Infra + Champion | 2027-02-07 | `matriks-routing.md` v2, akurasi triage ≥ 95% dengan biaya lebih rendah, alert budget gateway aktif |
| 6 | 60 | Jalankan `metrik.mjs`, `hitung-biaya.mjs`, & `cek-guardrail.sh` rutin tiap minggu (CI terjadwal) | 📊 · 🛡️ | Champion Pilot | 2027-02-07 | `dashboard-v2.md` + laporan biaya & audit guardrail terbit 4 minggu berturut-turut |
| 7 | 90 | Tinjau tangga otonomi per tahap (evaluasi kenaikan tahap ②/⑤ dan syarat lepas gerbang ✋ tahap ⑧: ≥ 9/10 tiket Sentry tanpa edit kriteria) | semua · 📊 | Champion + Engineering Manager | 2027-02-28 | keputusan naik/turun tangga tertulis di `roadmap-rollout.md` v2 lengkap dengan bukti angka |
| 8 | 90 | Rollout Gelombang 2 (3–4 squad baru, → ~45 dev) memakai golden path + enablement kit + 1 champion per squad | rollout | Champion Pilot + Champion Gelombang 2 | 2027-03-09 | seluruh squad Gelombang 2 mencapai Maturity Level 2 (≥ 10 PR agent merged, accept rate ≥ 80%) |
