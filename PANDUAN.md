# Panduan IngPlus

```
web-capstone-infus/
├── index.html      isi halaman
├── css/style.css   warna, font, tata letak
├── js/main.js      Lenis, GSAP ScrollTrigger, Motion
├── js/vendor/      library (sudah lokal, tidak perlu internet)
└── img/            gambar
```

## Yang perlu Anda isi (cari dengan Ctrl+F di index.html)
| Cari | Ganti dengan |
|---|---|
| `Buka Drive` (href="#") | link Google Drive |
| `Buka poster` (href="#") | link HackMD / poster |
| `Tempel video demo di sini` | iframe YouTube (contoh ada di komentar di bawahnya) |
| `class="foto"` | foto anggota (contoh ada di komentar atasnya), simpan di `img/` |

## Mengubah warna
Bagian paling atas `css/style.css`: `--krem`, `--teal`, `--gelap`, `--oranye`.

## Menaruh di GitHub Pages
1. Buat repository **Public**, misalnya `ingplus`.
2. Upload **isi** folder (index.html, css, js, img), bukan folder induknya.
3. Settings → Pages → Branch `main`, folder `/ (root)` → Save.
4. Tunggu 1 sampai 2 menit, alamat web muncul di halaman yang sama.

Catatan: font memakai Google Fonts, jadi perlu internet saat dibuka. Kalau demo offline, font akan diganti font bawaan sistem.
