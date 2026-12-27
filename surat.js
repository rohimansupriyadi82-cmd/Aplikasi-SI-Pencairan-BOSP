/* surat.js - Cetak Surat: SK Bendahara, berkas Rapat RKAS, SK Tim Manajemen BOSP, Permohonan Rekening Koran.
   Redaksi mengikuti dokumen Word asli; seluruh identitas diisi lewat menu (bawaan: nama contoh). */
(function(){
const TITIK='.........................................';
const sekolahPendek=()=>String(S.profil.nama||'').replace(/SD\s+NEGERI/i,'SDN')||'SDN CONTOH 01';
const contohAsli=v=>/^NAMA /.test(v||'');
const orang=(k,c)=>{const n=(S.profil[k]||{}).nama;return n&&!contohAsli(n)?n:c};
const nipP=k=>{const v=(S.profil[k]||{}).nip||'';return/[1-9]/.test(v)?v:''};
const contohHadir=()=>[orang('kepsek','Nama Kepala Sekolah, S.Pd'),'Nama Ketua Komite','Nama Guru Contoh 1',orang('bendahara','Nama Bendahara, S.Pd'),'Nama Guru Contoh 2','Nama Guru Contoh 3','Nama Guru Contoh 4','Nama Guru Contoh 5','Nama Guru Contoh 6','Nama Guru Contoh 7','Nama Guru Contoh 8','Nama Guru Contoh 9','Nama Operator Contoh','Nama Staf Contoh 1','Nama Staf Contoh 2'].join('\n');
const contohTim=()=>['Nama Guru Contoh 1 | Guru | selaku Bendahara','Nama Operator Contoh | OPS | selaku Pembantu Bendahara','Nama Guru Contoh 2 | Guru | selaku Pengurus Barang','Nama Guru Contoh 3 | Dewan Guru','Nama Guru Contoh 4 | Dewan Guru','Nama Guru Contoh 5 | Dewan Guru','Nama Guru Contoh 6 | Dewan Guru','Nama Guru Contoh 7 | Dewan Guru','Nama Guru Contoh 8 | Dewan Guru','Nama Guru Contoh 9 | Dewan Guru','Nama Guru Contoh 10 | Dewan Guru','Nama Ketua Komite | Komite Sekolah'].join('\n');

/* [kunci, label, bawaan, jenis] ; jenis: d=tanggal, t=daftar (satu per baris), s=pilihan */
const UMUM=['Identitas sekolah',[['sek','Nama sekolah (ditulis di surat)',sekolahPendek],['kec','Kecamatan',()=>/CONTOH/.test(S.profil.kec||'CONTOH')?'Contoh':S.profil.kec.replace(/^KECAMATAN\s+/i,'')],['kab','Kabupaten','Contoh'],['alamat','Alamat',()=>S.profil.alamat||'Jl. Contoh No. 1, Desa Contoh'],
 ['kepsek','Kepala Sekolah',()=>orang('kepsek','Nama Kepala Sekolah, S.Pd')],['nipks','NIP Kepala Sekolah',()=>nipP('kepsek')]]];
const DOK={
 bend:{nm:'SK Bendahara Sekolah',isi:[UMUM,['Data SK',[['b_no','Nomor SK','900/000/SDN.CONTOH01/X/2025'],['b_bupati','Nomor SK Bupati',''],['b_tpt','Ditetapkan di',()=>fv('kab')],['b_tgl','Tanggal ditetapkan','2026-01-02','d']]],
  ['Bendahara yang diangkat',[['bend','Nama',()=>orang('bendahara','Nama Bendahara, S.Pd')],['nipb','NIP',()=>nipP('bendahara')],['b_ttl','Tempat, tanggal lahir',''],['b_pend','Pendidikan',''],['b_alm','Alamat bendahara',()=>fv('alamat')]]]]},
 rapat:{nm:'Rapat RKAS (undangan, berita acara, daftar hadir, usulan)',isi:[UMUM,['Jadwal rapat dan undangan',[['r_no','Nomor undangan','400.3.10.8/000/SDN.CONTOH01/XII/2025'],['r_ta','Tahun anggaran',()=>String(S.profil.ta||'2026')],['r_tgl','Tanggal rapat','2025-12-16','d'],['r_surat','Tanggal surat / tanda tangan','2025-12-17','d'],['r_jam','Jam','08.00 s.d Selesai'],['r_tpt','Tempat rapat',()=>'Ruang Kantor '+fv('sek')],['r_kota','Kota tanda tangan',()=>fv('kec')]]],
  ['Isi berita acara',[['r_prio','Prioritas anggaran','[Sebutkan prioritas, misal: Peningkatan literasi, ataupun penunjang Kegiatan Belajar Mengajar ( KBM )]'],['r_pagu','Total pagu (Rp)','100.000.000']]],['Penanda tangan lain',[['komite','Ketua Komite','Nama Ketua Komite'],['bend','Bendahara',()=>orang('bendahara','Nama Bendahara, S.Pd')],['nipb','NIP Bendahara',()=>nipP('bendahara')]]],
  ['Daftar hadir',[['r_hadir','Daftar hadir',contohHadir,'t']]]]},
 tim:{nm:'SK Tim Manajemen BOSP',isi:[UMUM,['Data SK',[['t_plt','Sebutan kepala','Plt. Kepala','s'],['t_no','Nomor SK','400.3.10.6/000/SDN.CONTOH01/I/2026'],['t_ta','Tahun anggaran','2026'],['t_juknis','Nomor Permen juknis','8'],['t_rapat','Tanggal rapat','2026-05-19','d'],['t_tpt','Ditetapkan di',()=>fv('kab').toUpperCase()],['t_tgl','Tanggal ditetapkan','2026-01-06','d'],['t_lno','Nomor di lampiran',()=>fv('t_no')],['t_ltgl','Tanggal di lampiran','2026-05-19','d']]],
  ['Anggota tim',[['t_tim','Anggota tim',contohTim,'t']]]]},
 koran:{nm:'Permohonan Cetak Rekening Koran',isi:[['Kop',[['k_kop','Kop yang dipakai','Kop Yayasan','s'],['k_y1','Nama yayasan','YAYASAN CONTOH HARAPAN PRATAMA'],['k_y2','Singkatan yayasan','(YCHP)'],['k_npsn','NPSN','00000000'],['k_email','Email','tkcontoh@example.com']]],
  ['Surat',[['k_sek','Nama sekolah','TK Contoh Harapan'],['k_no','Nomor surat','900/000/TK CONTOH HARAPAN/XI/2024'],['k_th','Tahun BOSP','2024'],['k_dari','Periode dari','2024-01-01','d'],['k_sd','Periode sampai','2024-11-07','d'],['k_tgl','Tanggal surat','2024-11-07','d'],['k_bank','Bank','BJB ( Bank Jabar Banten )'],['k_rek','Nomor rekening','0000000000000'],['k_alm','Alamat','Perum Contoh Indah, Blok A1, No. 1, RT. 000, RW. 000 Ds. Contoh Kec. Contoh'],['k_kec','Kecamatan','Contoh'],['k_kab','Kabupaten','Contoh'],['k_kepsek','Kepala Sekolah','Nama Kepala TK, S.Pd']]]]}};
const PILIH={t_plt:['Plt. Kepala','Kepala'],k_kop:['Kop Yayasan','Kop aplikasi (menu Kop Sekolah)']};
const SEMUA={};Object.values(DOK).forEach(d=>d.isi.forEach(([,f])=>f.forEach(x=>SEMUA[x[0]]=x)));
const data=()=>{if(!S.surat||typeof S.surat!='object')S.surat={};return S.surat};
function fv(k){const v=data()[k];if(typeof v=='string')return v;const b=SEMUA[k][2];return typeof b=='function'?b():b}
const h=k=>esc(fv(k));
const atau=(k,t)=>fv(k).trim()?h(k):(t||TITIK);
const tgl=(k,pad)=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(fv(k));return m?(pad?m[3]:+m[3])+' '+BLN[m[2]-1]+' '+m[1]:TITIK};
const kapital=s=>String(s).toLowerCase().replace(/(^|[\s.])([a-z])/g,(a,b,c)=>b+c.toUpperCase());
const kec=()=>esc(kapital(fv('kec'))),kab=()=>esc(kapital(fv('kab')));
const mentah=k=>fv(k)===''?[]:fv(k).split('\n').map(x=>x.split('|').map(y=>y.trim()));
const baris=k=>mentah(k).filter(r=>r.some(Boolean));

const kopSek=()=>{const K=KOP(),o=K.mode=='img'&&K.img&&K.iw?{src:K.img}:kopRender();return'<img class="kop" alt="Kop" src="'+esc(o.src)+'">'};
const logoYys=()=>{const v=data().k_logo;return typeof v=='string'&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(v)?'<img src="'+v+'" alt="Logo">':''};
const kopYys=()=>'<div class="yys"><div class="lg">'+logoYys()+'</div><div class="tx"><div class="a">'+h('k_y1').toUpperCase()+'</div><div class="a">'+h('k_y2')+'</div><div class="b">'+h('k_sek').toUpperCase()+'</div><div class="c">NPSN : '+h('k_npsn')+'</div><div class="d">Alamat : '+h('k_alm')+'</div><div class="e">Email : '+h('k_email')+'</div></div></div>';

/* baris "label : isi" ; w = lebar kolom label dalam pt */
const tb=(rows,w,cls)=>'<table class="f '+(cls||'')+'">'+rows.map(([a,b,c])=>'<tr><td style="width:'+w+'pt">'+a+'</td><td style="width:13pt">'+(c===undefined?':':c)+'</td><td class="j">'+b+'</td></tr>').join('')+'</table>';
const lbr=(doc,isi)=>'<section class="sr-doc '+doc+'">'+isi+'</section>';
const nip=(label,v)=>v?label+v:'';
const ttd=(atas,nama,bawah)=>atas+'<div class="sp"></div><b><u>'+nama+'</u></b>'+(bawah?'<br>'+bawah:'');

function skBend(){
 const sek=h('sek').toUpperCase();
 return lbr('sr-bend',kopSek()
 +'<div class="c b" style="margin-top:24pt"><u>SURAT KEPUTUSAN KEPALA SEKOLAH</u><br>Nomor&nbsp; :&nbsp; '+h('b_no')+'</div>'
 +'<div class="c b" style="margin-top:28pt">TENTANG<br>PENGANGKATAN BENDAHARA SEKOLAH<br>'+sek+'</div>'
 +'<div style="margin-top:42pt">'+tb([['Menimbang','Bahwa dalam rangka memperlancar pelaksanaan proses belajar mengajar dan tertibnya penggunaan keuangan Sekolah Dasar Negeri '+sek]],114,'gap')
 +tb([['Mengingat','Undang-undang Republik Indonesia Nomor : 15 Tahun 2004 tentang Pemeriksaan, Pengelolaan dan Tanggung jawab Keuangan Negara']],114,'gap')
 +tb([['Memperhatikan','Surat Keputusan Bupati '+kab()+' Nomor : '+atau('b_bupati','……………………………')+' tentang Pengangkatan Kepala Sekolah Dasar Negeri '+sek+' '+kec()+'-'+kab()]],114)+'</div>'
 +'<div class="c b" style="margin:14pt 0">M E M U T U S K A N</div>'
 +tb([['Menetapkan',''],['PERTAMA','Mengangkat sebagai Bendahara BOS '+sek]],114)
 +'<div style="margin-left:127pt">'+tb([['Nama',atau('bend','……………..')],['NIP',atau('nipb','………………..')],['TTL',atau('b_ttl','……………..')],['Pendidikan',atau('b_pend','........................')],['Alamat',h('b_alm')+'<br>Kec. '+kec()+' Kab. '+kab()]],103,'rapat')+'</div>'
 +'<div style="margin-top:14pt">'+tb([['KEDUA','Surat Keputusan ini berlaku sejak ditetapkan dan akan ditinjau kembali apabila terdapat kekeliruan dalam penetapannya.']],114)+'</div>'
 +'<div class="sg" style="margin-left:311pt;margin-top:41pt">'+tb([['Ditetapkan di',h('b_tpt')],['<u>Pada tanggal</u>','<u>'+tgl('b_tgl')+'</u>']],99,'rapat')+'Kepala Sekolah<div class="sp"></div><b><u>'+h('kepsek')+'</u></b><br>NIP. '+h('nipks')+'</div>');
}

function rapat(){
 const sek=h('sek'),SEK=sek.toUpperCase(),ta=h('r_ta'),KEC=esc(fv('kec').toUpperCase());
 const d=new Date(fv('r_tgl')+'T00:00:00'),ok=!isNaN(d),hari=ok?['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()]:'..........';
 const kata=ok?'<b>'+tb_(d.getDate())+'</b> Bulan <b>'+BLN[d.getMonth()]+'</b> Tahun <b>'+tb_(d.getFullYear())+'</b>':TITIK;
 const judul=t=>'<div class="c b jd">'+t+'<br>TAHUN ANGGARAN '+ta+'<br>'+SEK+' KECAMATAN '+KEC+'</div>';
 const tanggalKota=h('r_kota')+',&nbsp; '+tgl('r_surat');
 const und=lbr('sr-ba',kopSek()
  +'<div style="margin-top:14pt">'+tb([['Nomor',h('r_no')],['Lampiran','-'],['Perihal','Undangan Rapat Penyusunan RKAS Tahun Anggaran '+ta]],70,'rapat')+'</div>'
  +'<p class="gp">Kepada Yth.</p><ol class="rapat" style="margin-left:14pt"><li>Ketua Komite Sekolah</li><li>Bapak, Ibu Guru dan Staf Sekolah</li></ol><div style="padding-left:6pt">Di</div><div style="padding-left:18pt">Tempat</div>'
  +'<p class="gp b">Assalamu’alaikum Warahmatullahi Wabarakatuh,</p><p class="gp ind">Dengan hormat,</p>'
  +'<p class="j ind">Sehubungan dengan berakhirnya tahun anggaran berjalan dan dalam rangka menyusun perencanaan program sekolah yang transparan, akuntabel, serta berorientasi pada peningkatan mutu pendidikan, kami mengundang Bapak/Ibu untuk hadir dalam rapat <b>Penyusunan Rencana Kegiatan dan Anggaran Sekolah (RKAS) Tahun Anggaran '+ta+'</b> yang akan dilaksanakan pada:</p>'
  +'<div style="margin:14pt 0 0 24pt">'+tb([['Hari',hari],['Tanggal',tgl('r_tgl')],['Jam',h('r_jam')],['Tempat',h('r_tpt')],['Agenda','1. Evaluasi program kerja tahun sebelumnya.<br>2. Analisis kebutuhan berdasarkan Rapor Pendidikan.<br>3. Penyusunan rencana anggaran tahun '+ta+'.<br>4. Pembahasan usulan dari tiap unsur.']],46,'rapat')+'</div>'
  +'<p class="j ind gp">Mengingat pentingnya agenda tersebut dalam menentukan arah kebijakan sekolah selama satu tahun ke depan, kami sangat mengharapkan kehadiran Bapak/Ibu tepat pada waktunya.</p>'
  +'<p class="j ind">Demikian undangan ini kami sampaikan. Atas perhatian dan kerja samanya, kami ucapkan terima kasih.</p><p class="gp ind b">Wassalamu’alaikum Warahmatullahi Wabarakatuh.</p>'
  +'<div class="sg" style="margin-left:283pt;margin-top:18pt">'+ttd(tanggalKota+'<br>Kepala '+sek,h('kepsek'),nip('NIP : ',h('nipks')))+'</div>');
 const li=a=>'<ol class="rapat">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
 const ba=lbr('sr-ba',judul('BERITA ACARA RAPAT PENYUSUNAN RKAS')
  +'<p class="j" style="margin-top:28pt">Pada hari ini, '+hari+' Tanggal '+kata+' bertempat di <b>'+h('r_tpt')+',</b> telah dilaksanakan Rapat Penyusunan Rencana Kegiatan dan Anggaran Sekolah (RKAS) untuk Tahun Anggaran '+ta+'. Rapat dihadiri oleh Kepala Sekolah, Komite Sekolah, Bendahara, serta Dewan Guru.</p>'
  +'<div class="bab"><span>I.</span>Agenda Rapat</div><div class="isi">'+li(['Evaluasi pelaksanaan program kerja dan anggaran tahun sebelumnya.','Sinkronisasi program kerja sekolah dengan rapor pendidikan/analisis kebutuhan.','Pembahasan detail komponen pembiayaan (Honorarium, Operasional, Sarana Prasarana, dll).','Penetapan Draft RKAS Tahun Anggaran '+ta])+'</div>'
  +'<div class="bab"><span>II.</span>Hasil Keputusan Rapat</div><div class="isi">Berdasarkan hasil musyawarah dan mufakat, seluruh peserta rapat menyepakati poin-poin sebagai berikut:'
  +li(['<b>Prioritas Anggaran:</b> Alokasi anggaran tahun ini diprioritaskan untuk '+h('r_prio'),'<b>Besaran Anggaran:</b> Total pagu anggaran yang direncanakan adalah sebesar <b>Rp '+h('r_pagu')+'</b> yang bersumber dari Dana BOS Reguler','<b>Penyesuaian:</b> Apabila terdapat perubahan regulasi atau jumlah pagu definitif dari pemerintah, maka akan dilakukan revisi RKAS melalui rapat perubahan.','<b>Transparansi:</b> Dokumen RKAS yang telah disepakati akan diinput ke dalam aplikasi ARKAS dan dipublikasikan secara terbatas pada papan informasi sekolah.'])+'</div>'
  +'<div class="bab"><span>III.</span>Penutup</div><div class="isi j">Demikian Berita Acara ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya dan menjadi dasar dalam pelaksanaan pengelolaan keuangan sekolah.</div>'
  +'<div class="utuh"><div class="dua"><div><br>Mengetahui<br>'+ttd('Ketua Komite<br>'+sek,h('komite'))+'</div><div>'+ttd(tanggalKota+'<br>Bendahara<br>'+sek,h('bend'),nip('NIP : ',h('nipb')))+'</div></div>'
  +'<div class="c sg">'+ttd('Mengetahui/Menyetujui<br>Kepala '+sek,h('kepsek'),nip('NIP : ',h('nipks')))+'</div></div>');
 const hadir=lbr('sr-ba',judul('DAFTAR HADIR RAPAT PENYUSUNAN RKAS')
  +'<table class="g" style="margin-top:26pt"><thead><tr><th style="width:36pt">No</th><th>Nama Lengkap</th><th style="width:152pt">Jabatan / Unsur</th><th style="width:152pt">Tanda Tangan</th></tr></thead><tbody>'
  +baris('r_hadir').map((r,i)=>'<tr style="height:27pt"><td class="c">'+(i+1)+'</td><td>'+esc(r[0])+'</td><td>'+esc(r[1]||'')+'</td><td style="padding-left:'+(i%2?'82pt':'4pt')+'">'+(i+1)+'.</td></tr>').join('')+'</tbody></table>');
 const usul=lbr('sr-ba',judul('RENCANA ANGGARAN DAN KEGIATAN DARI MASING-MASING UNSUR')
  +'<div style="display:flex;margin-top:42pt"><div style="flex:0 0 366pt">'+tb([['Nama',''],['Unsur','']],83,'rapat')+'</div><div>Tanggal :</div></div>'
  +'<table class="g" style="margin-top:20pt"><thead><tr><th style="width:36pt">No</th><th>Uraian Yang Di Anggarkan</th><th style="width:170pt">Jumlah</th><th style="width:126pt">Keterangan</th></tr></thead><tbody>'+'<tr style="height:26.8pt"><td></td><td></td><td></td><td></td></tr>'.repeat(54)+'</tbody></table>');
 return und+ba+hadir+usul;
}
/* terbilang tanpa kata Rupiah */
const tb_=n=>terb(n).replace(/ Rupiah$/,'');

function skTim(){
 const sek=h('sek'),SEK=sek.toUpperCase(),ta=h('t_ta'),plt=h('t_plt'),K=kec(),B=kab(),BOSP='Bantuan Operasional Satuan Pendidikan (BOSP)';
 const poin=(l,t,x)=>'<div class="p"><span>'+l+'</span><div class="j">'+t+(x||'')+'</div></div>';
 const bl=(label,isi)=>'<table class="f tim"><tr><td style="width:103pt">'+label+'</td><td style="width:11pt">:</td><td class="j">'+isi+'</td></tr></table>';
 const tugas=['Merencanakan, melaksanakan, dan mengevaluasi penggunaan dana '+BOSP+' secara efektif, efisien, akuntabel, dan transparan sesuai dengan Petunjuk Teknis BOSP Tahun '+ta+'.','Menyusun Rencana Kegiatan dan Anggaran Sekolah (RKAS) atau Rencana Kerja Anggaran Madrasah (RKAM) dengan melibatkan berbagai unsur di sekolah/madrasah dan Komite Sekolah/Madrasah, serta memprioritaskan penggunaan dana untuk peningkatan mutu pembelajaran.','Melakukan pencatatan dan pembukuan seluruh penerimaan dan pengeluaran dana BOSP sesuai standar akuntansi yang berlaku dan Petunjuk Teknis BOSP Tahun '+ta+'.','Membuat dan menyampaikan laporan pertanggungjawaban penggunaan dana BOSP secara berkala dan tepat waktu melalui sistem aplikasi yang ditentukan oleh Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi atau Kementerian Agama (jika madrasah).','Melakukan sosialisasi pengelolaan BOSP kepada seluruh warga sekolah/madrasah dan Komite Sekolah/Madrasah untuk menjamin transparansi.','Memastikan tidak adanya pungutan dari peserta didik atau orang tua/wali yang terkait dengan pengelolaan BOSP.','Melakukan Inventarisasi Belanja Modal/Aset Sekolah'];
 const inv=['Membuat daftar inventaris barang sekolah, termasuk jenis, jumlah, kondisi, dan nilai barang.','Mengawasi keamanan barang inventaris sekolah, termasuk pengaturan akses dan pengawasan terhadap kehilangan atau pencurian.','Membuat Laporan: Membuat laporan inventaris barang sekolah secara berkala, termasuk laporan penggunaan, kondisi, dan nilai barang.','Mengupdate Data: Mengupdate data inventaris barang sekolah secara berkala, termasuk penambahan atau pengurangan barang.','Mengatur Pengadaan Barang: Mengatur pengadaan barang inventaris sekolah, termasuk proses pembelian, pengiriman, dan penerimaan barang.','Mengatur Penghapusan Barang: Mengatur penghapusan barang inventaris sekolah yang rusak, hilang, atau tidak dapat digunakan lagi.'];
 const sk=lbr('sr-tim',kopSek()
  +'<div class="c b" style="margin-top:28pt">SURAT KEPUTUSAN<br><u>KEPALA '+SEK+'</u></div><div class="c">Nomor : '+h('t_no')+'</div>'
  +'<div class="c b" style="margin-top:20pt">PENETAPAN TIM MANAJEMEN<br>BANTUAN OPERASIONAL SATUAN PENDIDIKAN (BOSP)<br>TAHUN ANGGARAN '+ta+'</div><div class="c b" style="margin-top:14pt"><u>KEPALA '+SEK+'</u></div>'
  +'<div style="margin:27pt 0 0 10pt">'+bl('Menimbang',poin('a.','Bahwa dalam rangka menindaklanjuti ketentuan Petunjuk Teknis Pengelolaan '+BOSP+' Tahun Anggaran '+ta+', perlu dibentuk Tim Manajemen '+BOSP+' di '+sek+' Kecamatan '+K+' Kabupaten '+B)+poin('b.','Bahwa Tim Manajemen '+BOSP+' sebagaimana dimaksud pada huruf a dipandang perlu untuk ditetapkan dengan Surat Keputusan Kepala '+sek+' Kecamatan '+K+' Kabupaten '+B))
  +bl('Mengingat',poin('1.','Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional;')+poin('2.','Peraturan Pemerintah Nomor 17 Tahun 2010 tentang Pengelolaan dan Penyelenggaraan Pendidikan sebagaimana telah diubah dengan Peraturan Pemerintah Nomor 66 Tahun 2010;')+poin('3.','Peraturan Menteri Nomor '+h('t_juknis')+' Tahun '+ta+' tentang Petunjuk Teknis (Juknis) '+BOSP+' Tahun '+ta))
  +bl('Memperhatikan','Hasil Rapat Dewan Pendidik dan Tenaga Kependidikan serta Komite '+sek+' Kecamatan '+K+' Kabupaten '+B+' pada tanggal '+tgl('t_rapat')+' tentang Pembentukan Tim Manajemen '+BOSP+' Tahun Anggaran '+ta+'.')+'</div>'
  +'<div class="c b" style="margin:21pt 0 14pt">MEMUTUSKAN</div><div style="margin-left:10pt">'
  +bl('Pertama','Membentuk Tim Manajemen '+BOSP+' Tahun Anggaran '+ta+' '+sek+' Kecamatan '+K+' Kabupaten '+B+' dengan susunan personalia sebagaimana tercantum dalam Lampiran Surat Keputusan ini.')
  +bl('Kedua','Tim Manajemen '+BOSP+' sebagaimana dimaksud pada Diktum Kesatu mempunyai tugas dan tanggung jawab sebagai berikut:<div style="margin-top:7pt">'+tugas.map((t,i)=>poin((i+1)+'.',t)).join('')+'<div style="margin-left:20pt">'+inv.map(t=>poin('❖',t)).join('')+'</div></div>')
  +bl('Ketiga','Segala biaya yang timbul sebagai akibat ditetapkannya Surat Keputusan ini tidak dibebankan pada dana '+BOSP+'.')
  +bl('Keempat','Surat Keputusan ini berlaku sejak tanggal ditetapkan, dengan ketentuan apabila di kemudian hari terdapat kekeliruan akan diperbaiki sebagaimana mestinya.')+'</div>'
  +'<div class="utuh"><div class="sg" style="margin-left:311pt;margin-top:14pt">'+tb([['Ditetapkan di',h('t_tpt')],['<u>Pada tanggal</u>','<u>'+tgl('t_tgl',1)+'</u>']],72,'rapat')+plt+' '+sek+'<div class="sp"></div><b><u>'+h('kepsek')+'</u></b><br>NIP. '+h('nipks')+'</div>'
  +'<div style="margin-top:40pt"><b>SALINAN</b> Keputusan ini disampaikan kepada Yth :<br>1.&nbsp; Tim Manajemen BOS Kabupaten '+B+'<br>2.&nbsp; Arsip</div></div>');
 const rows=baris('t_tim'),induk=r=>{const j=r[1]||'Dewan Guru',k=r[2]?'<br>('+esc(r[2])+')':'';return/^(dewan|komite)/i.test(j)?esc(j)+'<br>'+sek+k:esc(j)+' '+sek+k};
 const lamp=lbr('sr-tim',
  '<div style="margin-left:198pt;width:300pt">'+tb([['Lampiran','Keputusan Kepala '+sek]],50,'rapat')+'<div style="margin-left:63pt">'+tb([['Nomor',h('t_lno')],['Tanggal',tgl('t_ltgl')]],52,'rapat')+'</div><div style="border-top:1px solid #000;margin-top:4pt"></div></div>'
  +'<div class="c b lp" style="margin-top:36pt">SUSUNAN TIM MANAJEMEN BOS<br>'+SEK+' TAHUN ANGGARAN '+ta+'</div>'
  +'<table class="g lp" style="margin-top:18pt"><thead><tr><th style="width:28pt">No.</th><th style="width:108pt">Jabatan dalam Tim</th><th>N a m a</th><th style="width:185pt">Jabatan Induk</th></tr></thead><tbody>'
  +'<tr style="height:40pt" class="m"><td><b>1.</b></td><td><b>Penanggung Jawab</b></td><td>'+h('kepsek')+'</td><td>'+plt+' '+sek+'</td></tr>'
  +rows.map((r,i)=>'<tr style="height:31pt">'+(i?'':'<td class="m" rowspan="'+rows.length+'"><b>2.</b></td><td class="m" rowspan="'+rows.length+'"><b>Anggota</b></td>')+'<td>'+esc(r[0])+'</td><td>'+induk(r)+'</td></tr>').join('')
  +'</tbody></table><div class="utuh sg lp" style="margin-left:315pt;margin-top:26pt">'+plt+' '+sek+'<div class="sp" style="height:66pt"></div><b><u>'+h('kepsek')+'</u></b><br>NIP. '+h('nipks')+'</div>');
 return sk+lamp;
}

function koran(){
 const sek=h('k_sek'),kc=esc(kapital(fv('k_kec'))),kb=esc(kapital(fv('k_kab')));
 return lbr('sr-tk',(fv('k_kop')==PILIH.k_kop[0]?kopYys():kopSek())
 +'<div style="margin-top:18pt">'+tb([['Nomor',h('k_no')],['Hal','<b><i>Permohonan Pencetakan Rekening Koran BOSP Reguler<br>'+sek+'&nbsp; Tahun '+h('k_th')+'</i></b>']],57,'rapat lg')+'</div>'
 +'<div class="lg" style="margin:39pt 0 0 57pt"><p class="j">Yang bertandatangan di bawah ini, Kepala '+sek+' di Lingkungan Dinas Pendidikan Kecamatan '+kc+' Kabupaten '+kb+'.</p>'
 +'<p class="j g1">Dengan ini mohon Pencetakan Rekening Koran dari '+tgl('k_dari',1)+' s.d '+tgl('k_sd',1)+' oleh Pihak '+h('k_bank')+' atas nama&nbsp; '+sek+'</p>'
 +'<div class="g1">'+tb([['Nomor Rekening',h('k_rek')],['Alamat','<span style="font-family:Arial,sans-serif;font-size:11.5pt">'+h('k_alm')+'</span>']],99,'rapat lg')+'</div>'
 +'<p class="g1">Demikian surat ini kami buat, atas kerjasamanya kami ucapkan terimakasih</p></div>'
 +'<div class="c utuh" style="margin:43pt 0 0 235pt">'+kb+', '+tgl('k_tgl',1)+'<br>Kepala Sekolah<br>'+sek+'<div class="sp" style="height:66pt"></div><b><u>'+h('k_kepsek')+'</u></b></div>');
}

let pilih='bend';
const BUAT={bend:skBend,rapat:rapat,tim:skTim,koran:koran};
const ulang=()=>{const y=window.scrollY;draw();window.scrollTo(0,y)};
window.srPilih=v=>{if(DOK[v])pilih=v;draw()};
window.srIsi=(k,v)=>{if(!SEMUA[k])return;data()[k]=String(v).slice(0,4000);S.bkDirty=1;save();setTimeout(pratinjau,0)};
window.srReset=()=>{if(!confirm('Kembalikan isian surat ini ke nama contoh?'))return;DOK[pilih].isi.forEach(([,f])=>f.forEach(x=>delete data()[x[0]]));S.bkDirty=1;save();ulang()};
window.srLogo=f=>readImg(f,400,'png',d=>{data().k_logo=d;S.bkDirty=1;save();ulang()});
window.srHapusLogo=()=>{delete data().k_logo;save();ulang()};
/* hanya lembar pratinjau yang digambar ulang, supaya kursor di isian tidak hilang */
function pratinjau(){const e=$('#srLembar');if(!e)return;e.innerHTML=BUAT[pilih]();
 document.querySelectorAll('[data-sr]').forEach(i=>{if(typeof data()[i.dataset.sr]!='string'&&i!==document.activeElement)i.value=fv(i.dataset.sr)})}
const KOLOM={r_hadir:['Nama lengkap','Jabatan / unsur (boleh kosong)'],t_tim:['Nama lengkap','Jabatan induk','Keterangan (selaku)']};
const BANTU={r_prio:'Ganti teks dalam kurung siku dengan prioritas sekolah Anda.',nipks:'Kosong = baris NIP tidak diisi.',nipb:'Kosong = baris NIP tidak diisi.',b_bupati:'Kosong = dicetak titik-titik.',b_ttl:'Contoh: Kota, 1 Januari 1990',t_juknis:'Angka saja.',r_pagu:'Ketik dengan titik, contoh 100.000.000',k_alm:'Dipakai di kop dan isi surat.'};
const LEBAR=['r_prio','alamat','b_alm','k_alm'];
function daftar(k){
 const kol=KOLOM[k],rows=mentah(k);
 return'<p class="sr-hint">Satu orang satu baris, urutannya sama dengan di surat. Bisa menempel banyak nama sekaligus dari Excel ke kolom nama.</p><div style="overflow-x:auto"><table class="sr-nama"><tr><th style="width:44px">No</th>'+kol.map(t=>'<th>'+t+'</th>').join('')+'<th style="width:80px"></th></tr>'
 +rows.map((r,i)=>'<tr><td style="text-align:center">'+(i+1)+'</td>'+kol.map((t,c)=>'<td><input aria-label="'+t+' '+(i+1)+'" data-baris="'+k+'-'+i+'-'+c+'" value="'+esc(r[c]||'')+'"'+(k=='t_tim'&&c==1?' list="srJab"':'')+(c==0?' onpaste="srTempel(event,\''+k+'\','+i+')"':'')+' onchange="srSel(\''+k+'\','+i+','+c+',this.value)"></td>').join('')+'<td><button class="del" onclick="srHapus(\''+k+'\','+i+')">Hapus</button></td></tr>').join('')
 +'</table></div><button class="sec" style="margin-top:8px" onclick="srTambah(\''+k+'\')">+ Tambah orang</button>'+(k=='t_tim'?'<datalist id="srJab"><option value="Guru"><option value="Dewan Guru"><option value="OPS"><option value="Komite Sekolah"></datalist>':'');
}
const bersih=v=>String(v).replace(/[|\r\n\t]+/g,' ').trim().slice(0,100);
function simpanDaftar(k,rows){data()[k]=rows.map(r=>KOLOM[k].map((t,c)=>r[c]||'').join(' | ')).join('\n').slice(0,6000);S.bkDirty=1;save()}
window.srSel=(k,i,c,v)=>{const r=mentah(k);if(!r[i])return;r[i][c]=bersih(v);simpanDaftar(k,r);setTimeout(pratinjau,0)};
window.srTambah=k=>{const r=mentah(k);if(r.length>=60)return toast('Maksimal 60 orang');r.push([]);simpanDaftar(k,r);ulang();const e=document.querySelector('[data-baris="'+k+'-'+(r.length-1)+'-0"]');if(e)e.focus()};
window.srHapus=(k,i)=>{const r=mentah(k);if(r[i]&&r[i][0]&&!confirm('Hapus '+r[i][0]+' dari daftar?'))return;r.splice(i,1);simpanDaftar(k,r);ulang()};
window.srTempel=(e,k,i)=>{const t=(e.clipboardData||{getData:()=>''}).getData('text');if(!/[\n\t]/.test(t.trim()))return;e.preventDefault();
 const baru=t.split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split('\t').map(bersih)),r=mentah(k);r.splice(i,1,...baru);simpanDaftar(k,r.slice(0,60));ulang()};
function kolom([k,l,,j]){
 const at=' data-sr="'+k+'" onchange="srIsi(\''+k+'\',this.value)"';
 const isi=j=='s'?'<select'+at+'>'+PILIH[k].map(o=>'<option'+(o==fv(k)?' selected':'')+'>'+o+'</option>').join('')+'</select>':'<input'+(j=='d'?' type="date"':'')+' value="'+h(k)+'"'+at+'>';
 return'<label'+(LEBAR.includes(k)?' class="lebar"':'')+'>'+l+isi+(BANTU[k]?'<small class="sr-hint">'+BANTU[k]+'</small>':'')+'</label>';
}
const kartu=(no,judul,ket,isi)=>'<div class="card noprint"><h3><span class="sr-no">'+no+'</span>'+judul+'</h3>'+(ket?'<p class="sr-hint">'+ket+'</p>':'')+isi+'</div>';
window.srKe=id=>{const e=$('#'+id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})};
V.surat=()=>{
 const d=DOK[pilih],yys=pilih=='koran';
 let n=1;
 const bagian=d.isi.map(([t,f])=>{
  const ls=f.filter(x=>x[3]=='t'),biasa=f.filter(x=>x[3]!='t');
  const ket=t==UMUM[0]?'Cukup diisi sekali, dipakai di semua surat sekolah.':'';
  return kartu(++n,t,ket,(biasa.length?'<div class="frm" style="margin-top:10px">'+biasa.map(kolom).join('')+'</div>':'')+ls.map(x=>daftar(x[0])).join('')
   +(yys&&t=='Kop'?'<p><label>Logo yayasan <input type="file" accept="image/*" onchange="srLogo(this.files[0])"></label> '+(logoYys()?'<button class="del" onclick="srHapusLogo()">Hapus logo</button>':'')+'</p>':''))}).join('');
 return head('Cetak Surat','<button class="sec" onclick="srReset()">Kembalikan ke contoh</button><button class="amb" onclick="window.print()">Cetak (F4)</button>')
 +kartu(1,'Pilih surat','Isi bagian bernomor dari atas ke bawah. Hasilnya langsung berubah di pratinjau.','<div class="sr-pilih"><select id="srJenis" aria-label="Jenis surat" onchange="srPilih(this.value)">'+Object.entries(DOK).map(([k,x])=>'<option value="'+k+'"'+(k==pilih?' selected':'')+'>'+x.nm+'</option>').join('')+'</select>'+(yys&&fv('k_kop')==PILIH.k_kop[0]?'':'<button class="sec" onclick="go(\'kop\')">Atur kop sekolah</button>')+'<button class="sec" onclick="srKe(\'srLembar\')">Lihat hasil &darr;</button></div>')
 +bagian
 +kartu(++n,'Periksa hasil lalu cetak','Pilih kertas <b>F4 / Folio</b>, skala <b>100%</b>, dan matikan "Header dan footer".','<div class="sr-pilih"><button class="amb" onclick="window.print()">Cetak (F4)</button><button class="sec" onclick="srKe(\'main\')">&uarr; Kembali ke isian</button></div>')
 +'<div id="srLembar">'+BUAT[pilih]()+'</div>';
};

