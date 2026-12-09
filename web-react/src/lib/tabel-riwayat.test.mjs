import { test } from "node:test";
import assert from "node:assert/strict";
import {
  GAYA_HEADER_RIWAYAT,
  GAYA_TABEL_RIWAYAT,
  GAYA_TOMBOL_EKSPOR,
  GAYA_WADAH_RIWAYAT,
} from "./tabel-riwayat.mjs";

test("wadah riwayat menggulir menyamping agar halaman tidak ikut bergeser", () => {
  assert.equal(GAYA_WADAH_RIWAYAT.overflowX, "auto");
  assert.equal(GAYA_WADAH_RIWAYAT.maxWidth, "100%");
});

test("header riwayat menyejajarkan judul dan tombol Export", () => {
  assert.equal(GAYA_HEADER_RIWAYAT.display, "flex");
  assert.equal(GAYA_HEADER_RIWAYAT.alignItems, "center");
  assert.equal(GAYA_HEADER_RIWAYAT.justifyContent, "space-between");
  assert.equal(GAYA_HEADER_RIWAYAT.flexWrap, "wrap");
});

test("tombol Export tidak menyusut sehingga tetap utuh", () => {
  assert.equal(GAYA_TOMBOL_EKSPOR.flexShrink, 0);
  assert.equal(GAYA_TOMBOL_EKSPOR.whiteSpace, "nowrap");
});

test("tabel riwayat lebih lebar dari viewport 375px agar meluap ke wadah", () => {
  assert.ok(GAYA_TABEL_RIWAYAT.minWidth > 375);
  assert.equal(GAYA_TABEL_RIWAYAT.width, "100%");
});
