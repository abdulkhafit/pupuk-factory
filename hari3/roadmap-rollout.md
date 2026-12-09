# Draft Blueprint 3 Lensa + Tangga Otonomi + Roadmap Rollout 15 → 80

Status: **draft**. Dasar: `docs/blueprint-software-factory.md` (8 tahap, Hari 2) + angka Hari 3.

## 1. Tangga otonomi (per tahap, bukan per orang)
| Tingkat | Arti |
|---|---|
| 0 | Manusia penuh |
| 1 | Agent menyarankan, manusia mengerjakan |
| 2 | Agent mengerjakan, gerbang manusia wajib |
| 3 | Gerbang hanya untuk risiko tinggi atau sampling |
| 4 | Otomatis dengan guardrail |

**Naik** = ada bukti dari lensa 📊 (mis. N PR berturut-turut tanpa rework, biaya di bawah ambang). **Turun otomatis** bila rework/biaya melewati ambang.

## 2. Blueprint 3 lensa (isi tiap sel dari angka/pengalaman latihan)
| Tahap | 💰 Biaya (model, token) | 🛡️ Risiko + gerbang ✋ | 📊 Bukti untuk naik | Tingkat sekarang (latihan) | Target 3 bulan | Syarat naik |
|---|---|---|---|---|---|---|
| ① Intake | ~$0 (tanpa LLM) | data sensitif (`nama_petani`/token) di pesan Slack pelapor; gerbang: steering & template laporan | % laporan lengkap + 0 data pribadi pada sampel tiket | 0 | 1 | ≥ 80% laporan lengkap + 0 data pribadi di 20 tiket sampel (bot kode menyamarkan PII & meminta kelengkapan) |
| ② Triage | `deepseek-v4.1-flash-1017` · masuk 362 + cache 864, keluar 829 (87% berpikir) · $0.0006/pesan (8% biaya PR) | salah klasifikasi, prioritas berubah antar-run, prompt injection (`PPK-9`); gerbang: aturan kode di `klasifikasi.mjs` | akurasi jenis 3/3 (100%) pada uji H3S1-2; siap turunkan ke model ringan setelah uji 14 pesan | 2 | 3 | akurasi jenis ≥ 95% di 20 pesan berlabel + 0 tiket prompt injection lolos ke `siap-agent` |
| ③ Spec | Antigravity (kredit IDE Hari 1, tidak terukur per token) + kriteria bot dari triage/Sentry | kriteria tiket menebak (contoh "4xx" di `PPK-18` & `GO-7`); gerbang ✋ `SENTRY_BUTUH_MANUSIA=true` | % tiket siap-agent tanpa revisi kriteria manusia (`PPK-20` butuh ±2 mnt koreksi 404/200) | 1 | 2 | ≥ 80% tiket buatan manusia/bot lolos ke PR tanpa rework kriteria pada 20 tiket berturut-turut |
| ④ Implement | `deepseek-v4.1-flash-1017` · PR #20: masuk 23.941 + cache 97.920, keluar 1.539 (11% berpikir), 9 langkah · $0.0048/run (73% biaya PR) | scope creep, tiket Done/Canceled, hasil non-deterministik; gerbang: `opencode.jsonc`, langkah tolak aturan, `Validasi tiket di Linear` (PR #21, run `48228395648`), `BATAS_DISPATCH_PER_JAM=1` | accept rate 100% (6/6 PR agent), rework 0%, median lead time PR 6 mnt (`dashboard-v1.md`) | 2 | 2 | tetap tingkat 2 (wajib review manusia G2); boleh tambah `BATAS_DISPATCH_PER_JAM` 1→3 bila accept rate ≥ 85% & rework ≤ 10% pada ≥ 20 PR + budget gateway aktif |
| ⑤ Verify | `deepseek-v4.1-flash-1017` · rata-rata masuk 5.611, keluar 3.502 (87% berpikir) · $0.0029/run (18% biaya PR) | positif palsu (PR #20 salah duga import `encoding/json`) & temuan berat dilewati (PR #19 panic `/terbaru` tetap ter-merge); gerbang: CI wajib (`go`, `web`, `sast-go`, `triage`) + `MAX_TOKENS=16000` | PR #19 menangkap bug nyata panic `/terbaru` (saran revisi); CI 5/5 hijau di seluruh PR | 2 | 3 | CI wajib 100% hijau + aturan review wajib baca komentar AI review (0 temuan berat/panic terlewat di 15 PR berturut-turut) |
| ⑥ Review ✋ | waktu manusia (biasanya lebih mahal dari token $0.0066/PR) | gerbang wajib G2 (`docs/checklist-review.md` + uji sabotase); celah: branch protection `main` belum aktif (`hasil-audit.md` #18) | median lead time PR 6 mnt, rework 0% (6/6 PR agent) | 0 (manual dibantu AI review) | 1 | branch protection `main` aktif (min 1 approval) + checklist terisi di 100% PR agent; AI review memfilter temuan rutin |
| ⑦ Merge & deploy ✋ | ~$0 | persetujuan produksi (G3, environment protection); belum ada deploy di latihan | change failure rate & MTTR (sumber: pipeline deploy + Sentry) | 0 | 1 | branch protection aktif + environment protection `production` (required reviewers) + 0 insiden rollback pada 10 deploy beruntun |
| ⑧ Monitor | ~$0 (Sentry + polling bot tiap 60 dtk) | auto-fix salah sasaran bila kriteria Sentry menebak; gerbang ✋ `SENTRY_BUTUH_MANUSIA=true` (turun 4 → 2 di Hari 3) | MTTR `GO-6` ±11 mnt & `GO-7` ±42 mnt; `PPK-20` butuh koreksi kriteria manusia 404/200 (±2 mnt) | 2 | 3 | ≥ 9 dari 10 tiket Sentry terakhir kriterianya tidak perlu diedit manusia & PR agent merged tanpa revisi; otomatis turun kembali ke tingkat 2 bila ada 1 PR salah arah |

## 3. Maturity ladder squad
| Level | Nama | Ciri | Bukti naik level |
|---|---|---|---|
| 1 | Co-pilot | AI di IDE, manusia memandu tiap langkah | — |
| 2 | Agent per tiket | AGENTS.md + spec, agent sampai PR, review checklist | ≥ 10 PR agent merged, accept rate ≥ 80%, rework rate ≤ 15% |
| 3 | Pipeline | triage + agent di CI + gerbang otomatis | berjalan ≥ 2 minggu, cost per merged PR terukur |
| 4 | Terkelola | routing model, budget per squad, dashboard rutin | laporan bulanan biaya + metrik |

## 4. Komponen rollout
- **Champion:** 1 orang per squad (peserta pelatihan) memegang keputusan naik tangga di squadnya.
- **Golden path:** repo template (AGENTS.md, steering, DoD, checklist, CI, `agent.yml`, `hari3/`) = syarat masuk level 2.
- **Enablement kit:** panduan ini, rekaman demo, contoh tiket, FAQ.
- **Multi project (pekerjaan platform):** workflow reusable · bot triage di server · GitHub App untuk bot · gateway model kantor.

## 5. Gelombang (isi)
| Gelombang | Squad | Mulai | Level target | Tahap yang dinaikkan | Ukuran berhasil | Champion |
|---|---|---|---|---|---|---|
| 1 | Squad Pilot (1–2 squad, ~15 dev — peserta pelatihan) | Minggu 1–4 (Bulan 1) | 3 (Pipeline) | ② Triage (2→3), ⑤ Verify (2→3), ④ Implement & ⑧ Monitor tetap 2 (gerbang ✋) | ≥ 15 PR agent merged, accept rate ≥ 80%, rework ≤ 15%, cost/merged PR & MTTR terukur, 0 kebocoran secret | abdulkhafit (Champion Pilot) |
| 2 | Squad Gelombang 2 (3–4 squad, +25–30 dev → ~45 dev) | Bulan 2 (setelah Gelombang 1 lulus) | 2 (Agent per tiket) | ① Intake (0→1), ③ Spec (1→2), ④ Implement (0→2 via golden path) | ≥ 10 PR agent merged/squad, accept rate ≥ 80%, 100% repo pakai golden path & branch protection aktif | 1 Champion per squad (dibimbing Champion Gelombang 1) |
| 3 | Squad Gelombang 3 (sisa squad → 80 dev) | Bulan 3 (setelah platform & gateway kantor siap) | 2 → 3 (Terkelola di Pilot: Level 4) | ⑧ Monitor (2→3 di squad memenuhi syarat ≥ 9/10), routing model & dashboard rutin bulanan | seluruh 80 dev onboard di golden path, budget per squad aktif di gateway, laporan bulanan biaya & DORA rutin | 1 Champion per squad + Platform Lead |
