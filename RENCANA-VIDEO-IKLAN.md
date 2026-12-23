# Rencana video iklan 30 detik: Dinner Bill Splitter

Status: **selesai**. Video 30 detik ada di `video/out/iklan-bill-splitter.mp4`.

> **Soal nama:** kamu menyebutnya "Finance Tracker", tetapi aplikasi di repo ini bernama **Dinner bill splitter** (bagi tagihan makan dari foto struk). Rencana ini memakai nama dan fitur yang benar-benar ada di `index.html`.

## 1. Ringkasan

| Hal | Keputusan |
|---|---|
| Durasi | Tepat 30 detik = 900 frame, 30 fps |
| Format | 9:16 vertikal, 1080×1920 (Reels, TikTok, Status WhatsApp). **Sudah disetujui** |
| Suara | SFX saja. Tanpa suara orang, tanpa musik |
| Teks di video | Bahasa Indonesia, maksimal 5 kata per teks, tampil minimal 1 detik |
| Tampilan aplikasi | Tetap bahasa Inggris, sesuai aslinya |
| Alat | Remotion |
| Hasil akhir | `out/iklan-bill-splitter.mp4` (H.264) |

**Kenapa vertikal:** tampilan HP aplikasi ini mengisi layar dengan pas. Di layar lebar, isinya mengecil di tengah dan teksnya sulit dibaca.

**Ide cerita:** dibuka dengan pertanyaan "Siapa bayar berapa?", lalu satu tagihan makan malam diikuti dari foto struk sampai semua orang lunas.

## 2. Cara membuatnya

Tampilan aplikasi dibangun ulang di Remotion memakai HTML, CSS, warna, dan font asli dari `index.html`. Hasilnya tetap tajam saat di-zoom, dan setiap ketukan bisa disinkronkan dengan SFX per frame. Screenshot aplikasi asli dipakai sebagai pembanding supaya tampilannya tidak melenceng.

**Dari `/video-demo`, yang dipakai adalah aturan kerjanya:**

- Satu fokus per momen.
- Gerakan dulu, baru zoom ke hasilnya.
- Data demo dikunci, tanpa data orang sungguhan.
- Setiap gambar hasil diperiksa langsung.
- Satu adegan contoh disetujui dulu sebelum adegan lain dibuat.

**Mesin rekam `/video-demo` tidak dipakai**, karena:

- Hanya mendukung macOS dan Linux, sedangkan komputer ini Windows.
- Aturannya melarang teks dan kartu pembuka, padahal iklan ini membutuhkannya.

**Dari Remotion best practices:**

- Semua animasi digerakkan `useCurrentFrame()` dan `interpolate()`, bukan transisi CSS.
- Setiap adegan jadi komponen dan komposisi sendiri supaya mudah diedit di Remotion Studio.
- Highlight memakai `@remotion/rough-notation` (stabilo, lingkaran, kotak, garis bawah).
- Judul minimal 84px, teks pendukung penting minimal 44px.
- Adegan disusun dengan potongan langsung, sehingga totalnya tetap 900 frame. Transisi yang saling menumpuk akan memendekkan video.
- `HtmlInCanvas` dihindari karena butuh pengaturan khusus di Chrome.

## 3. Gaya visual

| Elemen | Nilai |
|---|---|
| Latar | Krem `#f3f0ee`, kartu `#fcfbfa` |
| Teks | Hitam `#141413` |
| Aksen dan stabilo | Oranye `#f37338` |
| Kartu "Settle up" | Hitam dengan teks putih |
| Warna orang | Dimas `#b4480f`, Rani `#3f66c9`, Bayu `#2b7a66`, Sari `#a3406a` |
| Font | Sofia Sans, diambil dari `index.html` |
| Bentuk | Lingkaran dan pil, garis lengkung oranye sebagai pengikat antaradegan |

**Tata letak:** teks iklan di atas (y 240–480), HP di tengah. Tidak ada teks penting di 220px teratas, 340px terbawah, dan 80px dari sisi, karena area itu sering tertutup tombol Reels atau TikTok.

