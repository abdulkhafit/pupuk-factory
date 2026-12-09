import { useEffect, useState } from "react";
import { KOMODITAS, TINGKAT_HARA, validasiForm } from "./lib/validasi.mjs";
import { bacaAngka } from "./lib/angka.mjs";
import { keCsv, NAMA_FILE_CSV } from "./lib/csv.mjs";
import {
  GAYA_HEADER_RIWAYAT,
  GAYA_TABEL_RIWAYAT,
  GAYA_TOMBOL_EKSPOR,
  GAYA_WADAH_RIWAYAT,
} from "./lib/tabel-riwayat.mjs";
import { PILIHAN_FILTER, SEMUA_FILTER, filterRiwayat } from "./lib/filter-riwayat.mjs";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";
const FORM_KOSONG = { nama_petani: "", komoditas: "padi", luas_ha: "", hara_tanah: { n: "sedang", p: "sedang", k: "sedang" } };

export default function App() {
  const [form, setForm] = useState(FORM_KOSONG);
  const [pesan, setPesan] = useState("");
  const [daftar, setDaftar] = useState([]);
  const [filterKomoditas, setFilterKomoditas] = useState(SEMUA_FILTER);

  async function muat() {
    try {
      const res = await fetch(`${API}/rekomendasi`);
      setDaftar(await res.json());
    } catch {
      setPesan("API tidak bisa dihubungi. Pastikan api-go berjalan.");
    }
  }

  useEffect(() => {
    muat();
  }, []);

  async function kirim(e) {
    e.preventDefault();
    const galat = validasiForm(form);
    if (galat) {
      setPesan(galat);
      return;
    }
    const res = await fetch(`${API}/rekomendasi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, luas_ha: bacaAngka(form.luas_ha) }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPesan(`Gagal: ${data.error}`);
      return;
    }
    const { urea, sp36, kcl } = data.karung;
    setPesan(`Rekomendasi #${data.id}: Urea ${urea} karung, SP-36 ${sp36} karung, KCl ${kcl} karung`);
    setForm(FORM_KOSONG);
    muat();
  }

  const ubah = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const ubahHara = (k) => (e) => setForm({ ...form, hara_tanah: { ...form.hara_tanah, [k]: e.target.value } });

  const daftarTampil = filterRiwayat(daftar, filterKomoditas);

  function eksporCsv() {
    const blob = new Blob([keCsv(daftarTampil)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = NAMA_FILE_CSV;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main>
      <h1>Rekomendasi Dosis Pupuk</h1>
      <p style={{ color: "#a00" }}>Angka dosis FIKTIF untuk latihan, bukan rekomendasi agronomi resmi.</p>
      <form onSubmit={kirim} style={{ display: "grid", gap: 8 }}>
        <input placeholder="Nama petani" value={form.nama_petani} onChange={ubah("nama_petani")} />
        <select value={form.komoditas} onChange={ubah("komoditas")}>
          {KOMODITAS.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <input placeholder="Luas lahan (ha)" inputMode="decimal" value={form.luas_ha} onChange={ubah("luas_ha")} />
        {["n", "p", "k"].map((unsur) => (
          <label key={unsur}>
            Hara {unsur.toUpperCase()}{" "}
            <select value={form.hara_tanah[unsur]} onChange={ubahHara(unsur)}>
              {TINGKAT_HARA.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        ))}
        <button type="submit">Hitung rekomendasi</button>
      </form>
      {pesan && <p>{pesan}</p>}
      <div style={GAYA_HEADER_RIWAYAT}>
        <h2 style={{ margin: 0 }}>Riwayat</h2>
        <label>
          Filter komoditas{" "}
          <select value={filterKomoditas} onChange={(e) => setFilterKomoditas(e.target.value)}>
            {PILIHAN_FILTER.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <button type="button" onClick={eksporCsv} disabled={daftarTampil.length === 0} style={GAYA_TOMBOL_EKSPOR}>
          Export riwayat ke CSV
        </button>
      </div>
      <div style={GAYA_WADAH_RIWAYAT}>
        <table style={GAYA_TABEL_RIWAYAT}>
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>ID</th>
              <th style={{ textAlign: "left" }}>Nama</th>
              <th style={{ textAlign: "left" }}>Komoditas</th>
              <th style={{ textAlign: "right" }}>Luas (ha)</th>
              <th style={{ textAlign: "right" }}>Urea (kg)</th>
            </tr>
          </thead>
          <tbody>
            {daftarTampil.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: 16 }}>
                  {filterKomoditas === SEMUA_FILTER
                    ? "Belum ada rekomendasi."
                    : `Tidak ada rekomendasi dengan komoditas ${filterKomoditas}.`}
                </td>
              </tr>
            ) : (
              daftarTampil.map((r) => (
                <tr key={r.id}>
                  <td>#{r.id}</td>
                  <td>{r.nama_petani || "(tanpa nama)"}</td>
                  <td>{r.komoditas}</td>
                  <td style={{ textAlign: "right" }}>{r.luas_ha}</td>
                  <td style={{ textAlign: "right" }}>{r.dosis.urea_kg}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
