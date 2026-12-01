# Panduan IngPlus (untuk pemula)

Isi folder:

```
web-capstone-infus/
├── index.html   ← satu-satunya halaman web
├── img/         ← semua gambar
└── PANDUAN.md   ← file ini
```

## 1. Cara melihat web di komputer
Klik dua kali `index.html`. Web terbuka di browser.

## 2. Cara mengedit
1. Pasang **Visual Studio Code** (gratis, code.visualstudio.com).
2. Klik kanan `index.html` → *Open with Code*.
3. Tekan **Ctrl+F**, cari teks yang mau diubah, ganti, lalu **Ctrl+S**.
4. Muat ulang browser (F5) untuk melihat hasilnya.

Simpan satu salinan `index.html` sebelum mengedit banyak.

## 3. Yang WAJIB Anda isi
Cari kata-kata ini dengan Ctrl+F:

| Cari | Ganti dengan |
|---|---|
| `isi-email-anda@gmail.com` | email Anda |
| `@isi-akun-anda` | akun Instagram, atau hapus satu baris `<div>` itu |
| `Buka Drive` (href="#") | link Google Drive dokumen Anda |
| `Buka poster` (href="#") | link HackMD atau poster |
| `Tempel video demo di sini` | video YouTube (lihat bagian 5) |
| `class="avatar"` | foto anggota (lihat bagian 4) |

## 4. Memasang foto anggota tim
1. Salin foto ke folder `img/`, misalnya `maulana.jpg` (nama sederhana, tanpa spasi, huruf kecil).
2. Ganti baris `<div class="avatar">MA</div>` menjadi:
   `<img src="img/maulana.jpg" alt="Maulana Alfarizki">`

## 5. Memasang video YouTube
1. Unggah video ke YouTube.
2. Dari alamat `youtube.com/watch?v=ABC123`, ambil `ABC123`.
3. Ganti kotak `<div class="video">…</div>` dengan:
   `<div class="video"><iframe src="https://www.youtube.com/embed/ABC123" title="Demo IngPlus" allowfullscreen></iframe></div>`

## 6. Mengubah warna
Di bagian paling atas `<style>`, ganti kode warna `--utama` (warna utama) dan `--aksen`.

## 7. Menaruh di internet (GitHub Pages)
1. github.com → **New repository**, nama `ingplus`, **Public**, **Create repository**.
2. Klik **uploading an existing file**.
3. Seret **isi** folder (file `index.html` dan folder `img`), bukan folder induknya. Klik **Commit changes**.
4. **Settings → Pages**: Branch `main`, folder `/ (root)`, **Save**.
5. Tunggu 1 sampai 2 menit. Alamat web muncul di halaman yang sama.

Penting: `index.html` harus berada langsung di halaman utama repository, tidak di dalam subfolder.

## Kalau ada masalah
| Gejala | Solusi |
|---|---|
| Gambar tidak muncul | Cek nama file dan folder persis sama, termasuk huruf besar/kecil |
| Tampilan berantakan | Ada tag yang terhapus. Kembalikan dari salinan |
| Web di GitHub tidak berubah | Tunggu beberapa menit, lalu Ctrl+Shift+R |