**Gerak:** masuk cepat lalu melambat halus. Zoom 1,4× untuk panel, 1,7× untuk baris, 2× untuk satu tombol.

## 4. Data demo

Pembagian ini sudah dicoba di aplikasi aslinya, dan hasilnya "Matches the receipt".

| Menu | Qty | Harga | Dimakan oleh |
|---|---|---|---|
| Nasi Goreng Kampung | 2 | 90.000 | Dimas 1, Bayu 1 |
| Ayam Bakar Madu | 1 | 58.000 | Rani |
| Sate Ayam (50.000, hemat 5.000) | 1 | 45.000 | Sari |
| Gurame Asam Manis | 1 | 120.000 | Berempat |
| Es Teh Manis | 4 | 32.000 | Berempat, 1 gelas per orang |

| Ringkasan | Rp |
|---|---|
| Dishes | 345.000 |
| Discount | −25.000 |
| Service (5%) | 16.000 |
| Tax (10%) | 33.600 |
| **Total** | **369.600** |

| Orang | Bagian |
|---|---|
| Dimas (yang membayar) | 88.600 |
| Rani | 103.000 |
| Bayu | 89.000 |
| Sari | 89.000 |
| **Harus kembali ke Dimas** | **281.000** |

- Rincian Rani: 58.000 + 30.000 + 8.000 + pajak dan lainnya 6.845 + pembulatan 155 = 103.000.
- Struk properti dibuat sendiri dengan nama restoran fiktif, dan angkanya harus sama dengan tabel ini.
- Di struk, "Ayam Bakar Madu" tercetak "Ayam Bkr Madu". Nama ini dibetulkan di adegan 5.

## 5. Storyboard

| # | Waktu | Frame | Durasi | Adegan |
|---|---|---|---|---|
| 1 | 0:00–0:02 | 0–60 | 60 | Pembuka |
| 2 | 0:02–0:06,5 | 60–195 | 135 | Foto struk, menu terisi |
| 3 | 0:06,5–0:09 | 195–270 | 75 | Tambah nama |
| 4 | 0:09–0:14 | 270–420 | 150 | Siapa makan apa |
| 5 | 0:14–0:17,5 | 420–525 | 105 | Betulkan, pajak, cocok |
| 6 | 0:17,5–0:22 | 525–660 | 135 | Hasil pembagian |
| 7 | 0:22–0:25,5 | 660–765 | 105 | Kirim ke grup, lunas |
| 8 | 0:25,5–0:28 | 765–840 | 75 | Offline dan fitur lain |
| 9 | 0:28–0:30 | 840–900 | 60 | Penutup |
| | | **Total** | **900** | |

### Adegan 1: Pembuka

- **Visual:** struk panjang jatuh ke meja oranye. Empat avatar muncul mengelilinginya dengan tanda tanya.
- **Teks:** "Siapa bayar berapa?" (frame 10–60)
- **Efek:** guncangan kecil saat struk mendarat, lingkaran oranye di "berapa?".

### Adegan 2: Foto struk, menu terisi

- **Visual:** HP naik ke layar dan jari mengetuk "Upload receipt photo". Dua foto struk masuk ke lingkaran, lalu garis pemindai bergerak turun. Setelah itu lima menu terbang dari struk ke daftar, termasuk label "Rp 5.000 off" di Sate Ayam. Status akhir: "Found 5 dishes. They add up to the printed total."
- **Teks:** "Foto struknya" (66–112), lalu "Menu terisi otomatis" (118–195)
- **Teks kecil:** "Proses baca dipercepat" (96–195)
- **Efek:** kilat kamera, cahaya pemindai oranye, stabilo di "otomatis".

### Adegan 3: Tambah nama

- **Visual:** mengetik "Dimas, Rani, Bayu, Sari" di satu kolom, ketuk "Add", lalu empat pil nama muncul dengan warnanya masing-masing.
- **Teks:** "Semua nama, sekali ketik" (203–268)
- **Efek:** setiap pil membal, garis bawah di "sekali".

