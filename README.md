# Pencairan BOSP

Aplikasi web satu file untuk administrasi pencairan dana BOSP: impor RKAS, penawaran, pemindahbukuan (pinbuk), dan Standing Instruction (SI) dengan nomor surat otomatis.

## Menjalankan di GitHub Pages
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder ini (`index.html`, `.nojekyll`, `README.md`, `apps-script/`).
2. Buka **Settings > Pages**. Pada *Build and deployment* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
3. Tunggu 1-2 menit. Aplikasi bisa dibuka di `https://<username>.github.io/<nama-repo>/`.

Aplikasi juga bisa dijalankan tanpa internet dengan membuka `index.html` langsung di browser.

## Menyambungkan kode sekolah dari Google Sheet
1. Buka spreadsheet dengan sheet **KODE SEKOLAH**, lalu Ekstensi > Apps Script. Tempel isi `apps-script/Code.gs`.
2. Terapkan > Deployment baru > Aplikasi web. Jalankan sebagai **Saya**, akses **Siapa saja**.
3. URL `/exec` bawaan sudah tertanam di `index.html` (konstanta `GAS_URL`). Untuk mengganti, ubah di menu **Profil & Data** atau edit konstanta tersebut.
4. Setelah mengubah `Code.gs`, buat versi deployment baru agar perubahan berlaku.

Kolom sheet yang dibaca: KODE SEKOLAH, NPSN, NAMA SEKOLAH, KECAMATAN, JENJANG, dan (opsional) SINGKATAN.

## Catatan penting
- **Data tersimpan di browser** (localStorage) per alamat situs. Data dari file lokal tidak otomatis muncul di alamat github.io. Pindahkan lewat **Profil & Data > Unduh cadangan** lalu **Pulihkan dari cadangan**.
- **Repository publik berarti URL Web App ikut terlihat publik.** Siapa pun yang memiliki URL dapat membaca daftar kode sekolah (data non-rahasia). Untuk membatasi, isi properti skrip `API_KEY` di Apps Script, lalu masukkan kunci yang sama di kolom *Kunci akses* pada aplikasi. Jangan menulis kunci itu di dalam repository.
- Font memakai Google Fonts. Tanpa internet, tampilan memakai font bawaan sistem dan fungsi tetap berjalan.
