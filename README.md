# Pencairan BOSP

Aplikasi web satu file untuk administrasi pencairan dana BOSP: impor RKAS, penawaran, pemindahbukuan (pinbuk), dan Standing Instruction (SI) dengan nomor surat otomatis.

## Menjalankan di GitHub Pages
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder ini (`index.html`, `.nojekyll`, `README.md`, `apps-script/`). Jangan ikut mengunggah file cadangan `.json`.
2. Buka **Settings > Pages**. Pada *Build and deployment* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
3. Tunggu 1-2 menit. Aplikasi bisa dibuka di `https://<username>.github.io/<nama-repo>/`.

Aplikasi juga bisa dijalankan tanpa internet dengan membuka `index.html` langsung di browser.

## Menyambungkan kode sekolah dari Google Sheet
1. Buka spreadsheet dengan sheet **KODE SEKOLAH**, lalu Ekstensi > Apps Script. Tempel isi `apps-script/Code.gs`.
2. Terapkan > Deployment baru > Aplikasi web. Jalankan sebagai **Saya**, akses **Siapa saja**.
3. Salin URL `/exec` ke konstanta `GAS_URL` di `index.html`. Pengaturan ini tidak ditampilkan di aplikasi.
4. Setelah mengubah `Code.gs`: Terapkan > Kelola deployment > Edit > Versi baru. URL tidak berubah.

Kolom sheet yang dibaca: KODE SEKOLAH, NPSN, NAMA SEKOLAH, KECAMATAN, JENJANG, dan (opsional) SINGKATAN.

**Cara kerja otomatis:** saat RKAS diimpor dan NPSN berubah, aplikasi mengambil kode sekolah dari Google Sheet. Hasilnya disimpan di browser, jadi tetap bekerja tanpa internet. Aplikasi memberi peringatan bila kode belum ada atau nama sekolah di sheet berbeda dengan nama di Profil, dan meminta konfirmasi sebelum ekspor dengan nomor surat "....".

**Keamanan:** `Code.gs` hanya membaca dan hanya melayani satu sekolah per permintaan (`?npsn=`). Daftar seluruh sekolah tidak bisa diunduh. Jangan taruh data rahasia di sheet itu. Kunci akses (`API_KEY`) tidak dipakai lagi.

## Data contoh
Aplikasi berisi data contoh (SD Negeri Contoh 01, NPSN 12345678). Ganti lewat menu **Profil & Data**, **Daftar Penerima**, dan impor RKAS. Tidak ada data sekolah asli di dalam file.

## Catatan penting
- **Data tersimpan di browser** (localStorage) per alamat situs. Data dari file lokal tidak otomatis muncul di alamat github.io. Pindahkan lewat **Profil & Data > Unduh cadangan** lalu **Pulihkan dari cadangan**.
- **Repository publik berarti URL Web App ikut terlihat.** Karena skrip hanya melayani satu NPSN per permintaan dan sheet hanya berisi data non-rahasia, risikonya kecil. Untuk menutup sepenuhnya, jadikan repository privat atau jalankan `index.html` dari komputer.
- Font memakai Google Fonts. Tanpa internet, tampilan memakai font bawaan sistem dan fungsi tetap berjalan.