### Adegan 4: Siapa makan apa

| Frame | Visual | Teks |
|---|---|---|
| 276–322 | Dimas aktif, ketuk Nasi Goreng, muncul angka "1" dari 2 porsi | "Tap menu yang dimakan" |
| 322–366 | Ketuk "All" di Gurame dan Es Teh, muncul "Shared by everyone" di Gurame | "Makan bareng? Tekan All" |
| 366–420 | "Next: Rani", "Next: Bayu", "Next: Sari" berurutan cepat, menu masing-masing tercentang | "Lanjut ke orang berikutnya" |

- **Efek:** riak warna milik orang yang aktif di setiap ketukan, kotak highlight di tombol "All", warna layar bergeser saat ganti orang.

### Adegan 5: Betulkan, pajak, cocok

| Frame | Visual | Teks |
|---|---|---|
| 420–452 | "Fix dishes or prices", "Ayam Bkr Madu" diketik ulang jadi "Ayam Bakar Madu" | "Salah baca? Betulkan" |
| 454–488 | Panel "Tax, service, discount and currency" terbuka, baris diskon, service, dan pajak masuk satu per satu | "Diskon, servis, pajak dihitung" |
| 490–525 | Total 369.600, zoom ke "Matches the receipt" | "Cocok dengan struk" |

- **Efek:** lingkaran oranye di sekitar "Matches the receipt", angka total berhitung naik.

### Adegan 6: Hasil pembagian (momen utama)

| Frame | Visual | Teks |
|---|---|---|
| 525–580 | Kartu hitam naik memenuhi layar. "Dimas is owed Rp 281.000", bar empat warna memanjang, bagian tiap orang muncul | "Ketahuan siapa bayar berapa" |
| 582–618 | Highlight "Who paid the bill: Dimas" dan "Round shares to: Rp 1.000" | "Bisa dibulatkan juga" |
| 620–660 | Ketuk "See details" milik Rani, rinciannya terbuka | "Rinciannya jelas" |

- **Efek:** latar berubah gelap, angka berhitung naik, cahaya lembut di angka Rani.

### Adegan 7: Kirim ke grup, lunas

| Frame | Visual | Teks |
|---|---|---|
| 660–676 | "How to pay it back" diisi "Transfer bank" | (tanpa teks) |
| 678–718 | Ketuk "Copy summary for the group chat", tombol jadi "Copied", ringkasan terbang jadi gelembung chat | "Kirim ke grup" |
| 720–765 | Tiga kotak "Paid back" tercentang, judul jadi "Dimas is all paid back" | "Semua lunas!" |

Isi gelembung chat, sama dengan keluaran asli aplikasi:

```text
Dinner bill: Rp 369.600, paid by Dimas

Rani: Rp 103.000
Bayu: Rp 89.000
Sari: Rp 89.000
Dimas's own share: Rp 88.600

Pay back via: Transfer bank
```

- **Efek:** konfeti lingkaran empat warna saat semua lunas. Tampilan chat dibuat generik, tanpa logo merek.

### Adegan 8: Offline dan fitur lain

- **Visual:** ikon mode pesawat menyala dan aplikasi tetap berjalan. Enam label muncul bersamaan mengelilingi HP: "9 mata uang", "Banyak foto", "Ketik manual", "Undo", "Tersimpan otomatis", "New bill".
- **Teks:** "Offline. Foto tetap di HP." (768–838)
- **Efek:** stabilo di "Offline", label membal dengan jeda 3 frame.

### Adegan 9: Penutup

- **Visual:** ilustrasi piring dan struk asli dari aplikasi, dengan garis lengkung oranye yang tergambar di belakangnya.
- **Teks:** "Dinner Bill Splitter", lalu "Satu struk, semua bayar bagiannya"
- **Alamat:** `pramathana.github.io/Bill-Splitter` (sudah dicek, situsnya aktif)
- **Efek:** semua diam mulai frame 865 supaya alamat sempat dibaca.

