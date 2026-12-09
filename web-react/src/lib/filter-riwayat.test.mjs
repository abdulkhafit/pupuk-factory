import { test } from "node:test";
import assert from "node:assert/strict";
import { PILIHAN_FILTER, SEMUA_FILTER, filterRiwayat } from "./filter-riwayat.mjs";

const daftar = [
  { id: 1, komoditas: "padi" },
  { id: 2, komoditas: "jagung" },
  { id: 3, komoditas: "kedelai" },
  { id: 4, komoditas: "singkong" },
  { id: 5, komoditas: "jagung" },
];

test("pilihan Semua menampilkan semua data komoditas", () => {
  assert.equal(SEMUA_FILTER, "Semua");
  assert.ok(PILIHAN_FILTER.includes(SEMUA_FILTER));
  assert.deepEqual(
    filterRiwayat(daftar, SEMUA_FILTER).map((r) => r.id),
    [1, 2, 3, 4, 5],
  );
});

test("pilihan jagung hanya menampilkan data komoditas jagung", () => {
  assert.deepEqual(
    filterRiwayat(daftar, "jagung").map((r) => r.id),
    [2, 5],
  );
});

test("pilihan singkong saat tidak ada data singkong menghasilkan daftar kosong", () => {
  const tanpaSingkong = daftar.filter((r) => r.komoditas !== "singkong");
  assert.deepEqual(filterRiwayat(tanpaSingkong, "singkong"), []);
});

test("filter menormalisasi huruf besar/kecil dan spasi komoditas", () => {
  const campuran = [
    { id: 1, komoditas: "Jagung " },
    { id: 2, komoditas: "PADI" },
    { id: 3, komoditas: " jagung" },
  ];
  assert.deepEqual(
    filterRiwayat(campuran, "jagung").map((r) => r.id),
    [1, 3],
  );
});
