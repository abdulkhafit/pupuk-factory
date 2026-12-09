// Filter riwayat rekomendasi berdasarkan komoditas.
// Dipisah dari App.jsx agar bisa dites dengan node --test.

export const SEMUA_FILTER = "Semua";

export const PILIHAN_FILTER = [SEMUA_FILTER, "padi", "jagung", "kedelai", "singkong"];

export function filterRiwayat(daftar, pilihan) {
  if (pilihan === SEMUA_FILTER) {
    return daftar;
  }
  return daftar.filter((r) => r.komoditas === pilihan);
}
