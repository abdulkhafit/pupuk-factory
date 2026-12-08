import { test } from "node:test";
import assert from "node:assert/strict";
import { keCsv } from "./csv.mjs";

const HEADER =
  "ID,Nama Petani,Komoditas,Luas Lahan (ha),Hara N,Hara P,Hara K,Urea (kg),SP-36 (kg),KCl (kg),Karung Urea,Karung SP-36,Karung KCl";

const contoh = {
  id: 1,
  nama_petani: "Pak Tani",
  komoditas: "padi",
  luas_ha: 1.5,
  hara_tanah: { n: "rendah", p: "sedang", k: "tinggi" },
  dosis: { urea_kg: 469, sp36_kg: 150, kcl_kg: 84 },
  karung: { urea: 10, sp36: 3, kcl: 2 },
};

test("daftar kosong hanya berisi header", () => {
  assert.equal(keCsv([]), HEADER);
});

test("satu rekomendasi menjadi satu baris CSV", () => {
  assert.equal(
    keCsv([contoh]),
    `${HEADER}\r\n1,Pak Tani,padi,1.5,rendah,sedang,tinggi,469,150,84,10,3,2`,
  );
});

test("koma, tanda kutip, dan baris baru di nama petani dikutip", () => {
  const nama = 'Pak "Tani", Sawah\nBlok B';
  const baris = keCsv([{ ...contoh, nama_petani: nama }]).split("\r\n")[1];
  assert.equal(
    baris,
    '1,"Pak ""Tani"", Sawah\nBlok B",padi,1.5,rendah,sedang,tinggi,469,150,84,10,3,2',
  );
});

test("data tidak lengkap ditulis sebagai sel kosong", () => {
  const baris = keCsv([{ id: 2 }]).split("\r\n")[1];
  assert.equal(baris, "2,,,,,,,,,,,,");
});
