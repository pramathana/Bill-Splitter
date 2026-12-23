# Rencana gambar iklan 3D: Dinner Bill Splitter

Status: **selesai**. Gambarnya ada di `gambar/out/`, dalam tiga ukuran (lihat bagian 9).

## 1. Ringkasan

| Hal | Usulan |
|---|---|
| Hasil | Satu gambar PNG vertikal |
| Ukuran | 9:16, 1080×1920, sama dengan video iklannya |
| Dipakai untuk | Story, Reels cover, TikTok, Status WhatsApp. Bisa dipotong ke 4:5 untuk feed |
| Gaya | 3D lembut seperti mainan clay: sudut membulat, permukaan matte, bayangan halus |
| Teks iklan | Bahasa Indonesia |
| Layar aplikasi | Bahasa Inggris, sesuai aslinya |
| Alat | Three.js, dirender di komputer ini lewat Chrome |

## 2. Ide utama: struk yang terbagi empat

Satu struk makan malam keluar dari HP, lalu terbagi menjadi empat potong. Setiap potong melayang ke satu orang dan membawa angka yang harus ia tanggung.

Jadi sekali lihat, orang langsung paham fungsi aplikasinya: **satu struk masuk, bagian tiap orang keluar.**

### Tata letak

```text
┌──────────────────────────────┐  y 0
│   (kosong, hanya latar)      │
├──────────────────────────────┤  y 285
│         Siapa bayar          │
│           berapa?            │  judul besar
│                              │
│         ┌─ struk ─┐          │
│  (D)    │ ≈≈≈≈≈≈≈ │    (R)   │
│ 88.600 ┌┴─────────┴┐ 103.000 │
│        │ HP 3D     │         │
│        │ Dimas is  │         │
│        │ owed      │         │
│  (B)   │ Rp 281.000│    (S)  │
│ 89.000 │ ▬▬ ▬▬ ▬▬  │  89.000 │
│        └───────────┘         │
│      koin, piring kecil      │
│                              │
│     Dinner Bill Splitter     │
│ Satu struk, semua bayar      │
│          bagiannya           │
│ [pramathana.github.io/...]   │  alamat lengkap di gambar
├──────────────────────────────┤  y 1580
│   (kosong, hanya latar)      │
└──────────────────────────────┘  y 1920
```

Semua yang penting berada di y 285–1580. Area ini aman dari tombol Reels dan TikTok, dan tetap utuh saat dipotong ke 4:5.

### Benda 3D

| Benda | Bentuk | Peran |
|---|---|---|
| HP | Bodi hitam membulat, sedikit miring (sekitar 10–15°) | Fokus utama. Miringnya kecil supaya angka di layar terbaca |
| Struk | Kertas krem melengkung dengan tepi bergerigi, muncul dari atas HP | Awal cerita |
| Empat potongan struk | Kertas melengkung dengan tepi sobek | Membawa angka tiap orang |
| Empat bola inisial | D, R, B, S dengan warna masing-masing | Mewakili orangnya |
| Piring dan beberapa koin | Bentuk sederhana di bagian bawah | Memberi konteks "makan bareng" dan "uang" |

Makanan realistis sengaja tidak dipakai. Dengan teknik ini hasilnya mudah terlihat kaku, sedangkan bentuk sederhana cocok dengan gaya clay.

### Cahaya dan latar

- Latar oranye `#f37338` dengan lingkaran besar yang sedikit lebih terang, mengikuti latar video.
- Cahaya utama hangat dari kiri atas, cahaya tipis di tepi HP supaya terpisah dari latar.
- Bayangan lembut di bawah setiap benda. Bayangan inilah yang membuat bendanya terasa melayang.

## 3. Teks iklan

| Posisi | Teks | Ukuran kira-kira |
|---|---|---|
| Judul | Siapa bayar berapa? | 120px |
| Nama | Dinner Bill Splitter | 68px |
| Kalimat pendukung | Satu struk, semua bayar bagiannya | 44px |
| Alamat, di dalam pil hitam | `pramathana.github.io/Bill-Splitter` | 38px |

Kalimatnya sama dengan video, jadi keduanya terasa satu kampanye. Font Sofia Sans, sama dengan aplikasinya. Teks ini ditaruh rata di atas gambar 3D, bukan ikut dijadikan 3D, supaya tetap tajam.

**Yang tidak ditulis:** logo App Store atau Play Store (ini aplikasi web), rating, jumlah pengguna, dan janji "pasti akurat". README sendiri menyebut pembaca foto bisa salah.

## 4. Angka yang dipakai

Sama dengan video, dan sudah dicek di aplikasi aslinya.

| Orang | Bagian | Warna |
|---|---|---|
| Dimas (yang membayar) | Rp 88.600 | `#b4480f` |
| Rani | Rp 103.000 | `#3f66c9` |
| Bayu | Rp 89.000 | `#2b7a66` |
| Sari | Rp 89.000 | `#a3406a` |
| **Total struk** | **Rp 369.600** | |