const S_='.sr-doc';
document.head.insertAdjacentHTML('beforeend','<style>'
+'.frm label.lebar{grid-column:1/-1}.sr-no{display:inline-grid;place-items:center;width:28px;height:28px;margin-right:10px;border-radius:50%;background:#4f46e5;color:#fff;-webkit-text-fill-color:#fff;font-size:14px}.sr-hint{display:block;margin:6px 0;color:var(--mut);font-size:12px;font-weight:400}.sr-pilih{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}.sr-pilih select{flex:1 1 280px}.sr-nama{width:100%;min-width:520px}#srLembar{overflow-x:auto;scroll-margin-top:12px}'
+S_+'{box-sizing:border-box;background:#fff;color:#000;margin:0 auto 18px;box-shadow:0 8px 30px -14px #0006;font:12pt/13.8pt "Times New Roman","Liberation Serif",serif;width:210mm;min-height:330mm;padding:15mm}'
+'.sr-bend{width:216mm}.sr-ba{font-family:"Aptos Narrow",Calibri,Carlito,sans-serif;line-height:16.8pt}.sr-tk{font-family:"Arial Narrow","Liberation Sans Narrow",Arial,sans-serif;padding:25mm}'
+S_+' p{margin:0}'+S_+' .c{text-align:center}'+S_+' .b{font-weight:700}'+S_+' .j{text-align:justify}'+S_+' .ind{text-indent:24pt}'+S_+' .gp{margin-top:16pt}'+S_+' .g1{margin-top:24pt}'+S_+' .lg,'+S_+' table.lg{line-height:19pt}'
+S_+' img.kop{display:block;width:100%;max-height:45mm;object-fit:contain}'+S_+' .sp{height:52pt}'+S_+' .jd{font-size:14pt;line-height:20pt}'
+S_+' ol{margin:0;padding-left:18pt}'+S_+' .bab{font-weight:700;margin-top:16pt}'+S_+' .bab span{display:inline-block;width:32pt}'+S_+' .isi{margin-left:32pt}'
+S_+' .dua{display:flex;justify-content:space-between;text-align:center;margin-top:18pt;padding:0 20pt}'+S_+' .sg{margin-top:0}'
+S_+' table{border-collapse:collapse;width:100%}'+S_+' table td,'+S_+' table th{background:#fff!important;position:static;vertical-align:top;color:#000}'
+S_+' table.f td{border:0;padding:0}'+S_+' table.gap{margin-bottom:14pt}'
+S_+' table.g td,'+S_+' table.g th{border:1px solid #000;padding:2pt 5pt}'+S_+' table.g th{text-align:center;font-weight:700}'+S_+'.sr-ba table.g th{background:#c5e0b3!important;print-color-adjust:exact;-webkit-print-color-adjust:exact}'
+'.sr-tim table.g th{background:#d9d9d9!important;print-color-adjust:exact;-webkit-print-color-adjust:exact}.sr-tim table.g td.m,.sr-tim table.g tr.m td{vertical-align:middle}.sr-tim .lp{font-family:Cambria,Caladea,serif;font-size:11pt;line-height:12.8pt}'
+S_+' .p{display:flex}'+S_+' .p>span{flex:0 0 18pt}'+S_+' .p>div{flex:1}'
+S_+' .yys{display:flex;align-items:center;gap:8pt;border-bottom:4px double #000;padding-bottom:4pt;text-align:center}'+S_+' .yys .lg{width:70pt}'+S_+' .yys .lg img{max-width:68pt;max-height:68pt}'+S_+' .yys .tx{flex:1;padding-right:30pt;font-family:"Times New Roman","Liberation Serif",serif}'
+S_+' .yys .a{font:700 13pt/17pt "Bookman Old Style","Times New Roman",serif}'+S_+' .yys .b{font:700 16pt/20pt "Bookman Old Style","Times New Roman",serif}'+S_+' .yys .c{font-size:9pt;line-height:12pt;font-weight:700}'+S_+' .yys .d{font-size:7.5pt;line-height:10pt}'+S_+' .yys .e{font:italic 700 7.5pt/10pt serif}'
+'@page sr-bend{size:216mm 330mm;margin:15mm}@page sr-ba{size:210mm 330mm;margin:15mm}@page sr-tim{size:210mm 330mm;margin:15mm}@page sr-tk{size:210mm 330mm;margin:25mm}'
+'@media print{#srLembar{overflow:visible}'+S_+'{width:auto!important;min-height:0;padding:0!important;margin:0;box-shadow:none;break-after:page}'+S_+':last-child{break-after:auto}.sr-bend{page:sr-bend}.sr-ba{page:sr-ba}.sr-tim{page:sr-tim}.sr-tk{page:sr-tk}'+S_+' table.g tr,'+S_+' .utuh{break-inside:avoid}body{background:#fff!important}'+S_+' table.g td[rowspan]{break-inside:auto}}'
+'</style>');
const gambar=draw;
draw=function(){gambar();const s=$('#nav .sc');if(s)s.insertAdjacentHTML('beforebegin','<div class="nv'+(page=='surat'?' on':'')+'" onclick="go(\'surat\')"><span class="ic">'+ico('mail')+'</span><span class="t">Cetak Surat</span></div>')};
draw();
})();
