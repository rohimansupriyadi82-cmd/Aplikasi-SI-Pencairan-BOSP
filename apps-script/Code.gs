/**
 * Code.gs - API Kode Sekolah untuk Aplikasi BOSP
 * Sumber data : sheet "KODE SEKOLAH" pada spreadsheet ini
 * Kolom       : KODE SEKOLAH | NPSN | NAMA SEKOLAH | KECAMATAN | JENJANG | (opsional) SINGKATAN
 *               Posisi kolom dikenali dari tulisan judulnya, jadi urutan kolom boleh berubah.
 *               Baris judul boleh lebih dari satu baris / sel digabung (merge).
 *
 * CARA PASANG
 * 1. Buka spreadsheet > Ekstensi > Apps Script, tempel seluruh kode ini ke Code.gs, simpan.
 * 2. Terapkan (Deploy) > Deployment baru > Jenis: Aplikasi web
 *      Jalankan sebagai : Saya (Me)
 *      Yang memiliki akses : Siapa saja (Anyone)
 * 3. Salin URL yang berakhiran /exec, tempel di aplikasi: Profil & Data > Sambungkan ke Google Sheet.
 * 4. (Opsional) Kunci akses: Setelan Project > Properti skrip > tambah API_KEY = kata_sandi_anda,
 *    lalu isi kata sandi yang sama di kolom "Kunci akses" pada aplikasi.
 * Setiap kali kode Code.gs diubah, buat "Deployment baru" / "Kelola deployment > Edit > Versi baru".
 *
 * PEMAKAIAN (GET)
 *   ?npsn=20218290          -> satu sekolah
 *   (tanpa parameter)       -> semua sekolah
 *   ?action=ping            -> uji koneksi (mengembalikan jumlah sekolah)
 *   &key=...                -> kunci akses bila API_KEY diatur
 *   &callback=nama          -> keluaran JSONP (cadangan bila fetch diblokir browser)
 */

var NAMA_SHEET = 'KODE SEKOLAH';

function doGet(e) {
  var p = (e && e.parameter) || {};
  var cb = /^[A-Za-z_][A-Za-z0-9_]{0,60}$/.test(p.callback || '') ? p.callback : '';
  var out;
  try {
    var kunci = PropertiesService.getScriptProperties().getProperty('API_KEY');
    if (kunci && p.key !== kunci) {
      out = { ok: false, error: 'Kunci akses salah atau belum diisi.' };
    } else {
      var daftar = bacaDaftar_();
      if (p.action === 'ping') {
        out = { ok: true, total: daftar.length };
      } else if (p.npsn) {
        var n = String(p.npsn).replace(/\D/g, '');
        var ketemu = null;
        for (var i = 0; i < daftar.length; i++) {
          if (daftar[i].npsn === n) { ketemu = daftar[i]; break; }
        }
        out = ketemu
          ? { ok: true, data: ketemu }
          : { ok: false, error: 'NPSN ' + n + ' tidak ditemukan di sheet ' + NAMA_SHEET };
      } else {
        out = { ok: true, total: daftar.length, data: daftar };
      }
    }
  } catch (err) {
    out = { ok: false, error: String(err && err.message ? err.message : err) };
  }
  return kirim_(out, cb);
}

function kirim_(obj, cb) {
  var teks = JSON.stringify(obj);
  if (cb) {
    return ContentService.createTextOutput(cb + '(' + teks + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(teks).setMimeType(ContentService.MimeType.JSON);
}

function bacaDaftar_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NAMA_SHEET);
  if (!sh) throw new Error('Sheet "' + NAMA_SHEET + '" tidak ditemukan.');
  // getDisplayValues: angka 001 tetap "001" (nol di depan tidak hilang)
  var v = sh.getDataRange().getDisplayValues();

  // cari baris judul (yang memuat tulisan NPSN) pada 10 baris pertama
  var h = -1, c = null;
  for (var i = 0; i < Math.min(10, v.length) && h < 0; i++) {
    var idx = function (re) {
      for (var j = 0; j < v[i].length; j++) if (re.test(String(v[i][j]))) return j;
      return -1;
    };
    if (idx(/npsn/i) >= 0) {
      h = i;
      c = {
        npsn: idx(/npsn/i),
        kode: idx(/^\s*kode/i),
        nama: idx(/nama/i),
        kec: idx(/kecamatan/i),
        jenjang: idx(/jenjang/i),
        sing: idx(/singkat/i)
      };
    }
  }
  if (h < 0) throw new Error('Baris judul dengan kolom NPSN tidak ditemukan.');
  if (c.kode < 0) throw new Error('Kolom KODE SEKOLAH tidak ditemukan.');

  // lewati baris penomoran kolom (1,2,3,4,6) dan baris kosong; data mulai setelah judul
  var hasil = [], sudah = {};
  var ambil = function (r, k) { return k >= 0 ? String(r[k] == null ? '' : r[k]).trim() : ''; };
  for (var r = h + 1; r < v.length; r++) {
    var n = ambil(v[r], c.npsn).replace(/\D/g, '');
    var kode = ambil(v[r], c.kode);
    if (n.length < 6 || !kode) continue;   // baris kosong / baris nomor kolom
    if (sudah[n]) continue;                // NPSN ganda: yang pertama dipakai
    sudah[n] = 1;
    hasil.push({
      kode: kode,
      npsn: n,
      nama: ambil(v[r], c.nama),
      kecamatan: ambil(v[r], c.kec),
      jenjang: ambil(v[r], c.jenjang),
      singkatan: ambil(v[r], c.sing)
    });
  }
  return hasil;
}

/** Jalankan manual dari editor untuk memeriksa (lihat hasil di Log eksekusi). */
function uji() {
  var d = bacaDaftar_();
  Logger.log(d.length + ' sekolah. Contoh: ' + JSON.stringify(d.slice(0, 3)));
}
