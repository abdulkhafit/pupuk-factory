# Draft Blueprint Software Factory (contoh terisi)

Status: **draft** (contoh kunci). Kolom "Sekarang di tim Anda" berisi **contoh tim fiktif**; tim Anda menulis kondisinya sendiri.

**Apa ini:** rancangan bagaimana **alur blueprint** di bawah akan dipakai di **tim kerja Anda di kantor**, bukan untuk kelas. Untuk tiap tahap: cara kerja tim **sekarang**, rencana **target** (alur yang dirakit di latihan sebagai contoh), **siapa** yang bertanggung jawab, dan **di mana manusia wajib memutuskan**.

```
① Intake → ② Triage → ③ Spec → ④ Implement → ⑤ Verify → ⑥ Review ✋ → ⑦ Merge & deploy ✋ → ⑧ Monitor → (kembali ke ①)
```

| Tahap | Alat di latihan | Sekarang di tim Anda | Target di tim Anda | Pemilik (peran) | Gate ✋ |
|---|---|---|---|---|---|
| ① Intake: laporan masuk | Slack `#bug-report` | Laporan lewat WhatsApp/email ke developer tertentu; sering tanpa langkah reproduksi | Satu channel laporan + format (apa dilakukan, apa terjadi, apa diharapkan); hanya anggota tim boleh melapor | Tech lead squad | — |
| ② Triage: laporan → tiket | bot `triage/` + model AI → Linear | Tech lead membaca dan membuat tiket manual (kadang lupa) | Bot di server internal (bukan laptop), model lewat AI gateway kantor; kode memeriksa jawaban model | Platform/DevEx | Kriteria kurang → manusia melengkapi tiket |
| ③ Spec: apa yang benar | kriteria di tiket · Kiro spec · AGENTS.md, steering, ADR | Kebutuhan dijelaskan lisan; tidak ada aturan repo tertulis | Bug: kriteria 2 sisi (gagal + berhasil); fitur besar: spec wajib; AGENTS.md di tiap repo | Developer + product owner | G1: tiket punya kriteria yang bisa dites |
| ④ Implement: tiket → kode | agent OpenCode di GitHub Actions (`agent.yml`) | Developer menulis kode sendiri (kadang dibantu Copilot) | Tiket berlabel siap-agent dikerjakan agent di CI, izin minimum, tidak boleh mengubah file aturan | Developer | — |
| ⑤ Verify: cek otomatis | `ci.yml` (build, test, SAST) + `ai-review.yml` | Test dijalankan manual di laptop, tidak selalu | CI wajib hijau sebelum review; + coverage minimum, uji keamanan di staging | Platform/DevEx | Gate otomatis: CI hijau |
| ⑥ Review: keputusan | PR GitHub + `docs/checklist-review.md` | Review informal, tanpa checklist | Review dengan checklist + Definition of Done; komentar AI = saran, bukan keputusan | Reviewer squad | **G2: approve manusia** |
| ⑦ Merge & deploy | `gh pr merge` (sesudah merge: jalur rilis tim) | Merge oleh siapa saja, deploy manual ke server | Branch protection + CODEOWNERS; sesudah merge ikut jalur rilis tim yang sudah ada, produksi tetap ✋ | Tech lead | G3: approval rilis |
| ⑧ Monitor: error produksi | Sentry → Slack → kembali ke ② | Error diketahui dari keluhan pengguna | Alert error baru → tiket otomatis; tautan error ↔ tiket otomatis, alert ganda digabung | On-call squad | Tautkan error ↔ tiket sebelum merge |

## Lapisan lintas-tahap (diisi di Hari 3)
- **Model & biaya:** dua model (triage murah, agent/review lebih kuat); target: routing + budget per squad di gateway → `hari3/`.
- **Governance:** izin minimum per token (Slack 2 scope, Linear 1 team, PAT 1 repo), secret tidak di chat/log → `hari3/kebijakan-guardrail.md`.
- **Metrik:** PR agent, rework, biaya per merged PR → `hari3/metrik.mjs`.
