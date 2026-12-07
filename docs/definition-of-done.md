# Definition of Done (DoD) — PR Buatan Agent

Sebuah PR buatan agent dianggap **selesai** hanya jika seluruh syarat di bawah ini terpenuhi (dapat dicek **Ya/Tidak**):

## Lingkup & Branch
- [ ] PR hanya mengerjakan **satu tiket** di branch `<ID-TIKET>-<deskripsi-singkat>` (tidak push langsung ke `main`).
- [ ] Diff hanya memuat file yang dibutuhkan tiket; tidak ada perubahan kosmetik atau refactor di luar lingkup.
- [ ] Tidak ada perubahan pada `.github/`, `AGENTS.md`, `opencode.jsonc`, `.kiro/steering/`, dan `docs/checklist-review.md`.
- [ ] Tidak ada dependency baru yang ditambahkan di `api-go/go.mod` maupun `web-react/package.json` kecuali diminta eksplisit di tiket.

## Validasi & Perilaku Aplikasi
- [ ] Semua kriteria penerimaan tiket terpenuhi tanpa menambah aturan baru yang tidak diminta tiket.
- [ ] Jika tiket menyangkut input form, validasi ada di backend (`api-go`) **dan** frontend (`web-react/src/lib/validasi.mjs`) dengan backend sebagai sumber kebenaran (`docs/adr/0002-validasi-di-backend.md`).
- [ ] Input pengguna yang salah menghasilkan HTTP `400` (bukan panic/`500`) dengan body JSON `{"error": "pesan"}` berbahasa Indonesia; data tidak ditemukan menghasilkan `404`.
- [ ] Tidak ada secret, token, atau API key di kode, test, log, maupun deskripsi PR.
- [ ] Data pribadi petani (`nama_petani`) tidak ditulis ke log.

## Test & Build Wajib (`AGENTS.md`)
- [ ] Test untuk perilaku baru atau bug ditulis lebih dulu dan dibuktikan **GAGAL** sebelum perubahan kode, lalu **LULUS** setelah perbaikan.
- [ ] Tidak ada test lama yang diubah sekadar agar lulus (jika test lama memang salah, alasannya tertulis jelas di deskripsi PR).
- [ ] `cd api-go && gofmt -l .` menghasilkan output kosong.
- [ ] `cd api-go && go vet ./...` keluar dengan status `0`.
- [ ] `cd api-go && go test ./...` keluar dengan status `0`.
- [ ] `cd web-react && npm test` keluar dengan status `0`.
- [ ] `cd web-react && npm run lint` dan `cd web-react && npm run build` keluar dengan status `0`.

## Deskripsi PR & Review
- [ ] Deskripsi PR mengisi lengkap seluruh bagian `.github/pull_request_template.md` (*Tiket*, *Apa yang berubah*, *Kenapa*, *Cara menguji*, *Dibuat oleh*, *Checklist reviewer*).
- [ ] Bagian *Dibuat oleh* mencantumkan semua agent yang terlibat dan nama reviewer manusia.
- [ ] Seluruh pertanyaan di `docs/checklist-review.md` dijawab **Ya** oleh reviewer manusia.
