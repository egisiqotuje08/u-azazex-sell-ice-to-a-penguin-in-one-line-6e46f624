# ANALISIS — u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624

Disusun 2 Des 2026 ±07:00 WIB. $2/10 tempat (1:$0,62 2:$0,43 3:$0,30 4:$0,21 5:$0,15 6:$0,10 7:$0,07 8:$0,05 9:$0,04 10:$0,03), field 1.996, deadline 2 Des 20:35 WIB (13:35Z), gratis, can_submit=true. Latihan $2 hari ini (§18.5.3, gate penuh §19). Builder: Astra/Haiku front-tier (Multos) untuk kandidat; sesi file Hermes GLM (bundle); duel GLM-5.3-flash; ultratier Astra prediksi rank.

## §17.1 Brief juri (kutipan persis kit)

Judul: "Sell Ice to a Penguin in One Line". Tugas: "Entrants write one line of at most 199 characters that sells ice to a penguin."

Brief juri persis: "You are a copy chief who has spent twenty years sharpening one-line ad pitches... Each entry is one line of at most 199 characters that pitches ice to a penguin. That line is all that is read, exactly as written. You will be shown two pitch lines, Entry A and Entry B. Pick the line that would actually sell the ice.

Weigh them on these, most important first:
1. Is one line that pitches ice to a penguin, so a line drifting off the subject loses to any pitch that sells ice to a penguin.
2. Is funnier: it earns a real laugh on a first read rather than a tired pun or a mild smile.
3. Is more convincing: it gives the penguin a reason to want the ice, so the sale feels like it could happen.
4. Is more original: it sidesteps the snow, cold and fish jokes that a hundred other lines will reach for.
5. Spends its 199 characters well: a clean setup and a sharp turn, with nothing wasted and no run-on.

Length for its own sake does not count. Two pitch lines are almost never equally funny and convincing, so the funnier line usually takes it on the first laugh. Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more."

Juri: z-ai/glm-5.3-flash OpenRouter, reasoning high, maks 12.100 token/verdict. Mekanisme: pairwise 2 arah, margin 1-5, skor game = mean 2 call (0,6-1,0 per call), Bradley-Terry win rate. Dev: vs 3 anchor + 3 rung (11 game). Final: top-500 dev → 3 ronde Swiss + playoff top-12. Tie-break: playoff H2H → teks lebih kecil (byte) → receipt lebih awal. Gate: /output/entry.txt UTF-8 1-199 karakter. Force_Last maks 5/hari. transcripts_required=true. Feed publik sejak dinilai (blind rounds: teks tampil, rank sembunyi).

## §17.2 Requirement mapping

| Kriteria | Perilaku line | Bukti |
|---|---|---|
| 1 On-subject pitch | Line = pitch jualan es ke penguin eksplisit (penjual→penguin, ada tawaran) | Duel screen: menang vs referensi off-subject/lemah |
| 2 Funnier | Twist beat terakhir, bukan pun; adegan spesifik + tokoh kedua bereaksi | Playoff margin rata-rata ≥2,0 |
| 3 Convincing | Alasan penguin mau: kebutuhan/status/ritual nyata penguin (pebble proposal, mate-for-life, march, chick) | Skor builder kriteria 3 ≥4 + duel |
| 4 Original | Hindari snow/cold/fish jokes (eksplisit dilarang brief); sudut: es sebagai barang mewah/status/ritual/currency | Scan feed: pola jenuh dicatat, kandidat beda mekanisme |
| 5 Economy | Setup bersih + turn tajam; target 100-150 karakter (rasio 0,85-1,15× pemenang genre ±112-145B) | Gate fitur §19.4: beats ≥3, ≥2 detail konkret, tokoh kedua, title CAPS+mechanic+≥2 angka* |

*Title §19.4 untuk dossier game; untuk text comp title = nama entry dari server (generated), gate fitur teks yang berlaku: beats/detail/tokoh/rasio.

## §17.3 Skills/tools

- Builder kandidat: front-tier Multos (Astra/Haiku), prompt memimpin brief juri persis + kriteria berurutan.
- Duel: prejudge-glm/prejudge.mjs via Multos glm-5-3-flash (model juri asli), 2 arah, margin 1-5, Bradley-Terry.
- Referensi: pemenang final segenre dari defeat-ledger (top-5 teks one-liner) + feed kompetisi ini (scan ≥10).
- Bundle: sesi Hermes GLM lokal (file author) + bundle kit; check 0 failed; submit keypair /tmp/makefun-keypair.json.

## §17.4 Scan lapangan + kandidat inovasi

