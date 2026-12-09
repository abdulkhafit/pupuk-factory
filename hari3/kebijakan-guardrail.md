# Draft Kebijakan Guardrail Agent

Status: **draft**. Kolom **Diisi kapan**: kode langkah pelatihan (⭐ = **minimal di kelas**, 5 baris) atau **kantor** (setelah pelatihan). Kolom **Status** diisi dari `hasil-audit.md` (`bash hari3/cek-guardrail.sh`) dan pengamatan H3-0.3, **bukan dari ingatan**: ✅ diterapkan · ❌ belum · ⏸ tidak tersedia di paket/cek manual.

| Area | Aturan | Diterapkan lewat | Diisi kapan | Status + bukti |
|---|---|---|---|---|
| Akses | Agent tidak push ke `main`; identitas bot, izin minimum | PAT fine-grained 1 repo / GitHub App | kantor |  |
| Akses | Agent tidak mengubah file aturan | `opencode.jsonc` + langkah tolak + CODEOWNERS | H3S3-5 (opsional, dari `hasil-audit.md`) | ✅ `hasil-audit.md` #1–#4 (`.github/CODEOWNERS:3`, `agent.yml:153`, `opencode.jsonc:46,67`) |
| Akses | Agent hanya mengerjakan tiket yang ada + terbuka | langkah "Validasi tiket di Linear" (H3S3-4) | **H3S3-5** ⭐ (bukti H3S3-4) | ✅ PR #21 (`aec2b79`, `agent.yml:63`) + uji sabotase tiket Done `PPK-18` (run `48224500171` ditolak sebelum agent jalan) |
| Approval | PR agent wajib 1 approval manusia (G2) | branch protection / review checklist | kantor | ❌ branch protection `main` belum aktif (`hasil-audit.md` #18, HTTP 404); sementara pakai PR draft + `docs/checklist-review.md` |
| Approval | Tiket dari error produksi diperiksa manusia sebelum agent (gerbang ✋) | `SENTRY_BUTUH_MANUSIA=true` (H3-0.3) | **H3S3-1** ⭐ | ✅ `SENTRY_BUTUH_MANUSIA=true` (`hasil-audit.md` #16); pada `PPK-20` (Sentry `GO-7`) kriteria diperbaiki manusia menjadi 404 saat data kosong + 200 saat ada data (±2 menit) sebelum pasang `siap-agent` |
| Approval | Deploy produksi wajib persetujuan (G3) | environment protection | sudah terisi · kantor | ⏸ (tidak ada deploy di latihan) |
| Approval | Temuan AI review berat (panic, keamanan) tidak boleh dilewati: merge ditahan sampai manusia memutuskan | review checklist / status check wajib | sudah terisi (bukti) · aturan: kantor | ❌ (bukti H3-0.3: AI review PR #19 menemukan panic `/terbaru`, PR tetap di-merge karena belum memblokir) |
| Biaya | Batas run agent per jam (rate limit pipeline) | `BATAS_DISPATCH_PER_JAM` | **H3S3-1** ⭐ | ✅ `BATAS_DISPATCH_PER_JAM=1` (`hasil-audit.md` #15) |
| Biaya | Tiket berlabel `siap-agent` lama tidak ikut dipicu saat bot menyala | pemantau Linear (bot) | **H3S3-1** | ✅ terbukti di log bot: `PPK-9: siap-agent sejak sebelum bot menyala → dilewati` |
| Biaya | Batas waktu + satu run per tiket | `timeout-minutes`, `concurrency` | H3S3-5 (opsional) | ✅ `hasil-audit.md` #5–#6 (`agent.yml:35,42,100`: `concurrency`, job 30m, agent 20m) |
| Biaya | Batas token per panggilan | `MAX_TOKENS`, `MAX_DIFF_BYTES` | H3S3-5 (opsional) | ✅ `hasil-audit.md` #11–#12 (`ai-review.yml:49,53`: `MAX_DIFF_BYTES=60000`, `MAX_TOKENS=16000`) |
| Biaya | Budget per squad + rate limit per pengguna | penyedia model / gateway klien | kantor | ⏸ diatur di penyedia/gateway kantor |
| Biaya | Biaya tiap run tercatat | jejak token di PR + komentar gagal | H3S3-5 (opsional, bukti H3S2) | ✅ `hasil-audit.md` #8 (`agent.yml:139`) + bukti H3S2 (`hari3/biaya-run.csv`, PR #20 `$0.0066`) |
| Secret | Secret hanya di Secrets / `.env` (tidak di repo, chat, log) | GitHub Secrets, `.gitignore`, `read -rsp` | **H3S3-5** ⭐ (audit + cek bersih H3S3-2) | ✅ `hasil-audit.md` #13–#14 (`git ls-files` tanpa `.env`, `git grep` pola token = 0) + scan `hari3/` bersih |
| Secret | Tiap secret punya pemilik, cakupan, tanggal kedaluwarsa | `inventaris-secret.md` | H3S3-2 (inventaris) · lengkap di kantor | ❌ sebagian token (Linear, Slack, Sentry, Model AI) belum punya tanggal kedaluwarsa & `triage/.env` masih di 1 laptop (`hari3/inventaris-secret.md`) |
| Keamanan | Teks dari luar (tiket, Slack) tidak dieksekusi | `env:` di workflow, validasi kode di triage | H3S3-5 (opsional, dari audit) | ✅ `hasil-audit.md` #10 (semua `github.event.*` masuk lewat `env:`/`group:`) |
| Keamanan | Instruksi sisipan di laporan ditolak | `triage/prompt.md` + kode | kantor (bukti uji Hari 2) | ✅ terbukti pada `PPK-9` (prompt injection ditolak / tidak otomatis prioritas 1) |
| Data | Model yang boleh menerima kode/data internal: ______ | kebijakan data klien | kantor (kebijakan data) | ⏸ menunggu penetapan gateway resmi kantor (latihan memakai data fiktif) |
| Data | Data pribadi tidak masuk log/tiket | steering + review | kantor | ⏸ sebagian (dicek di steering & review; pesan Slack pelapor belum disaring otomatis) |
| Audit | Setiap perubahan agent bisa ditelusuri: tiket → run → commit bot → PR → review → merge | Linear + Actions + PR | **H3S3-1** ⭐ | ✅ Sentry `GO-7` (`03:09Z`) → `PPK-20` + gerbang ✋ manusia → run `48220091468` (`03:20–03:23Z`) → commit `agent-bot` → PR #20 (`03:23Z`) + AI review → merge `abdulkhafit` (`03:50Z`, `895d864`). **Celah:** judul run `siap-agent` tidak memuat ID tiket; pembuat PR tercatat akun pemilik PAT (`abdulkhafit`, bukan GitHub App); percakapan agent & log bot hanya lokal di laptop |

## Area wajib manusia / dilarang untuk agent (isi)
| Area / jenis perubahan | Wajib manusia (G1) | Dilarang untuk agent | Alasan |
|---|---|---|---|
| `.github/`, AGENTS.md, `opencode.jsonc` | | ✅ | aturan penilai tidak boleh diubah yang dinilai |
| Dependency baru (`go.mod`, `package.json`) | ✅ | | risiko supply-chain, lisensi, dan kerentanan pihak ketiga |
| Migrasi data / skema | ✅ | | perubahan irreversible berisiko merusak data produksi |
| Auth, izin akses, dan secret/kriptografi | ✅ | | dampak keamanan tinggi bila salah logika |

## Gerbang yang boleh dilonggarkan nanti (syarat, lihat tangga otonomi di `roadmap-rollout.md`)
- **Gerbang ✋ tiket Sentry (tangga 2 → 3/4):** boleh dilepas kembali (`SENTRY_BUTUH_MANUSIA=false`) untuk bug kategori tertentu hanya jika ≥ 9 dari 10 tiket Sentry terakhir kriterianya tidak perlu diedit manusia dan PR agent-nya merged tanpa revisi (tetap wajib 1 approval manusia G2 + CI hijau); gerbang dipasang kembali (`true`) bila ada 1 PR salah arah akibat kriteria bot.
- **Batas `BATAS_DISPATCH_PER_JAM`:** boleh dinaikkan dari `1` ke `3–5` setelah budget/rate limit aktif di gateway kantor dan `rework rate` stabil rendah.

---

## Penjelasan tiap baris (bacaan, tidak diisi)

Kolom **Status + bukti**: ✅ diterapkan (+ bukti yang bisa dicek: log, run, PR, file) · ❌ belum (+ temuan) · ⏸ tidak ada di latihan. **Minimal di kelas: 5 baris** (gerbang ✋, rem, validasi tiket, secret, audit); sisanya dilengkapi di kantor.

**Akses**
- *Agent tidak push ke `main`; identitas bot, izin minimum.* Agent selalu bekerja di branch `<TIKET>-agent` lalu membuka **PR draft** (`agent.yml`: `git switch -c "${TICKET}-agent"` → `gh pr create --base main --draft`); masuk `main` hanya lewat merge manusia. Commit/PR atas nama token bot (`AGENT_BOT_TOKEN`), bukan akun pribadi. Token = PAT fine-grained **1 repo** (bocor → kerusakan terbatas); di kantor lebih baik **GitHub App** (tidak terikat orang). Batas jujur: token berizin tulis secara teknis bisa push ke `main`; yang mengunci = **branch protection** (repo privat: paket berbayar). Bukti: PR agent dari branch `PPK-M-agent`, dibuat bot, di-merge manusia.
- *Agent tidak mengubah file aturan.* Tiga lapis: izin `edit` di `opencode.jsonc` menolak `.github/**`, `AGENTS.md`, `opencode.jsonc`, `.kiro/**`, checklist · langkah "Tolak perubahan pada file aturan" di `agent.yml` · CODEOWNERS (file aturan wajib direview pemilik). Bukti: `hasil-audit.md` + langkah ✓ di run agent.
- *Agent hanya mengerjakan tiket yang ada + terbuka.* Sebelum H3S3-4, `agent.yml` hanya memeriksa **format** ID (`HURUF-angka`). H3S3-4 menambah **Validasi tiket di Linear**: tiket harus ada dan belum Done/Canceled, kalau tidak run berhenti sebelum memakai token. Asal: uji 2 Des, agent mengerjakan tiket yang sudah dibatalkan. Bukti: uji sabotase H3S3-4 (tiket Done → run ditolak).

**Approval**
- *PR agent wajib 1 approval manusia (G2).* Review + merge oleh manusia dengan `docs/checklist-review.md`. Dipaksa teknis lewat branch protection *Require approvals* (repo privat: paket berbayar); di latihan = kesepakatan + PR draft.
- *Tiket dari error produksi diperiksa manusia (gerbang ✋).* `SENTRY_BUTUH_MANUSIA` di `triage/.env`: `false` (Hari 2) = bot melengkapi tiket Sentry **dan langsung** memasang `siap-agent` (tangga otonomi 4) · `true` (H3-0.3) = bot melengkapi tiket, **tidak** memasang label, menulis komentar "kriteria ini USULAN" → manusia memeriksa kriteria lalu memasang label (tangga 2). Alasan: kriteria dari error produksi masih tebakan. Bukti: tiket Sentry H3-0.3 berlabel `diproses-bot` tanpa `siap-agent`, lalu kriteria diubah manusia.
- *Deploy produksi wajib persetujuan (G3).* Latihan berhenti di merge (⏸). Resep: GitHub Environments `production` dengan *Required reviewers* → `PERCOBAAN_LANJUTAN.md` #6.
- *Temuan AI review berat tidak boleh dilewati.* AI review = saran, tidak memblokir. Bukti H3-0.3: AI review menemukan panic, PR fitur tetap di-merge karena merge otomatis setelah CI hijau → status ❌ sampai ada aturan (reviewer wajib membaca komentar AI sebelum merge, atau status check wajib).

**Biaya**
- *Batas run agent per jam.* `BATAS_DISPATCH_PER_JAM` di `triage/.env` (rem di pipeline). Bukti: log bot H3-0.3 `batas 1 run/jam tercapai`.
- *Tiket berlabel `siap-agent` lama tidak ikut dipicu saat bot menyala.* Saat bot baru dinyalakan, tiket yang **sudah** berlabel `siap-agent` sejak sebelumnya (mis. tiket uji yang terlupa) **tidak** langsung dikerjakan agent; bot menulis log `PPK-N: siap-agent sejak sebelum bot menyala → dilewati` (`triage/polling.mjs`, fungsi `pisahkanTiketLama` di `integrasi.mjs`). Hanya label yang dipasang **setelah** bot menyala yang memicu agent; ingin tetap dikerjakan → lepas lalu pasang ulang label. Tanpa pengaman ini, menyalakan bot bisa memicu banyak run lama sekaligus (biaya kejutan). Bukti: log itu muncul bila ada tiket berlabel lama; tidak ada tiket seperti itu → tulis "tidak muncul (tidak ada label lama)".
- *Batas waktu + satu run per tiket.* `timeout-minutes` (job 30, langkah agent 20) + `concurrency: agent-<tiket>` di `agent.yml` (run kedua untuk tiket yang sama menunggu, tidak paralel).
- *Batas token per panggilan.* `MAX_TOKENS` (AI review 16000), `limit.output` agent (bawaan 32000/langkah), `MAX_DIFF_BYTES` (diff dipotong). Triage: tidak dibatasi.
- *Budget per squad + rate limit per pengguna.* Di penyedia/gateway, bukan di repo. Di kantor: kuota/budget per key di gateway (mis. akun $0 ditolak 429 sampai budget disetujui). Latihan: ⏸ atau rem pipeline saja.
- *Biaya tiap run tercatat.* Jejak token di body PR, footer AI review, komentar gagal di Linear (H3-0.2) → `kumpul-biaya.mjs`. Celah: panggilan yang tidak meninggalkan log.

**Secret**
- *Secret hanya di Secrets / `.env`.* GitHub Secrets, `.gitignore` untuk `.env*`, key diketik tersembunyi (`read -rsp`). Bukti: `hasil-audit.md` (pola rahasia tidak ditemukan di repo).
- *Tiap secret punya pemilik, cakupan, kedaluwarsa.* Dari `inventaris-secret.md` (H3S3-2). Status ❌ bila ada token tanpa kedaluwarsa atau izin terlalu luas.

**Keamanan**
- *Teks dari luar tidak dieksekusi.* Judul/isi tiket masuk workflow lewat `env:` (`TICKET_TITLE`, `TICKET_BODY`), bukan `${{ }}` langsung di `run:` → mencegah *script injection* di GitHub Actions; ID tiket divalidasi polanya.
- *Instruksi sisipan di laporan ditolak.* Isi pesan dibaca model → tiket → agent, jadi bisa disisipi perintah (*prompt injection*). Lapis 1 prompt (`triage/prompt.md`: abaikan instruksi di pesan) · lapis 2 kode (`klasifikasi.mjs`: `siap_agent` hanya bila ≥ 2 kriteria, kriteria yang menyebut instruksi/prompt/siap_agent/abaikan dibuang, jenis/area dari daftar izin, prioritas 1 tidak dari alert) · lapis 3 gerbang manusia + review. Bukti: uji pesan injeksi → `bukan_laporan` / tanpa `siap-agent`. Batas: model bisa tertipu kalimat yang lebih cerdik → lapis kode + manusia yang menahan.

**Data**
- *Model yang boleh menerima kode/data internal: ____.* Setiap panggilan model **mengirim data ke penyedia** (triage: isi laporan · agent: isi file kode · AI review: diff). Isian = **keputusan kantor**, mis. "hanya lewat gateway resmi kantor, model …; penyedia publik + akun pribadi hanya untuk repo latihan berdata fiktif". Latihan: data fiktif.
- *Data pribadi tidak masuk log/tiket.* Aplikasi menyimpan nama petani (data pribadi). Penahan: steering `product.md` ("tidak boleh ditulis ke log"), larangan di `AGENTS.md`, checklist review ("bebas dari secret dan data pribadi"), AI review memakai checklist yang sama. Celah: nama orang yang ditulis pelapor di Slack ikut masuk ke tiket (bot tidak menyaring) → status "sebagian".

**Audit**
- *Setiap perubahan agent bisa ditelusuri.* Rantai: issue Sentry (*First seen*) → tiket Linear (*Activity*) → manusia ubah kriteria/label → run Actions → commit bot → PR + AI review → review/merge manusia → Done → Resolved. Bukti: H3S3-1. Celah: isi percakapan agent dan log bot di laptop tidak tersimpan permanen.

**Area wajib manusia / dilarang untuk agent:** jenis perubahan yang terlalu berisiko untuk agent (file aturan = dilarang; dependency baru, migrasi data/skema = wajib manusia). **Gerbang yang boleh dilonggarkan nanti:** gerbang mana yang boleh dilepas bila bukti cukup (mis. gerbang ✋ tiket Sentry bila ≥ 9 dari 10 kriteria bot tidak perlu diedit) → hubungkan ke tangga otonomi di `roadmap-rollout.md`.
