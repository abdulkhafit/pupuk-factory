# Dashboard metrik v1 (draft)

Dibuat 2026-12-09 dari `hari3/pr.json` (20 PR). Ulangi: `node hari3/metrik.mjs hari3/pr.json > hari3/dashboard-v1.md`.

> **⚠️ n kecil:** angka ini menunjukkan **cara mengukur**, belum membuktikan 2–3x. Lead time ikut menghitung jam tunggu manusia (istirahat, malam).

| Metrik | agent CI | tiket lain (manusia / IDE / kunci) |
|---|---|---|
| Jumlah PR | 6 | 2 |
| Merged / ditutup / terbuka | 6 / 0 / 0 | 2 / 0 / 0 |
| Accept rate (merged ÷ selesai) | 100% (6/6) | 100% (2/2) |
| Rework rate (commit setelah review manusia) | 0% (0/6) | 0% (0/2) |
| Median lead time PR (dibuka → merge) | 6 mnt | 1 mnt |
| Cost per merged PR (agent + AI review + triage) | $0.0066 (n=1) | tidak terukur (kredit IDE) |

PR tidak dihitung di tabel: **uji** 3 · **infra** 9 (patch, konfigurasi, dokumen).

## Biaya per komponen

| Komponen | Run | Token masuk | Cache baca | Token keluar (berpikir) | Biaya USD |
|---|---|---|---|---|---|
| ai-review | 9 | 50501 | 0 | 31515 (87%) | 0.0265 |
| agent | 1 | 23941 | 97920 | 1539 (11%) | 0.0048 |
| triage | 4 | 1446 | 3456 | 3314 (87%) | 0.0022 |

## DORA (belum bisa dihitung di latihan)

| Metrik | Data yang dibutuhkan | Sumber di Pupuk |
|---|---|---|
| Frekuensi deploy | catatan deploy per hari/minggu | pipeline deploy |
| Lead time perubahan | commit → berjalan di produksi | git + deploy |
| Change failure rate | deploy yang memicu error/rollback | deploy + Sentry |
| Waktu pemulihan (MTTR) | error pertama → Resolved | Sentry (contoh manual di bawah) |

## Catatan manual (isi sendiri)

- Lead time tiket (Linear: dibuat → Done) untuk 2 tiket: `PPK-18` (dibuat `18:32` → merge/Done `18:54`, **±22 menit**) · `PPK-20` (dibuat `10:20` → PR #20 dibuka `10:23` [3 menit] → merge `10:51`, **±31 menit** termasuk jeda kelas).
- MTTR 1 issue Sentry (First seen → Resolved): `GO-6` (`GET /ringkasan` divide by zero: First seen `18:43` → PR #17 merge `18:54` → Resolved, **±11 menit**); `GO-7` (`GET /rekomendasi/terbaru`: First seen `10:09` → PR #20 merge `10:51`, **±42 menit** termasuk jeda H3S1).
- Membaca angka (2–3 kalimat): Accept rate `100%` (6/6 PR agent) dan rework rate `0%` dengan median lead time PR `6 menit` menunjukkan kriteria tiket yang terukur (ditambah gerbang ✋) langsung menghasilkan PR siap merge. Biaya per merged PR tercatat `$0.0066` (`n=1`, agent 73%, AI review 18%, triage 8%), namun `n` masih sangat kecil sehingga ini baru membuktikan **cara mengukur** dan belum mencakup kredit agent IDE maupun waktu review manusia.