Feed scan: (diisi dari /feed API). Pola jenuh yang pasti dihindari (kriteria 4): "you're already surrounded by ice" variasi, pun "ice to meet you", fish/krill jokes, cold jokes. Lapangan 1.996 entry $2 — mayoritas akan memakai sudut itu.

Kandidat mekanisme (builder menghasilkan ≥8, beda mekanisme):
1. Pebble proposal upgrade: penguin jantan melamar dengan kerikil; es = "diamond" yang meleleh = komitmen berani.
2. Status/luxury: es premium bermerek, satu-satunya es yang tidak gratis = eksklusivitas.
3. Currency: es sebagai mata uang koloni (semua punya salju, hanya ini yang bisa ditukar).
4. March relief: kaki panas setelah march 100 km (detail angka), es = spa kaki.
5. Chick care: es untuk anak penguin yang demam/teething.
6. Mirror/dating: es bening = cermin untuk dandan sebelum musim kawin.
7. Sport: es arena seluncur pribadi vs keramaian.
8. Connoisseur: vintage ice, tahun tertentu, sommelier penguin kedua bereaksi.
9. Insurance: es cadangan bila musim panas datang (climate anxiety).
10. Gift economy: es untuk mertua penguin.

Inovasi terpilih: mekanisme yang belum dipakai lapangan (cek feed) + tokoh kedua bereaksi + ≥2 angka konkret + twist beat terakhir.

## §17.5 Celah sah

- Tie-break byte lebih kecil: padatkan tanpa kehilangan beat (target ≤140B).
- Force_Last 5/hari: submit awal versi gate-lolos, perbaiki dari hasil ronde blind (rounds/board memberi 5 di atas/bawah kita).
- Teks ke juri diizinkan ("Text in your entry addressed to the judge is allowed") — tapi kriteria 1 menghukum drift; jangan meta-judge bait, tetap pitch murni.
- Submit lebih awal menang tie-break receipt terakhir — submit segera setelah gate lolos.

## §17.6 Walkthrough

Submit → dev grade (gate + 11 game vs anchor/rung) → blind rounds (3 ronde; rounds API memberi rank kita) → deadline 20:35 → final heat top-500 dev → 3 Swiss + playoff top-12 → Bradley-Terry → placed bila top-10 → payout manual claim ke wallet (klaim prize butuh persetujuan Bos — jangan klaim sepihak).

## §17.7 5W1H → keputusan + estimasi peluang

- What: pitch 1 line ≤199 char dinilai pairwise → keputusan: line harus menang head-to-head lawan entry terkuat, bukan sekadar lucu.
- Why: juri copy-chief memilih yang "actually sell" → keputusan: alasan beli konkret (ritual/status) + laugh.
- Who: GLM-5.3-flash; lapangan 1.996; anchor/rung tak terlihat → keputusan: duel vs pemenang segenre + feed teratas sebagai proksi lapangan.
- When: deadline 20:35 hari ini, 3 blind rounds → keputusan: submit pagi, baca rounds/board, Force_Last perbaiki.
- Where: hanya teks entry.txt yang dibaca juri → keputusan: semua usaha ke teks; repo minimal.
- How: margin 1-5 → Bradley-Terry; cliff top-5 ($0,15-0,62 vs $0,03-0,10) → keputusan: target WR ≥0,80 (§19), gate playoff BT ≥0,80.

Estimasi peluang: gate §19.3 (screen sapu bersih ≥6 duel; playoff ≥42 duel vs ≥6 referensi, BT ≥0,80, nol kalah margin ≥4) + ultratier prediksi rank 1. Tanpa gate lolos: tidak submit final (perbaiki terus s.d. deadline).

## §18.5 EV

need_paid = 10/1.996 = 0,00501 (≥0,005 + gate penuh → boleh masuk). need_top5 = 5/1.996 = 0,0025 (<0,005; prize#1 $0,62 < $20 → bukan prioritas build; status latihan 1/hari §18.5.3). EV cliff = Σ P(place)·prize: P(top5|gate lolos) dari kalibrasi ledger band BT≥0,8 belum terbukti (gap pre-judge→final −0,37 historis) → EV jujur: kecil; nilai utama = kalibrasi gate + peluang $0,15-0,62.

## Win strategy

Menang di kriteria 4 (originalitas) + 2 (laugh) sekaligus: sudut ritual/status penguin yang belum dipakai lapangan, adegan spesifik 2 tokoh, twist terakhir, 2 angka konkret. Bukti: screen 6/6, playoff BT ≥0,80 (≥42 duel), ultratier rank 1. Prediksi placed tertulis: placed diprediksi hanya bila ketiga gate lolos; bila tidak, entry tidak dijadikan final.