Layar HP menampilkan bagian "Settle up": "Dimas is owed Rp 281.000", yaitu bagian Rani, Bayu, dan Sari.

## 5. Skill dan cara membuatnya

### Tiga cara yang dibandingkan

| Cara | Skill | Kelebihan | Kekurangan |
|---|---|---|---|
| **A. 3D dari kode (dipilih)** | `threejs-geometry`, `threejs-materials`, `threejs-lighting` | 3D sungguhan, layar aplikasi dan angka tetap persis, mudah direvisi, tanpa layanan luar | Lebih banyak penyetelan cahaya, gayanya clay dan bukan foto realistis |
| B. Gambar AI | `image-generation`, lewat Canva | Cepat, bisa lebih kaya detail | Tulisan di layar dan angka struk rawan berubah. Supaya mirip, tampilan aplikasi harus diunggah ke Canva |
| C. Efek 3D dari CSS | `remotion` | Paling cepat, proyeknya sudah ada | Kesan 3D-nya tipis, seperti kartu yang dimiringkan |

**Alasan memilih A:** iklan ini menjual angka yang benar. Kalau angka atau tampilan aplikasinya meleset, pesannya ikut gagal.

Skill gambar AI lain (`imagen`, `image-generator`, `ai-studio-image`, `stability-ai`) meminta API key, dan saya tidak menemukannya di environment komputer ini.

### Skill yang dipakai

| Skill | Untuk apa |
|---|---|
| `threejs-geometry` | Bentuk HP, struk melengkung, piring, koin, bola |
| `threejs-materials` | Permukaan matte seperti clay, kertas, layar HP |
| `threejs-lighting` | Cahaya studio dan bayangan lembut |

### Langkah kerja

1. Buat folder baru `gambar/` dan pasang Three.js di sana, terpisah dari proyek video.
2. Render layar "Settle up" dari komponen yang sudah ada di `video/src/app-ui`. Ini menambah satu komposisi gambar diam di `video/src/Root.tsx`, dan videonya tidak berubah.
3. Susun semua benda dalam bentuk polos dulu, lalu cek komposisinya.
4. Tambahkan warna, bahan, cahaya, dan bayangan.
5. Tambahkan teks iklan.
6. Render di ukuran 2×, lalu kecilkan ke 1080×1920 supaya tepinya halus.
7. Periksa dengan daftar di bawah, perbaiki, lalu serahkan.

Hasil akhir: `gambar/out/iklan-bill-splitter.png`

## 6. Pemeriksaan sebelum diserahkan

- [x] Empat angka di potongan struk berjumlah 369.600 dan sama dengan layar HP
- [x] Semua teks iklan dan empat angka terbaca saat gambar dikecilkan ke lebar 360px
- [x] Tidak ada elemen penting di luar y 285–1580
- [x] Potongan 4:5 tetap utuh (paling pas dipotong mulai y 262, supaya jarak atas dan bawah seimbang)
- [x] Warna tiap orang masih mudah dibedakan setelah terkena cahaya
- [x] Layar HP sama dengan aplikasi aslinya
- [x] Alamat situs tertulis benar

## 7. Konsep lain, kalau yang utama kurang cocok

- **Meja makan mini:** diorama meja bundar dari sudut atas, HP di tengah seperti hidangan utama, empat kursi berwarna mengelilinginya. Suasana makan barengnya lebih kuat, tetapi layar aplikasinya jadi kecil.
- **Struk raksasa:** struk panjang menjulang seperti perosotan, empat bola orang meluncur turun ke HP. Lebih lucu, tetapi fungsi aplikasinya kurang langsung terbaca.

## 8. Yang berubah saat dikerjakan

- Latarnya menjadi meja makan dilihat dari atas. Piring yang tadinya kecil di bawah HP sekarang besar di belakang HP, karena di posisi awal ia menabrak teks.
- Dua piring terpotong di pojok dan serpihan kertas ditambahkan supaya area kosong terisi.
- Komposisi diperiksa langsung dari hasil render, tanpa skill `design:design-critique`.

## 9. Ukuran akhir

| File di `gambar/out/` | Untuk |
|---|---|
| `iklan-bill-splitter-9x16-1080x1920.png` | Story, status WhatsApp, TikTok |
| `iklan-bill-splitter-9x16-2160x3840.png` | Versi besar |
| `iklan-bill-splitter-4x5-1080x1350.png` | Feed Instagram, judul satu baris dan hiasan ditata ulang |

Untuk merender ulang, jalankan dari folder `gambar`:

1. `node render.mjs out/cek/story.png 2 256 story`
2. `node render.mjs out/cek/feed.png 2 256 feed`
3. `python kecilkan.py`
