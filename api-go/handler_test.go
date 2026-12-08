package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func kirim(t *testing.T, h http.Handler, method, path, body string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(method, path, strings.NewReader(body))
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	return rec
}

func TestHealth(t *testing.T) {
	rec := kirim(t, NewRouter(NewStore()), http.MethodGet, "/health", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
}

func TestBuatRekomendasi(t *testing.T) {
	h := NewRouter(NewStore())
	body := `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":2,"hara_tanah":{"n":"rendah","p":"sedang","k":"tinggi"}}`
	rec := kirim(t, h, http.MethodPost, "/rekomendasi", body)
	if rec.Code != http.StatusCreated {
		t.Fatalf("status = %d, ingin 201; body %s", rec.Code, rec.Body)
	}
	var r Rekomendasi
	if err := json.NewDecoder(rec.Body).Decode(&r); err != nil {
		t.Fatal(err)
	}
	ingin := Dosis{UreaKg: 625, SP36Kg: 200, KClKg: 113}
	if r.ID != 1 || r.Dosis != ingin {
		t.Errorf("hasil = id %d dosis %+v, ingin id 1 dosis %+v", r.ID, r.Dosis, ingin)
	}
	if r.Karung != (Karung{Urea: 13, SP36: 4, KCl: 3}) {
		t.Errorf("karung = %+v", r.Karung)
	}
}

func TestBuatRekomendasiDitolak(t *testing.T) {
	kasus := []struct {
		nama  string
		body  string
		pesan string
	}{
		{"bukan JSON", `halo`, "body harus JSON"},
		{"tanpa nama_petani", `{"komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Nama petani wajib diisi"},
		{"nama_petani kosong", `{"nama_petani":"","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Nama petani wajib diisi"},
		{"nama_petani hanya spasi", `{"nama_petani":"   ","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Nama petani wajib diisi"},
		{"komoditas tidak dikenal", `{"nama_petani":"Pak Tani","komoditas":"tebu","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Komoditas harus padi, jagung, atau kedelai"},
		{"hara salah", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"x","p":"sedang","k":"sedang"}}`, "Hara tanah N, P, dan K harus rendah, sedang, atau tinggi"},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", k.body)
			if rec.Code != http.StatusBadRequest {
				t.Fatalf("status = %d, ingin 400", rec.Code)
			}
			var e map[string]string
			_ = json.NewDecoder(rec.Body).Decode(&e)
			if e["error"] != k.pesan {
				t.Errorf("error = %q, ingin %q", e["error"], k.pesan)
			}
		})
	}
}

func TestLuasLahanHarusLebihDariNol(t *testing.T) {
	kasus := []struct {
		nama   string
		body   string
		status int
		pesan  string
	}{
		{"luas 0", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":0,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusBadRequest, "Luas lahan harus lebih dari 0"},
		{"luas negatif", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":-2,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusBadRequest, "Luas lahan harus lebih dari 0"},
		{"luas 1.5 valid", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1.5,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusCreated, ""},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", k.body)
			if rec.Code != k.status {
				t.Fatalf("status = %d, ingin %d; body %s", rec.Code, k.status, rec.Body)
			}
			if k.pesan != "" {
				var e map[string]string
				_ = json.NewDecoder(rec.Body).Decode(&e)
				if e["error"] != k.pesan {
					t.Errorf("error = %q, ingin %q", e["error"], k.pesan)
				}
			}
		})
	}
}

func TestLuasLahanHarusPositif(t *testing.T) {
	kasus := []struct {
		nama  string
		luas  string
		ingin int
	}{
		{"luas nol ditolak", "0", http.StatusBadRequest},
		{"luas negatif ditolak", "-2", http.StatusBadRequest},
		{"luas desimal positif diterima", "1.5", http.StatusCreated},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			body := `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":` + k.luas + `,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`
			rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", body)
			if rec.Code != k.ingin {
				t.Fatalf("status = %d, ingin %d; body %s", rec.Code, k.ingin, rec.Body)
			}
			if k.ingin == http.StatusBadRequest && !strings.Contains(rec.Body.String(), "Luas lahan harus lebih dari 0") {
				t.Errorf("pesan error = %s", rec.Body)
			}
		})
	}
}

