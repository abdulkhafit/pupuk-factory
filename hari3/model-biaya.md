# Draft Model Biaya per PR

Status: **draft**. Angka dari `node hari3/hitung-biaya.mjs` (H3S2). n kecil → **cara menghitung**, bukan perkiraan biaya Pupuk.
Yang diisi: (1) tabel *Angka dari latihan* · (2) 3 baris di bawahnya · (3) *Yang belum terhitung* (tambah temuan sendiri, opsional) · (4) *Dua cara hemat*. Contoh terisi + cara menghitung: 🔑 `~/dokumen_peserta/kunci/H3S2/model-biaya.md`.

## Rumus
```
biaya panggilan  = masuk × harga input + cache baca × harga cache + keluar (termasuk berpikir) × harga output
biaya PR         = agent (semua run, termasuk yang gagal) + AI review (semua run, termasuk rerun)
cost per merged PR = Σ biaya PR (merged + ditutup) ÷ jumlah PR merged + triage per pesan
biaya bulanan    = cost per merged PR × PR agent per developer per bulan × jumlah developer
```

## Angka dari latihan (isi)
Salin bagian **"Tabel siap tempel"** dari keluaran `node hari3/hitung-biaya.mjs` (H3S2-3) → **timpa tabel kosong di bawah ini** (kolomnya sama persis).

| Komponen | Run | Token rata-rata | % berpikir | Biaya/run (USD) | Porsi dari biaya PR |
|---|---|---|---|---|---|
| triage | 4 | masuk 362 + cache 864, keluar 829 | 87% | $0.0006/pesan | 8% |
| agent | 1 | masuk 23.941 + cache 97.920, keluar 1.539 | 11% | $0.0048 | 73% |
| AI review | 9 | masuk 5.611, keluar 3.502 | 87% | $0.0029 | 18% |
| **Cost per merged PR** | | | | **$0.0066 ≈ Rp108** | 100% |

Harga dari `harga.csv` (sumber + tanggal): contoh trainer: halaman harga SumoPod (harga diskon), 2026-11-24 (`deepseek-v4.1-flash-1017`: input $0.15, output $0.60, cache baca $0.003 per 1M token).
Asumsi proyeksi: 8 PR agent/developer/bulan · kurs Rp16.500/USD.
Proyeksi: 15 developer = $0.7885 ≈ Rp13.011 /bulan · 80 developer = $4.2056 ≈ Rp69.392 /bulan.

## Yang belum terhitung
- Run agent gagal tanpa PR (angka ada di komentar ⚠️ tiket Linear / Job summary) → tambahkan baris manual di `biaya-run.csv`.
- Kredit agent IDE (Kiro, Antigravity) Hari 1: satuan kredit, bukan token.
- Waktu manusia (review, melengkapi tiket): biasanya **lebih mahal** dari token.

## Dua cara hemat untuk repo ini (isi, dengan alasan dari angka)
Pilih komponen yang porsinya besar atau token/berpikirnya boros (lihat tabel di atas), lalu isi 5 kolom: cara · komponen · perkiraan hemat (pakai angka) · risiko ke mutu · cara membuktikan.

| Cara | Komponen | Perkiraan hemat | Risiko ke mutu | Cara membuktikan |
|---|---|---|---|---|
| 1. Tiket jelas (gerbang ✋) + pertahankan prompt caching | Agent (73% biaya PR; cache baca 97.920 token vs masuk 23.941) | Hindari 1× rework = hemat 100% run ulang (~$0.0048/PR) + cache baca 50× lebih murah dari input ($0.003 vs $0.15/1M) | Rendah — justru meningkatkan akurasi kode karena kriteria terukur sebelum agent jalan | Bandingkan jumlah run/PR & rework rate di `biaya-run.csv` sebelum vs sesudah gerbang ✋ |
| 2. Turunkan tingkat model / kurangi reasoning | Triage (87% berpikir) & AI review (87% berpikir, 18% biaya PR) | −40% s.d. −60% token keluar (~$0.0003/pesan triage, ~$0.001/run AI review) | Sedang — di AI review bisa mengubah putusan (uji trainer: keluaran −53% mengubah saran review) | Uji triage dengan `uji-model-triage.sh` (≥ 14 pesan, akurasi 100%) dan uji AI review pada PR bug nyata (`#19`) |

Pilihan yang dibahas di kelas: prompt caching (kolom cache baca) · context pruning (`MAX_DIFF_BYTES`, AGENTS.md ringkas) · batching (triage beberapa pesan sekaligus) · sub-agent (tugas kecil → model murah) · tiket lebih jelas (rework berkurang) · `reasoning_effort`.
