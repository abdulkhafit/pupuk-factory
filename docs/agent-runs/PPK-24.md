# Run agent untuk PPK-24

Mode dummy: pipa CI → branch → commit → PR berhasil. Ganti AGENT_MODE ke openai untuk agent sungguhan.

# PPK-24: [Fitur] Tabel riwayat rekomendasi responsif di layar kecil

## Laporan asli (Slack)
> Judul: [Fitur] Perbaiki tampilan tabel riwayat rekomendasi agar responsif di layar kecil
> Konteks
> Saat dibuka di layar sempit (&lt; 768px), tabel riwayat rekomendasi di `web-react/src/App.jsx` melebar keluar layar dan tombol export CSV terpotong.
> Kriteria penerimaan
> • [ ] Tabel riwayat rekomendasi dibungkus container scrollable horizontal (`overflow-x: auto`) pada layar &lt; 768px sehingga halaman tidak scroll menyamping.
> • [ ] Tombol “Export CSV” tetap terlihat utuh dan sejajar dengan judul bagian riwayat.
> • [ ] Logika pengolahan data tetap di `web-react/src/lib/*.mjs` (`App.jsx` tetap tipis), tanpa menambah library/dependency baru di `package.json`.
> • [ ] `npm test`, `npm run lint`, dan `npm run build` di `web-react/` semuanya lulus tanpa error.
> Judul: [Fitur] Perbaiki tampilan tabel riwayat rekomendasi agar responsif di layar kecil
> Konteks
> Saat dibuka di layar sempit (< 768px), tabel riwayat rekomendasi di
> web-react/src/App.jsx
> melebar keluar layar dan tombol export CSV terpotong.
> Kriteria penerimaan
> [ ] Tabel riwayat rekomendasi dibungkus container scrollable horizontal (
> overflow-x: auto
> ) pada layar < 768px sehingga halaman tidak scroll menyamping.
> [ ] Tombol “Export CSV” tetap terlihat utuh dan sejajar dengan judul bagian riwayat.
> [ ] Logika pengolahan data tetap di
> web-react/src/lib/*.mjs
> (
> App.jsx
> tetap tipis), tanpa menambah library/dependency baru di
> package.json
> .
> [ ]
> npm test
> ,
> npm run lint
> , dan
> npm run build
> di
> web-react/
> semuanya lulus tanpa error.

Pelapor: Slack user U0CQ28A4TV2

## Kriteria penerimaan
- [ ] Pada viewport 375px (<768px), tabel riwayat rekomendasi dibungkus container dengan `overflow-x: auto` sehingga halaman tidak scroll menyamping.
- [ ] Jika tabel lebih lebar dari viewport 375px, area tabel yang meluap ditangani oleh scroll horizontal container, bukan scroll horizontal halaman.
- [ ] Pada viewport 375px, tombol “Export CSV” tetap terlihat utuh dan sejajar dengan judul bagian riwayat.
- [ ] Pada viewport 1024px (>=768px), tabel riwayat dan tombol “Export CSV” tetap tampil normal tanpa regresi tata letak.
- [ ] `npm test`, `npm run lint`, dan `npm run build` di `web-react/` lulus tanpa error, tanpa menambah dependency baru di `package.json`.

_Area: web-react. Dibuat oleh triage agent (llm). Periksa sebelum dikerjakan._