func TestAmbilRekomendasi(t *testing.T) {
	h := NewRouter(NewStore())
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Bu Sari","komoditas":"jagung","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)

	rec := kirim(t, h, http.MethodGet, "/rekomendasi/1", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
	if rec := kirim(t, h, http.MethodGet, "/rekomendasi/abc", ""); rec.Code != http.StatusBadRequest {
		t.Errorf("id bukan angka: status = %d, ingin 400", rec.Code)
	}
	if rec := kirim(t, h, http.MethodGet, "/rekomendasi", ""); rec.Code != http.StatusOK {
		t.Errorf("daftar: status = %d, ingin 200", rec.Code)
	}
}

func TestAmbilRekomendasiTidakDitemukan(t *testing.T) {
	kasus := []struct {
		nama string
		id   string
	}{
		{"id tidak ada", "99"},
		{"id nol", "0"},
		{"id negatif", "-1"},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			h := NewRouter(NewStore())
			kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Bu Sari","komoditas":"jagung","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)

			rec := kirim(t, h, http.MethodGet, "/rekomendasi/"+k.id, "")
			if rec.Code != http.StatusNotFound {
				t.Fatalf("status = %d, ingin 404; body %s", rec.Code, rec.Body)
			}
			var e map[string]string
			_ = json.NewDecoder(rec.Body).Decode(&e)
			if e["error"] != "Rekomendasi tidak ditemukan" {
				t.Errorf("error = %q, ingin %q", e["error"], "Rekomendasi tidak ditemukan")
			}
		})
	}
}

func TestRingkasan(t *testing.T) {
	h := NewRouter(NewStore())
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Pak Tani","komoditas":"jagung","luas_ha":1.5,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)

	rec := kirim(t, h, http.MethodGet, "/ringkasan", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
	var r Ringkasan
	_ = json.NewDecoder(rec.Body).Decode(&r)
	ingin := Ringkasan{JumlahRekomendasi: 2, TotalLuasHa: 2.5, TotalUreaKg: 700, RataRataUreaKg: 350}
	if r != ingin {
		t.Errorf("ringkasan = %+v, ingin %+v", r, ingin)
	}
}

func TestRingkasanTanpaData(t *testing.T) {
	h := NewRouter(NewStore())

	rec := kirim(t, h, http.MethodGet, "/ringkasan", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200; body %s", rec.Code, rec.Body)
	}
	var r Ringkasan
	if err := json.NewDecoder(rec.Body).Decode(&r); err != nil {
		t.Fatalf("body bukan JSON ringkasan: %v; body %s", err, rec.Body)
	}
	ingin := Ringkasan{}
	if r != ingin {
		t.Errorf("ringkasan = %+v, ingin %+v", r, ingin)
	}
}

func TestNamaPetaniWajib(t *testing.T) {
	kasus := []struct {
		nama   string
		body   string
		status int
		pesan  string
	}{
		{"tanpa field nama_petani", `{"komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusBadRequest, "Nama petani wajib diisi"},
		{"nama_petani kosong", `{"nama_petani":"","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusBadRequest, "Nama petani wajib diisi"},
		{"nama_petani hanya spasi", `{"nama_petani":"   ","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusBadRequest, "Nama petani wajib diisi"},
		{"nama_petani valid", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, http.StatusCreated, ""},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", k.body)
			if rec.Code != k.status {
				t.Fatalf("status = %d, ingin %d", rec.Code, k.status)
			}
			if k.pesan != "" {
				var e map[string]string
				_ = json.NewDecoder(rec.Body).Decode(&e)
				if e["error"] != k.pesan {
					t.Errorf("error = %q, ingin %q", e["error"], k.pesan)
				}
			}
		})
	}
}