## 6. Bukti semua fitur terlihat

| Fitur | Adegan | Frame |
|---|---|---|
| Upload foto struk | 2 | 78 |
| Beberapa foto sekaligus | 2, 8 | 84, 768 |
| Baca struk otomatis | 2 | 96–190 |
| Diskon per barang | 2 | 160 |
| Tambah banyak nama sekaligus | 3 | 200–250 |
| Pilih menu per orang | 4 | 285 |
| Bagi per porsi | 4 | 285 |
| Bagi rata dengan "All" | 4 | 328 |
| Pindah orang dengan "Next" | 4 | 370–404 |
| Betulkan menu atau harga | 5 | 420–452 |
| Diskon, service, pajak | 5 | 454–488 |
| Cek cocok dengan struk | 5 | 490 |
| Pilih siapa yang membayar | 6 | 582 |
| Pembulatan | 6 | 600 |
| Rincian per orang | 6 | 620 |
| Cara bayar kembali | 7 | 660 |
| Salin ringkasan ke grup | 7 | 682 |
| Tandai sudah bayar | 7 | 722–738 |
| Offline dan foto tetap di perangkat | 8 | 768 |
| 9 mata uang, ketik manual, Undo, tersimpan otomatis, New bill | 8 | 772–790 |

Kontrol kecil seperti "Stop reading", "View the photo", hapus nama, biaya lain, dan "Tax % is charged on top of service" tidak diberi momen sendiri, supaya 30 detik ini tetap terbaca.

## 7. Daftar SFX

Tujuh suara dari pustaka Remotion, semuanya sudah dicek tersedia dan tidak berisi suara orang: `whoosh`, `whip`, `page-turn`, `switch`, `mouse-click`, `shutter-modern`, `ding`.

| Frame | SFX | Momen | Volume |
|---|---|---|---|
| 0 | whoosh | Struk jatuh | 0,7 |
| 14, 20, 26, 32 | switch | Avatar muncul | 0,3 |
| 60 | whip | Pindah ke HP | 0,7 |
| 78 | mouse-click | Ketuk upload | 0,6 |
| 84 | shutter-modern | Foto diambil | 0,7 |
| 100 | whoosh (pelan, diperlambat) | Garis pemindai | 0,3 |
| 142 | page-turn | Menu keluar dari struk | 0,5 |
| 148, 154, 160, 166, 172 | switch | Tiap menu mendarat | 0,35 |
| 200–228, tiap 4 frame | mouse-click (pelan) | Mengetik nama | 0,15 |
| 231 | mouse-click | Ketuk Add | 0,6 |
| 233, 237, 241, 245 | switch | Pil nama muncul | 0,35 |
| 285, 328, 340, 376, 390, 404 | mouse-click | Pilih menu | 0,5 |
| 370, 384, 398 | whip (pelan) | Ganti orang | 0,3 |
| 422 | mouse-click | Buka mode betulkan | 0,5 |
| 428–446, tiap 4 frame | mouse-click (pelan) | Mengetik ulang nama menu | 0,15 |
| 456 | page-turn | Panel pajak terbuka | 0,4 |
| 464, 471, 478 | switch | Diskon, service, pajak | 0,35 |
| 492 | ding | Cocok dengan struk | 0,6 |
| 525 | whoosh | Kartu hitam naik | 0,8 |
| 560 | switch | Angka berhenti berhitung | 0,5 |
| 584, 600 | switch | Pembayar, pembulatan | 0,35 |
| 622 | mouse-click | Buka rincian | 0,5 |
| 682 | mouse-click | Salin ringkasan | 0,6 |
| 690 | whoosh | Gelembung chat terbang | 0,6 |
| 722, 730, 738 | switch | Centang "Paid back" | 0,45 |
| 744 | ding | Semua lunas | 0,8 |
| 766 | whip | Ke mode offline | 0,5 |
| 772–787, tiap 3 frame | switch | Enam label muncul | 0,25 |
| 840 | whoosh | Kartu penutup | 0,6 |
| 862 | ding (pelan) | Alamat muncul | 0,5 |

