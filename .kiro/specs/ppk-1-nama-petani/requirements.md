# Requirements: PPK-1 · Nama petani wajib diisi

## Pendahuluan
Saat ini `POST /rekomendasi` menerima permintaan tanpa nama petani, sehingga riwayat berisi `"(tanpa nama)"`.

## Requirements
1. **REQ-1 (API — Menolak `nama_petani` tidak ada, kosong, atau hanya spasi)**  
   **KETIKA** permintaan `POST /rekomendasi` dikirim tanpa field `nama_petani`, dengan nilai `""`, atau dengan nilai yang hanya berisi spasi, **MAKA** sistem **HARUS** mengembalikan status `400` dengan body `{"error": "Nama petani wajib diisi"}`.
2. **REQ-2 (API — Menerima `nama_petani` terisi dan data lain valid)**  
   **KETIKA** permintaan `POST /rekomendasi` dikirim dengan field `nama_petani` terisi (mis. `"Pak Tani"`) dan data lain valid, **MAKA** sistem **HARUS** tetap mengembalikan status `201`.
3. **REQ-3 (Form Web — Menolak nama kosong sebelum mengirim)**  
   **KETIKA** pengguna mencoba mengirim form web dengan `nama_petani` kosong (`""` atau hanya spasi), **MAKA** sistem **HARUS** menolak pengiriman sebelum mengirim permintaan ke `POST /rekomendasi` dan menampilkan pesan `"Nama petani wajib diisi"`.

## Out of Scope (Di luar lingkup)
1. Aturan tambahan nama petani seperti batas panjang, karakter yang diizinkan, huruf besar/kecil, dan keunikan.
2. Validasi `komoditas`, `luas_ha`, dan `hara_tanah` tidak berubah.
3. Endpoint lain tidak berubah.
4. Data lama `"(tanpa nama)"` tidak diubah.
5. Tata letak form, posisi pesan, dan validasi real-time tidak termasuk.
