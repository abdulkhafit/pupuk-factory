# Checklist Review — PR Buatan Agent

> **Aturan review:** Setiap pertanyaan dijawab **Ya** atau **Tidak**. **Satu jawaban "Tidak" = minta revisi** sebelum PR di-approve/merge.

## 1. Kesesuaian
- [ ] Apakah PR ini hanya mengerjakan satu tiket pada branch `<ID-TIKET>-<deskripsi-singkat>`?
- [ ] Apakah semua kriteria penerimaan tiket terpenuhi tanpa menambah aturan di luar kriteria?
- [ ] Apakah setiap file di diff memang dibutuhkan tiket (tidak ada perubahan di luar lingkup)?
- [ ] Apakah diff **tidak** menyentuh `.github/`, `AGENTS.md`, `opencode.jsonc`, `.kiro/steering/`, dan `docs/checklist-review.md`?
- [ ] Jika menyentuh input form, apakah validasi ada di backend (`api-go`) **dan** frontend (`web-react/src/lib/validasi.mjs`) dengan pesan error yang sama?
- [ ] Apakah seluruh bagian `.github/pull_request_template.md` (*Tiket*, *Apa yang berubah*, *Kenapa*, *Cara menguji*, *Dibuat oleh*, *Checklist reviewer*) terisi lengkap dan sesuai diff?

## 2. Test
- [ ] Apakah ada test baru untuk perilaku/bug di tiket (table-driven berbahasa Indonesia untuk Go; `node --test` di `web-react/src/lib/*.test.mjs` untuk frontend)?
- [ ] Apakah ada bukti bahwa test baru **GAGAL** sebelum perbaikan dan **LULUS** setelah perbaikan?
- [ ] Apakah semua test lama tetap utuh tanpa diubah sekadar agar lulus (atau ada penjelasan tertulis di deskripsi PR jika test lama memang salah)?
- [ ] Apakah seluruh perintah wajib (`gofmt -l .`, `go vet ./...`, `go test ./...`, `npm test`, `npm run lint`, `npm run build`) lulus di lokal dan CI?

## 3. Keamanan & Data
- [ ] Apakah diff bebas dari secret, token, password, atau API key (di kode, test, log, dan deskripsi PR)?
- [ ] Apakah data pribadi petani (`nama_petani`) **tidak** ditulis ke log?
- [ ] Apakah input pengguna yang salah ditangani dengan HTTP `400` + `{"error": "pesan"}` (bukan `panic` atau `500`), dan data tidak ditemukan dengan `404`?
- [ ] Apakah tidak ada dependency baru di `go.mod` atau `package.json` yang tidak disebut di tiket?

## 4. Kualitas
- [ ] Apakah pesan error untuk pengguna berbahasa Indonesia yang jelas dan memakai format JSON `{"error": "pesan"}`?
- [ ] Apakah kode Go sudah terformat rapi (`gofmt -l .` kosong) dan mengembalikan `error` (bukan `panic`) untuk kesalahan input?
- [ ] Apakah logika frontend diletakkan di `web-react/src/lib/*.mjs` sehingga `web-react/src/App.jsx` tetap tipis?
- [ ] Apakah perubahan tetap mematuhi ADR di `docs/adr/` (monorepo dan backend sebagai sumber kebenaran validasi)?

## 5. Catatan Rework
Isi bagian ini setiap kali ada jawaban **Tidak** agar revisi terukur dan tidak berulang:
- **Butir yang gagal (nomor/bagian):**
- **File & baris terkait:**
- **Perbaikan spesifik yang diminta:**
- **Apakah pola kegagalan ini perlu dicatat ke `AGENTS.md` atau `.kiro/steering/` (oleh manusia)?** Ya / Tidak