- "Ding" hanya dipakai tiga kali supaya tetap terasa sebagai momen berhasil.
- Ulangan suara yang sama diberi variasi nada kecil supaya tidak terdengar seperti mesin.
- Semua file diunduh ke `public/sfx/` agar render tidak bergantung pada internet.
- Lisensi suara dicek dulu sebelum video dipublikasikan.

## 8. Struktur proyek

Proyek ditaruh di subfolder `video/`, terpisah dari aplikasi. GitHub Pages menayangkan isi root repo, jadi `node_modules/` dan `out/` wajib masuk `.gitignore`.

```text
video/
  public/sfx/            7 file suara
  public/fonts/          Sofia Sans dari index.html
  src/
    Root.tsx             komposisi utama dan tiap adegan
    Iklan.tsx            urutan 9 adegan dan SFX
    data.ts              data demo dari bagian 4
    theme.ts             warna, font, ukuran
    app-ui/              tampilan aplikasi: kartu, menu, pil nama, settle up
    components/          Phone, Caption, Tap, CountUp, Confetti
    scenes/              01-Hook.tsx sampai 09-EndCard.tsx
  out/                   hasil render
```

## 9. Langkah eksekusi

1. Buat proyek Remotion di `video/`, lalu pasang `@remotion/media`, `@remotion/sfx`, dan `@remotion/rough-notation`.
2. Ambil font, warna, dan gaya dari `index.html`. Unduh 7 SFX.
3. Ambil screenshot aplikasi asli dengan data demo sebagai pembanding.
4. Bangun tampilan aplikasi dan komponen bersama.
5. Buat **adegan 2 saja** lengkap dengan SFX. **Berhenti dan minta pendapatmu** soal gaya, kecepatan, dan suara.
6. Setelah disetujui, buat adegan lainnya dan periksa gambarnya satu per satu.
7. Gabungkan, atur volume, dan tonton penuh di Remotion Studio.
8. Render versi akhir setelah kamu setuju.

Perintah render nanti, dijalankan dari folder `video/`:

```powershell
npx remotion render Iklan out/iklan-bill-splitter.mp4 --codec=h264 --crf=18
```

## 10. Pemeriksaan sebelum selesai

- [ ] Durasi tepat 30,0 detik, 1080×1920, 30 fps
- [ ] Tidak ada suara orang
- [ ] Tetap bisa dipahami tanpa suara
- [ ] Setiap teks tampil minimal 1 detik dan terbaca di layar HP
- [ ] Tidak ada teks penting di area tombol Reels atau TikTok
- [ ] Semua angka sama dengan bagian 4
- [ ] Tampilan cocok dengan screenshot aplikasi asli
- [ ] Semua fitur di bagian 6 terlihat
- [ ] SFX pas dengan gerakannya, tidak pecah
- [ ] Tidak ada logo merek atau data orang sungguhan

**Batas klaim iklan:**

- Jangan menulis "instan" atau "100% akurat". Membaca struk bisa sampai satu menit, dan README menyebut hasilnya bisa salah. Karena itu ada teks "Proses baca dipercepat" dan adegan membetulkan menu.
- "Offline" berlaku untuk file yang diunduh, atau untuk situsnya setelah pernah dibuka sekali saat online.

## 11. Perubahan saat dibuat

- Adegan 4: warna latar mengikuti orang yang sedang aktif.
- Adegan 5: angka total tidak berhitung naik, supaya tidak sempat menampilkan angka yang salah.
- Adegan 6: latar oranye, bukan gelap, supaya kartu hitam "Settle up" lebih menonjol.
- Adegan 7: latar kuning saat ringkasan dikirim, lalu hijau saat semua lunas.
- Beberapa SFX bergeser beberapa frame mengikuti gerakan akhirnya. Jeda kosong di awal file SFX dipotong supaya pas.
- Baris menu di adegan 2 dan 3 dibuat terang. Di aplikasi asli, baris itu redup sampai ada nama yang ditambahkan.
