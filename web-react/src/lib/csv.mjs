// Membuat isi CSV (RFC 4180) dari daftar riwayat rekomendasi.
// Dipisah dari App.jsx agar bisa dites dengan node --test.

const HEADER = [
  "ID",
  "Nama Petani",
  "Komoditas",
  "Luas Lahan (ha)",
  "Hara N",
  "Hara P",
  "Hara K",
  "Urea (kg)",
  "SP-36 (kg)",
  "KCl (kg)",
  "Karung Urea",
  "Karung SP-36",
  "Karung KCl",
];

export const NAMA_FILE_CSV = "riwayat-rekomendasi.csv";

function sel(nilai) {
  const teks = String(nilai ?? "");
  if (/[",\r\n]/.test(teks)) {
    return `"${teks.replaceAll('"', '""')}"`;
  }
  return teks;
}

export function keCsv(daftar) {
  const baris = [HEADER.join(",")];
  for (const r of daftar) {
    const hara = r.hara_tanah ?? {};
    const dosis = r.dosis ?? {};
    const karung = r.karung ?? {};
    baris.push(
      [
        r.id,
        r.nama_petani,
        r.komoditas,
        r.luas_ha,
        hara.n,
        hara.p,
        hara.k,
        dosis.urea_kg,
        dosis.sp36_kg,
        dosis.kcl_kg,
        karung.urea,
        karung.sp36,
        karung.kcl,
      ]
        .map(sel)
        .join(","),
    );
  }
  return baris.join("\r\n");
}
