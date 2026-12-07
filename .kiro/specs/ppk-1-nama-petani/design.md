# Design: PPK-1 · Nama petani wajib diisi

## Ringkasan
Tambah satu pemeriksaan di awal `buatRekomendasi` (backend, sumber kebenaran) dan di awal `validasiForm` (frontend — **WAJIB** untuk form sesuai Requirement 2 dan `AGENTS.md` aturan 5, bukan opsional).
Pesan error **sama persis** di kedua tempat: `"Nama petani wajib diisi"`.

## File yang diubah
| File | Perubahan |
|---|---|
| `api-go/handler.go` | Di `buatRekomendasi`, setelah decode JSON: bila `strings.TrimSpace(in.NamaPetani) == ""` → `writeError(w, http.StatusBadRequest, "Nama petani wajib diisi")` lalu `return`. |
| `api-go/handler_test.go` | Test baru table-driven `TestNamaPetaniWajib`: body tanpa field `nama_petani`, `""`, dan `"   "` → `400` dengan `{"error": "Nama petani wajib diisi"}`; `"Pak Tani"` → `201`. |
| `web-react/src/lib/validasi.mjs` | Parameter `nama_petani`; pemeriksaan pertama (wajib untuk form): kosong atau hanya spasi → `"Nama petani wajib diisi"`. |
| `web-react/src/lib/validasi.test.mjs` | Test baru: `nama_petani` kosong (`undefined`, `""`) dan hanya spasi (`"   "`) ditolak dengan `"Nama petani wajib diisi"`. |

## Urutan validasi backend
JSON valid → **nama petani** → komoditas → hara (di `hitungDosis`). Nama dicek dulu karena paling murah dan paling jelas bagi pengguna.

## Keputusan
- Validasi frontend di `web-react/src/lib/validasi.mjs` **wajib** untuk form (Requirement 2, `AGENTS.md` aturan 5), bukan opsional; backend `api-go` tetap menjadi sumber kebenaran.
- Tidak membuat fungsi validasi baru di Go: satu kondisi cukup, sesuai lingkup tiket.
- Nama petani **tidak** ditulis ke log (data pribadi, `AGENTS.md` dan `.kiro/steering/product.md`).

## Strategi test
1. Tulis test terlebih dahulu di `api-go/handler_test.go` dan `web-react/src/lib/validasi.test.mjs`.
2. Jalankan test — harus **GAGAL** sebelum perbaikan (backend masih membalas `201`, bukan `400`):
   ```bash
   cd api-go && go test ./...
   cd web-react && npm test
   ```
3. Perbaiki kode di `api-go/handler.go` dan `web-react/src/lib/validasi.mjs`.
4. Jalankan kembali perintah test di atas sampai semua test baru lulus; seluruh test lama harus tetap lulus tanpa diubah.
