# Draft Matriks Routing Model

Satu blok = satu tugas AI. Isi sesudah titik dua di baris **✏️** (baris lain = keterangan). **Model** = yang benar-benar tersedia (di kantor: gateway); **Bukti** = angka sendiri (H3S1, H3S2), bukan brosur. Ganti model = ubah 2 nilai (alamat + nama model), tanpa ubah kode.

## Triage: pesan/error → tiket
- Tahap ② · ringan · diatur di `triage/.env` `MODEL_NAME`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Batas token/run: tidak dibatasi (kode triage tidak mengirim batas token)
- ✏️ Bukti: H3S1-2: 3 pesan, rata-rata masuk 1229 / keluar 994 token, 87% berpikir (2602/2982) · jenis benar 3/3
- ✏️ Keputusan: kandidat turunkan tingkat ke model ringan/non-berpikir setelah uji mutu (tugas ringan, 87% token keluar habis untuk berpikir)

## Agent: tiket → kode → PR
- Tahap ④ · sedang/kuat (+ tool calling) · diatur di `opencode.jsonc` `model` + secret `MODEL_API_KEY`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Batas token/run: `timeout-minutes` = 20 (langkah agent; 30 seluruh job)
- ✏️ Bukti: H3S2: token agent PR #20 (PPK-20): masuk 23.941 + cache 97.920, keluar 1.539 (berpikir 168 = 11%), 9 langkah, biaya $0.0048 · lulus CI 5/5 & merge tanpa rework
- ✏️ Keputusan: pertahankan sementara (tool calling stabil & PR lulus CI); evaluasi biaya setelah angka H3S2 terkumpul

## AI review: diff → saran
- Tahap ⑤ · sedang · diatur di variabel `AI_REVIEW_MODEL`, `AI_REVIEW_BASE_URL`, `AI_REVIEW_PARAM`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Batas token/run: `MAX_TOKENS` = 16000 (`timeout-minutes` = 8)
- ✏️ Bukti: footer PR #19: masuk 1863, keluar 2868 (berpikir 2384 = 83%) · mutu: menemukan bug panic `index out of range` saat store kosong + test kasus kosong yang hilang (saran: revisi)
- ✏️ Keputusan: pertahankan (mutu tinggi, menangkap bug kritis sebelum merge; kurangi reasoning hanya jika diuji mutunya dulu)

## Spec / desain (agent IDE, Hari 1)
- Tahap ③ · kuat · Kiro / Antigravity · batas = kredit, tidak terukur per token
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Keputusan: pertahankan untuk tahap desain/spec & tugas kompleks yang butuh konteks luas; tidak untuk tugas rutin CI

## Aturan eskalasi
- Mulai dari tingkat terendah yang lolos; naik satu tingkat bila gagal 2× berturut-turut (CI merah / ditolak reviewer).
- Turun tingkat bila N PR berturut-turut lolos tanpa rework dan biaya > ambang.
- Kurangi berpikir (`reasoning_effort`) **hanya** setelah mutu dibandingkan (contoh trainer: keluaran −53%, putusan review berubah).
- Model baru untuk agent wajib lolos uji tool calling (contoh trainer: 4 model gateway gagal).
- ✏️ Aturan tim Anda: setiap perubahan model/parameter (`reasoning_effort`) wajib melalui uji banding mutu dulu (triage ≥ 3–14 kasus uji, agent wajib lolos uji tool calling, AI review wajib tetap menangkap bug kritis).
