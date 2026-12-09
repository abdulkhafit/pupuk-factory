// Filter riwayat rekomendasi berdasarkan komoditas.
// Dipisah dari App.jsx agar bisa dites dengan node --test.

export const SEMUA_FILTER = "Semua";

export const PILIHAN_FILTER = [SEMUA_FILTER, "padi", "jagung", "kedelai", "singkong"];

export function filterRiwayat(daftar, pilihan) {
  const target = String(pilihan ?? "").trim().toLowerCase();
  if (!target || target === SEMUA_FILTER.toLowerCase()) {
    return daftar;
  }
  return daftar.filter((r) => String(r.komoditas ?? "").trim().toLowerCase() === target);
}
