# Dinner bill splitter

Bagi tagihan makan bersama dari foto struk. Semua berjalan di browser: foto struk tidak dikirim ke mana pun.

## Mata uang

IDR, USD, EUR, GBP, SGD, MYR, THB, JPY dan AUD. Mata uang ditebak dari simbol, nama pajak dan alamat di struk. Kalau tebakannya salah, pilih sendiri di "Currency on the receipt"; fotonya dibaca ulang.

| Mata uang | Yang dikenali |
|---|---|
| USD | Sales tax (boleh beberapa baris), tip dan gratuity. Tabel "suggested tip" diabaikan. |
| EUR | Koma desimal, pajak yang sudah termasuk (MwSt, TVA, IVA), label Jerman, Prancis, Italia dan Spanyol |
| GBP | Service charge opsional, VAT yang sudah termasuk |
| SGD | Service charge 10% lalu GST 9% |
| MYR | Service charge, SST dan pembulatan 5 sen, label Melayu dan Inggris |
| THB | Service charge dan VAT 7%, harga bulat, tulisan Thai |
| JPY | Harga tanpa desimal, pajak 8% dan 10% di luar atau di dalam harga, tulisan Jepang |
| AUD | GST yang sudah termasuk, surcharge akhir pekan dan kartu |

## Pakai offline

- **Paling mudah:** download `index.html`, lalu buka dengan Chrome atau Edge. Tidak perlu internet sama sekali.
- **Lewat GitHub Pages:** buka situsnya sekali saat online. Setelah itu halaman yang sama bisa dibuka tanpa internet di browser tersebut.

## Pasang di GitHub Pages

1. Push `index.html`, `sw.js` dan file ini ke root repository.
   Sertakan juga folder `lang`: isinya data baca huruf Jepang dan Thai, yang hanya diunduh saat diperlukan.
2. Buka Settings > Pages, pilih "Deploy from a branch", branch `main`, folder `/ (root)`.

Struk dengan diskon per barang (HEMAT, DISC, POTONGAN), barang timbangan dan PPN yang sudah termasuk harga juga dikenali.

## Batasan

Pembaca foto bisa salah, terutama untuk struk pudar, lecek atau buram. Cocokkan setiap baris dengan struk sebelum menagih.

Huruf Jepang dan Thai hanya terbaca lewat situsnya, dan butuh internet saat pertama kali. Pada `index.html` yang dibuka langsung dari komputer, struk berhuruf Jepang atau Thai sering gagal terbaca; pilih mata uangnya dulu, dan siap-siap mengetik nama hidangannya. Struk Jepang yang difoto miring atau kusut masih sering kehilangan totalnya, juga di situs. Aksen seperti pada "Käse" bisa hilang.

## Uji

Butuh Node dan Chrome.

```
cd tests
npm install
node run-text.mjs    # 30 struk sebagai teks
node run-photo.mjs   # 30 struk sebagai foto miring, lewat halaman aslinya
node run-split.mjs   # pembagian tagihan di sembilan mata uang
```

## Lisensi pihak ketiga

- [Tesseract.js](https://github.com/naptha/tesseract.js) 5.1.1 dan data bahasa Inggris, Jepang dan Thai, Apache License 2.0
- [Sofia Sans](https://github.com/lettersoup/Sofia-Sans), SIL Open Font License 1.1
