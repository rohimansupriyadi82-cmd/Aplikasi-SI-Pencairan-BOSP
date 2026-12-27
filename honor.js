/* honor.js - Tanda Terima Honor & Daftar Hadir, mengikuti format SIP-BOSP */
(function(){
const H=()=>{if(!S.honor||typeof S.honor!='object')S.honor={};const h=S.honor;['org','libur','abs','eks','kel','pj'].forEach(k=>{if(!h[k]||typeof h[k]!='object')h[k]={}});return h};
const N=v=>Math.max(0,+v||0),KODE=['','H','S','I','A'];
let tw=null,mode='terima',bulan=null,kel=null;
/* Tiap kelompok punya tanda terima dan daftar hadir sendiri, tidak digabung */
const KEL={tendik:{nm:'Tenaga Kependidikan',terima:'TANDA TERIMA HONORARIUM TENAGA KEPENDIDIKAN',absen:'DAFTAR HADIR HARIAN TENAGA KEPENDIDIKAN'},
 guru:{nm:'Guru Honorer',terima:'TANDA TERIMA HONORARIUM GURU HONORER',absen:'DAFTAR HADIR HARIAN GURU HONORER'},
 tka:{nm:'TKA',terima:'TANDA TERIMA HONORARIUM PELAKSANAAN TKA',absen:'DAFTAR HADIR PETUGAS PELAKSANA TKA'},
 pramuka:{nm:'Pramuka',terima:'TANDA TERIMA HONORARIUM PELATIH PRAMUKA',absen:'DAFTAR HADIR PELATIH PRAMUKA',eks:1},
 paskibra:{nm:'Paskibra',terima:'TANDA TERIMA HONORARIUM PELATIH PASKIBRA',absen:'DAFTAR HADIR PELATIH PASKIBRA',eks:1},
 lain:{nm:'Lainnya',terima:'TANDA TERIMA HONORARIUM KEGIATAN LAINNYA',absen:'DAFTAR HADIR KEGIATAN LAINNYA',eks:1}};
const KEG=[['tka',/\bTKA\b|tes kemampuan akademi[kc]/i],['pramuka',/pramuka/i],['paskibra',/paskib|baris[\s-]*berbaris/i]];
const PERAN=[['lain',/pelatih|instruktur|ekstrakurikuler|narasumber|tukang/i],['tendik',/tenaga\s+(ke)?pendidikan|administrasi|operator|penjaga|kebersihan|pesuruh|perpustakaan|pustakawan|keamanan|satpam|tata\s+usaha|caraka|laboran/i],['guru',/\bguru\b|\bpendidik\b|wali kelas|mengajar/i]];
/* urutan: nama kegiatan pada barisnya dulu, baru judul kegiatan di atasnya */
function kelompok(utama,judulKeg){for(const daftar of [KEG,PERAN])for(const t of [utama,judulKeg])for(const [k,re] of daftar)if(re.test(t||''))return k;return'lain'}
const kelBaris=(u,k)=>{const n=norm_(namaDari(u)),p=n&&S.penerima.find(q=>norm_(q.nama)==n);return kelompok(u+' '+(p?p.jabatan||'':''),k)};
const pakaiKel=(id,auto)=>KEL[H().kel[id]]?H().kel[id]:auto;
const thn=()=>+S.profil.ta||new Date().getFullYear();
const isHonor=t=>/honor/i.test(t||'');
const orang=()=>S.penerima.filter(q=>!/kepala|bendahara|pihak|toko/i.test(q.jabatan||''));
const ROLE=/\b(HONOR|HONORARIUM|HONORER|BELANJA|GAJI|UPAH|PEMBAYARAN|JUMLAH|TOTAL|JASA|PELATIH|INSTRUKTUR|PEMBINA|NARASUMBER|PENGAWAS|PROKTOR|TEKNISI|TUTOR|JURI|PANITIA|GURU|TENAGA|PENDIDIK|KEPENDIDIKAN|OPERATOR|PENJAGA|PETUGAS|KEGIATAN|TKA|EKSTRAKURIKULER)\b/;
const norm_=n=>String(n||'').toUpperCase().split(',')[0].replace(/[^A-Z]/g,'');
const namaDari=u=>String(u||'').replace(/^\s*\d{1,3}\.\s+/,'').replace(/\s*[\(\[].*$/,'').replace(/^.*(\s[-–:]\s|\ba\.n\.?\s|\ban\.\s)/i,'').replace(/\s+\d{10,}\s*$/,'').replace(/\s+/g,' ').trim();
/* semua pembayaran kepada orang di rekening jasa, bukan hanya yang tertulis "honor" */
const JENIS=/honor|pelatih|instruktur|pembina|tutor|narasumber|pengawas|proktor|teknisi|juri|panitia|tukang|upah/i;
const BUKAN=/^\s*(\d+\.\s*)?(pendaftaran|sewa|token|langganan)\b/i;
function dariRkas(){
 let k='';const M={},out=[];
 S.rkas.forEach(r=>{if(!r.kr){k=r.u;return}
  const v=r.tq?+r.tq[tw-1]||0:sum(r.vol.slice((tw-1)*3,tw*3));if(!(v>0))return;
  const jasa=/^5\.?1\.?02\.?02/.test(r.kr);if(BUKAN.test(r.u)||!(isHonor(r.u)||(jasa&&(isHonor(k)||JENIS.test(r.u)))))return;
  const n=namaDari(r.u),isN=/[A-Za-z]{3,}/.test(n)&&!ROLE.test(n.toUpperCase()),key0=isN?n.toUpperCase():r.u,kl=kelBaris(r.u,k);let key=M[key0]&&M[key0].sat!==r.hrg?key0+'|'+r.hrg:key0;if(M[key]&&M[key].kl!==kl)key+='|'+kl;const pm=String(r.u).match(/[\(\[]([^\)\]]+)/),j=Math.round(v*r.hrg);
  if(M[key]){const o=M[key];o.j+=j;o.vol+=v;return}
  out.push(M[key]={key,kl,nama:isN?n.toUpperCase():'',jb:pm?pm[1].trim():String(isN?k:r.u).replace(/^pembayaran\s+/i,''),vol:v,un:r.sat||'',sat:r.hrg,j,rkas:1,ek:thn()+'|'+r.kk+'|'+r.u+'|'+r.hrg})});
 return out}
function semua(){
 let a=dariRkas();
 if(!a.length)a=orang().map(q=>{const o=H().org[q.nama]||{},h=N(o.honor);return{key:q.nama,nama:q.nama,jb:q.jabatan,vol:3,un:'Bln',sat:h,j:h*3,def:/honor|operator|pelatih|penjaga|tenaga/i.test(q.jabatan||''),kl:kelompok((q.jabatan||'')+' '+q.nama,'')}});
 const b=[];a.forEach(r=>{const o=H().org[r.key]||{},n=Math.floor(N(o.bagi))||1;
  if(!r.rkas||n<2||n>30||!Number.isInteger(r.vol/n)){b.push(Object.assign(r,{induk:r.key,bagi:1,vol0:r.vol}));return}
  for(let m=0;m<n;m++)b.push(Object.assign({},r,{key:m?r.key+'#'+(m+1):r.key,induk:r.key,bagi:n,bagian:m,vol0:r.vol,vol:r.vol/n,j:r.j/n,nama:m?'':r.nama}))});
 return b.map(r=>{const o=H().org[r.key]||{},nama=o.nm||r.nama||(!r.bagian&&r.ek&&(H().eks[r.ek]||{}).nm)||'',p=S.penerima.find(q=>nama&&norm_(q.nama)==norm_(nama))||{};
  const kid=(r.ek||r.key)+(r.bagian?'#'+(r.bagian+1):'');
  return Object.assign(r,{kid,kel:pakaiKel(kid,r.kl),nama,jb:o.jb||(p.jabatan||r.jb),bank:p.bank||'',rek:p.rek||'',ikut:o.ikut!==undefined?!!o.ikut:r.rkas?true:r.def})})}
const dipilih=()=>semua().filter(r=>r.ikut&&r.kel==kel);
const adaKel=k=>semua().some(r=>r.kel==k)||latih().some(r=>r.kel==k);
const pjk=()=>N(H().pj[kel]!==undefined?H().pj[kel]:H().pajak);
const lk=()=>thn()+'-'+bulan;
const libur=()=>{const l=H().libur[lk()];return Array.isArray(l)?l:String(l||'').split(/\D+/).map(Number).filter(Boolean)};
const kelas=d=>{const w=new Date(thn(),bulan,d).getDay();return w==0||libur().includes(d)?'lib':w==6?'sat6':''};
const tulis=()=>{S.bkDirty=1;save();const y=window.scrollY;draw();window.scrollTo(0,y)};
window.hnOrg=(i,f,v)=>{const r=semua()[i],o=H().org[r.key]=H().org[r.key]||{};o[f]=f=='ikut'?!!v:f=='honor'?N(v):String(v).trim().slice(0,150);tulis()};
window.hnBagi=(i,v)=>{const r=semua()[i],o=H().org[r.induk]=H().org[r.induk]||{},n=Math.max(1,Math.floor(N(v))||1);
 if(n>30||!Number.isInteger(r.vol0/n)){toast('Volume '+r.vol0+' tidak bisa dibagi rata untuk '+n+' orang');draw();return}o.bagi=n;tulis()};
window.hnSet=(k,v)=>{if(k=='tw'){tw=+v;bulan=(tw-1)*3}else if(k=='mode')mode=v;else if(k=='kel')kel=v;else if(k=='pajak')H().pj[kel]=N(v);else if(k=='bulan')bulan=+v;else H()[k]=v;tulis()};
window.hnKel=(i,v)=>{const r=semua()[i];H().kel[r.kid]=v;toast('Dipindah ke '+KEL[v].nm);tulis()};
window.hnLibur=d=>{const l=libur(),p=l.indexOf(d);p<0?l.push(d):l.splice(p,1);H().libur[lk()]=l;tulis()};
window.hnSel=(i,d)=>{const n=dipilih()[i].key,A=H().abs[lk()]=H().abs[lk()]||{},a=A[n]=A[n]||{};a[d]=KODE[(KODE.indexOf(a[d]||'')+1)%5];tulis()};
window.hnSemua=isi=>{const A=H().abs[lk()]=H().abs[lk()]||{},nm=KEL[kel].nm;
 if(!confirm(isi?'Tandai semua hari kerja bulan ini HADIR untuk kelompok '+nm+'? Pastikan sesuai kehadiran sebenarnya.':'Kosongkan absen bulan ini untuk kelompok '+nm+'?'))return;
 const n=new Date(thn(),bulan+1,0).getDate();dipilih().forEach(r=>{delete A[r.key];if(isi){const a=A[r.key]={};for(let d=1;d<=n;d++)if(!kelas(d))a[d]='H'}});tulis()};
window.hnBuka=()=>{tw=S.ctx.tw;bulan=(tw-1)*3;go('honor')};

const nipT=o=>{const v=String(o.nip||'').trim();return/[1-9]/.test(v)?'<br>NIP. '+esc(v):''};
const judul=t=>'<h4>'+t+'</h4><h2>'+esc(S.profil.nama)+'</h2>';
function terima(){
 const pj=pjk();let J=0,P=0;
 const tr=dipilih().map((r,i)=>{const j=r.j,p=Math.round(j*pj/100);J+=j;P+=p;return'<tr><td class="c">'+(i+1)+'</td><td><b>'+esc(r.nama||'................')+'</b><br><i>'+esc(r.jb)+'</i></td><td class="c">'+(/bln|bulan/i.test(r.un)?'1 Org x ':'')+r.vol+' '+esc(r.un)+' x Rp '+rp(r.sat)+'</td><td class="r">'+rp(j)+'</td><td class="r">'+rp(p)+'</td><td class="r"><b>'+rp(j-p)+'</b></td><td class="c">'+esc(r.bank)+'<br>'+esc(r.rek)+'</td><td>'+(i+1)+'. ............</td></tr>'}).join('');
 const nm=o=>'<br><br><br><br><u>'+esc(o.nama)+'</u>'+nipT(o);
 return'<div class="paper hn pg-hn">'+judul(KEL[kel].terima)+'<div class="sub">TRIWULAN '+tw+' ( '+BLN[(tw-1)*3].toUpperCase()+' - '+BLN[tw*3-1].toUpperCase()+' )</div><div class="ul">TAHUN ANGGARAN '+thn()+'</div><table class="t"><tr><th>NO</th><th>NAMA PENERIMA / JABATAN</th><th>JUMLAH SATUAN (RP)</th><th>JUMLAH (RP)</th><th>PAJAK</th><th>DITERIMA</th><th>KETERANGAN</th><th>TTD</th></tr>'+tr+'<tr><td colspan="3" class="c"><b>TOTAL KESELURUHAN</b></td><td class="r"><b>'+rp(J)+'</b></td><td class="r"><b>'+rp(P)+'</b></td><td class="r"><b>'+rp(J-P)+'</b></td><td colspan="2"></td></tr></table><p><b>Terbilang:</b> <i>'+terb(J-P)+'</i></p><div class="sig"><div>Setuju dibayar,<br><b>Kepala Sekolah</b>'+nm(S.profil.kepsek)+'</div><div><i>Lunas dibayar, Tanggal: ...</i><br><b><i>Bendahara</i></b>'+nm(S.profil.bendahara)+'</div></div></div>';
}
function absen(){
 const y=thn(),n=new Date(y,bulan+1,0).getDate(),hari=Array.from({length:n},(_,i)=>i+1),A=H().abs[lk()]||{},wd=hari.filter(d=>!kelas(d)).length;
 const tr=dipilih().map((r,i)=>{const a=A[r.key]||{},k={H:0,S:0,I:0,A:0};
  const sel=hari.map(d=>{const c=kelas(d),v=c?'':a[d]||'';if(k[v]!==undefined)k[v]++;return'<td class="c '+c+'"'+(c?'':' onclick="hnSel('+i+','+d+')"')+'>'+(v=='H'?'✓':esc(v))+'</td>'}).join('');
  return'<tr><td class="c"><b>'+(i+1)+'</b></td><td class="nm"><b>'+esc(r.nama||'................')+'</b><br><i>'+esc(r.jb)+'</i></td>'+sel+'<td class="c">'+k.H+'</td><td class="c">'+k.S+'</td><td class="c">'+k.I+'</td><td class="c">'+k.A+'</td><td class="c"><b>'+(wd?Math.round(k.H/wd*100):0)+'%</b></td></tr>'}).join('');
 return'<div class="paper hn pg-hn">'+judul(KEL[kel].absen)+'<div class="c">NPSN: '+esc(S.profil.npsn)+'</div><div class="ul">BULAN '+BLN[bulan].toUpperCase()+' '+y+'</div><table class="t abs"><tr><th rowspan="2">NO</th><th rowspan="2">NAMA LENGKAP</th><th colspan="'+n+'">TANGGAL</th><th colspan="5">REKAP</th></tr><tr>'+hari.map(d=>'<th class="'+kelas(d)+'" onclick="hnLibur('+d+')">'+d+'</th>').join('')+'<th>H</th><th>S</th><th>I</th><th>A</th><th>%</th></tr>'+tr+'</table><p class="noprint">Klik sel: ✓ Hadir, lalu S Sakit, I Izin, A Alpa, kosong. Klik angka tanggal untuk menandai libur. Hari kerja efektif: <b>'+wd+'</b> hari.</p><div class="ttd">'+esc(H().tempat||'................')+', '+n+' '+BLN[bulan]+' '+y+'<br>Mengetahui,<br><b>Kepala Sekolah</b><br><br><br><br><u><b>'+esc(S.profil.kepsek.nama)+'</b></u>'+nipT(S.profil.kepsek)+'</div></div>';
}
const opsi=(a,v)=>a.map(([x,l])=>'<option value="'+x+'"'+(x==v?' selected':'')+'>'+l+'</option>').join('');
/* dua pilihan: untuk siapa, lalu dokumen apa */
function pilihan(){
 const list=semua();
 const ks=Object.keys(KEL).filter(k=>k!='lain'||adaKel(k)||kel=='lain').map(k=>{const n=list.filter(r=>r.kel==k).length;return[k,KEL[k].nm+(n?' ('+n+')':' (kosong)')]});
 const dok=[['terima','Tanda terima honor'],['absen','Daftar hadir']];if(KEL[kel].eks)dok.push(['ekskul','Tanda terima per pertemuan']);
 return'<label>Honor untuk<select id="hnKelPilih" onchange="hnSet(\'kel\',this.value)">'+opsi(ks,kel)+'</select></label><label>Dokumen<select id="hnModePilih" onchange="hnSet(\'mode\',this.value)">'+opsi(dok,mode)+'</select></label>';
}
V.honor=()=>{
 if(!tw)tw=S.ctx.tw;if(bulan===null)bulan=(tw-1)*3;
 if(!KEL[kel])kel=Object.keys(KEL).find(k=>semua().some(r=>r.kel==k))||'tendik';
 if(mode=='ekskul'&&!KEL[kel].eks)mode='terima';
 if(mode=='absen')tw=Math.floor(bulan/3)+1;
 if(mode=='ekskul')return ekskul();
 const h=H(),list=semua(),ada=list.filter(x=>x.ikut&&x.kel==kel).length,auto=list.some(x=>x.rkas),nm=KEL[kel].nm;
 const isian=(i,f,v,t)=>'<input'+(t?' type="number" min="0"':'')+' value="'+esc(v)+'" onchange="hnOrg('+i+',\''+f+'\',this.value)">';
 const pindah=(i,v)=>'<select style="min-width:200px" onchange="hnKel('+i+',this.value)">'+opsi(Object.keys(KEL).map(k=>[k,KEL[k].nm]),v)+'</select>';
 const baris=list.map((r,i)=>r.kel!=kel?'':'<tr><td><input type="checkbox" style="min-width:0;width:auto" '+(r.ikut?'checked':'')+' onchange="hnOrg('+i+',\'ikut\',this.checked)"></td><td>'+isian(i,'nm',r.nama)+'</td><td>'+isian(i,'jb',r.jb)+'</td><td>'+pindah(i,r.kel)+'</td>'+(auto?'<td>'+r.vol+' '+esc(r.un)+'</td><td>'+(r.bagian?'':'<input type="number" min="1" style="width:70px" value="'+r.bagi+'" onchange="hnBagi('+i+',this.value)">')+'</td>':'')+'<td class="n">'+(auto?rp(r.j):isian(i,'honor',r.sat,1))+'</td></tr>').join('');
 return head('Honor & Absensi','<button class="amb" onclick="window.print()"'+(ada?'':' disabled')+'>Cetak</button>')
 +'<div class="ctx noprint">'+pilihan()
 +(mode=='terima'?'<label>Triwulan<select onchange="hnSet(\'tw\',this.value)">'+opsi([1,2,3,4].map(n=>[n,'Triwulan '+n]),tw)+'</select></label><label>Pajak (%)<input type="number" min="0" style="width:80px" value="'+pjk()+'" onchange="hnSet(\'pajak\',this.value)"></label>'
 :'<label>Bulan<select onchange="hnSet(\'bulan\',this.value)">'+opsi(BLN.map((b,i)=>[i,b]),bulan)+'</select></label><label>Kota<input value="'+esc(h.tempat||'')+'" onchange="hnSet(\'tempat\',this.value)"></label><button class="sec" onclick="hnSemua(1)">Hadir semua</button><button class="sec" onclick="hnSemua(0)">Kosongkan</button>')+'</div>'
 +kartuTtd()
 +'<div class="card noprint"><h3>Penerima honor '+nm+', triwulan '+tw+'</h3><p>'+(auto?'Dibaca otomatis dari RKAS. Lengkapi nama dan hapus centang yang tidak perlu. Salah kelompok? Ganti di kolom Kelompok. Bila satu baris untuk beberapa orang, isi kolom Dibagi.'+(KEL[kel].eks?' Pelatih juga punya tanda terima per pertemuan: pakai salah satu saja agar tidak dobel.':''):'RKAS triwulan '+tw+' tidak memuat baris honor, jadi dipakai Daftar Penerima. Isi honor per bulan.')+'</p>'
 +(baris?'<div style="overflow-x:auto"><table><tr><th>Cetak</th><th>Nama</th><th>Jabatan</th><th>Kelompok</th>'+(auto?'<th>Volume</th><th>Dibagi (orang)</th>':'')+'<th>'+(auto?'Jumlah (Rp)':'Honor per bulan (Rp)')+'</th></tr>'+baris+'</table></div>':'<div class="msg">Tidak ada honor '+nm+' di triwulan '+tw+'. Pilih kelompok atau triwulan lain.</div>')+'</div>'
 +(ada?'<div style="overflow-x:auto">'+(mode=='terima'?terima():absen())+'</div>':baris?'<div class="msg noprint">Belum ada nama yang dicentang.</div>':'');
};
document.head.insertAdjacentHTML('beforeend','<style>.paper.hn h4{text-align:center;font-size:15px;margin:0}.paper.hn h2{text-align:center;font:700 30px Arial;margin:2px 0}.hn .c{text-align:center}.hn .r{text-align:right;white-space:nowrap}.hn .sub{text-align:center;font:italic 700 14px Arial}.hn .ul{display:table;margin:4px auto 16px;border-bottom:2px solid #000;font:italic 700 13px Arial;padding:0 30px 3px}.paper.hn table.t th,.paper.hn table.t td{border:1px solid #000;padding:4px 6px}.paper.hn table.t.abs td{height:46px;padding:0;min-width:20px}.paper.hn table.t.abs td.nm{padding:4px 6px;white-space:nowrap}.paper.hn table.t.abs th{font-size:11px;padding:3px 1px;cursor:pointer}.paper.hn table.t .lib{background:#f9a4a4}.paper.hn table.t .sat6{background:#dfe6ef}.abs td[onclick]{cursor:pointer}.hn .sig{display:flex;justify-content:space-between;margin:30px 80px;font-size:14px;text-align:center}.hn .ttd{margin:24px 80px 0 auto;width:260px;text-align:center;font-size:14px}@page hn{size:330mm 215mm;margin:10mm}@media print{.pg-hn{page:hn;print-color-adjust:exact;-webkit-print-color-adjust:exact}.pg-hn tr{break-inside:avoid}}</style>');
['impor','rkas','penawaran'].forEach(v=>{const asli=V[v];V[v]=()=>asli()+(S.rkas.length?'<div class="card noprint"><h3>Cetak honor dan absensi</h3><p>Tanda terima honor per triwulan dan daftar hadir tiap bulan.</p><button onclick="hnBuka()">Buka menu cetak</button></div>':'')});
const impor=applyImp;
applyImp=function(a){const x=IMP,isi={};['kepsek','bendahara'].forEach(k=>{const e=document.getElementById('hn_'+k);isi[k]=e?e.value.trim():'';const q=document.getElementById('hn_nip_'+k);isi['nip_'+k]=q?q.value.trim():null});impor(a);if(IMP!==x){if(x.type=='pdf')pakaiTtd(x.ttd,isi);tw=null;bulan=null;kel=null;draw()}};
/* Nama Kepala Sekolah & Bendahara dari blok tanda tangan PDF RKAS */
async function bacaTtd(buf){
 const pdf=await pdfjsLib.getDocument({data:new Uint8Array(buf)}).promise;
 for(let p=pdf.numPages;p>0&&p>pdf.numPages-2;p--){ /* tanda tangan ada di halaman akhir */
  const tc=await(await pdf.getPage(p)).getTextContent();
  const W=tc.items.filter(i=>i.str.trim()).map(i=>({t:i.str.trim(),x:i.transform[4],x1:i.transform[4]+i.width,y:i.transform[5]})).sort((a,b)=>b.y-a.y||a.x-b.x);
  const L=[];W.forEach(w=>{let l=L.find(l=>Math.abs(l.y-w.y)<3);if(!l)L.push(l={y:w.y,w:[]});l.w.push(w)});
  /* tiap baris dipecah per kolom berdasarkan jarak antar tulisan */
  L.forEach(l=>{l.s=[];l.w.sort((a,b)=>a.x-b.x).forEach(w=>{const g=l.s[l.s.length-1];if(g&&w.x-g.x1<18){g.t+=' '+w.t;g.x1=w.x1}else l.s.push({t:w.t,x:w.x,x1:w.x1})})});
  const hasil={},tengah=g=>(g.x+g.x1)/2;
  const jabatan=/^((mengetahui|menyetujui)\W+)?(kepala\s+sekolah|bendahara(\s+(sekolah|bos|bosp))?|komite\s+sekolah)\W*$/i;
  [['kepsek',/kepala\s+sekolah/i],['bendahara',/bendahara/i]].forEach(([k,re])=>{
   for(let i=0;i<L.length&&!hasil[k];i++){const lab=L[i].s.find(g=>jabatan.test(g.t)&&re.test(g.t));if(!lab)continue;
    /* tulisan di bawah jabatan pada kolom yang sama; NIP boleh tidak ada */
    const bawah=[];for(let j=i+1;j<L.length&&L[i].y-L[j].y<170;j++){const t=L[j].s.filter(g=>Math.abs(tengah(g)-tengah(lab))<120).map(g=>g.t).join(' ').trim();if(t)bawah.push(t)}
    const n=bawah.findIndex(t=>/[A-Za-z]{3}/.test(t)&&!/^NIP\b|:|halaman|kertas kerja/i.test(t)&&!jabatan.test(t));if(n<0)continue;
    const nip=bawah.slice(n+1,n+4).find(t=>/^NIP\b/i.test(t)||/^[\d .\-]{8,}$/.test(t));
    hasil[k]={nama:bawah[n].replace(/^[\s(_]+|[\s)_]+$/g,''),nip:nip?nip.replace(/^NIP[\s.:]*/i,'').trim():''}}});
  if(hasil.kepsek||hasil.bendahara)return hasil}
 return null}
const urai=parsePDF;
parsePDF=async function(buf){const salin=buf.slice(0),x=await urai(buf);try{x.ttd=await bacaTtd(salin)}catch(e){console.warn(e)}return x};
const lihat=V.impor;
V.impor=()=>{let h=lihat();const x=IMP;if(x&&x.type=='pdf'){const t=x.ttd||{},f=(k,l)=>'<label>'+l+(t[k]?' (dari PDF)':' (tidak terbaca, periksa)')+'<input id="hn_'+k+'" value="'+esc(t[k]?t[k].nama:S.profil[k].nama)+'"></label><label>NIP '+l+'<input id="hn_nip_'+k+'" value="'+esc(t[k]?t[k].nip:/[1-9]/.test(S.profil[k].nip||'')?S.profil[k].nip:'')+'"></label>';
  const kartu='<h3 style="margin:16px 0 8px">Penanda tangan</h3><div class="frm">'+f('kepsek','Kepala Sekolah')+f('bendahara','Bendahara')+'</div>';
  h=h.replace('Nama kepala sekolah dan bendahara tidak diubah (silakan cek di Profil &amp; Data).','Periksa juga nama Kepala Sekolah dan Bendahara.').replace('<p class="msg">RKAS lama diganti.',kartu+'<p class="msg">RKAS lama diganti.')}
 return h};
function pakaiTtd(t,isi){
 [['kepsek','Kepala Sekolah'],['bendahara','Bendahara']].forEach(([k,jab])=>{
  const o=S.profil[k]=Object.assign({},S.profil[k]),nama=isi[k],baca=t&&t[k];if(!nama)return;
  if(norm_(nama)!=norm_(o.nama)){o.ktp='';o.sk='';o.nip=''} /* orang berbeda: data lama tidak dipakai */
  o.nama=nama;if(baca&&baca.nip)o.nip=baca.nip;if(isi['nip_'+k]!=null)o.nip=isi['nip_'+k];
  if(!S.penerima.some(q=>norm_(q.nama)==norm_(nama))){const c=S.penerima.find(q=>q.jabatan==jab&&/^NAMA /.test(q.nama));
   if(c)Object.assign(c,{nama,nip:o.nip,rek:'',bank:''});else S.penerima.push({nama,jabatan:jab,nip:o.nip,rek:'',bank:'',npwp:''})}});
 save()}
/* minta browser tidak menghapus data otomatis, dan samakan data bila aplikasi terbuka di dua tab */
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
window.addEventListener('storage',e=>{if(e.key!='bosp_app_v1'||!e.newValue)return;try{S=jsonSafe(e.newValue);norm();sanitize();draw()}catch(x){console.warn(x)}});
/* isi penanda tangan langsung dari menu Honor, tanpa mengimpor ulang RKAS */
function kartuTtd(){
 const f=(k,l)=>{const n=S.profil[k].nama||'';return'<label>'+l+'<input value="'+esc(/^NAMA /.test(n)?'':n)+'" placeholder="Ketik nama lengkap dan gelar" onchange="hnTtd(\''+k+'\',this.value)"></label><label>NIP '+l+'<input value="'+esc(/[1-9]/.test(S.profil[k].nip||'')?S.profil[k].nip:'')+'" placeholder="Kosongkan bila tidak punya" onchange="hnNip(\''+k+'\',this.value)"></label>'};
 const contoh=['kepsek','bendahara'].some(k=>/^NAMA /.test(S.profil[k].nama||''));
 return'<div class="card noprint"><h3>Penanda tangan</h3>'+(contoh?'<div class="msg e">Nama masih data contoh. Pilih PDF RKAS atau ketik namanya.</div>':'')+'<div class="frm">'+f('kepsek','Kepala Sekolah')+f('bendahara','Bendahara')+'</div><p><label>Ambil nama dari PDF RKAS (data lain tidak berubah): <input type="file" accept=".pdf" onchange="hnPdf(this.files[0])"></label></p></div>'}
window.hnTtd=(k,v)=>{pakaiTtd(null,{[k]:v.trim().slice(0,150)});S.bkDirty=1;tulis()};
window.hnNip=(k,v)=>{S.profil[k]=Object.assign({},S.profil[k],{nip:v.trim().slice(0,40)});S.bkDirty=1;tulis()};
window.hnPdf=async f=>{if(!f)return;try{
  pdfjsLib.GlobalWorkerOptions.workerSrc='pdf.worker.js';
  const t=await bacaTtd(await f.arrayBuffer());
  if(!t){toast('Nama tidak terbaca dari PDF ini. Ketik namanya di kolom.');return}
  pakaiTtd(t,{kepsek:t.kepsek?t.kepsek.nama:'',bendahara:t.bendahara?t.bendahara.nama:''});S.bkDirty=1;tulis();
  toast(t.kepsek&&t.bendahara?(t.kepsek.nip&&t.bendahara.nip?'Nama dan NIP terisi':'Nama terisi, ada NIP yang tidak terbaca. Periksa.'):'Hanya satu nama terbaca. Lengkapi yang lain.')
 }catch(e){console.warn(e);toast('PDF tidak bisa dibaca. Ketik namanya di kolom.')}};
/* ---------- Tanda terima pelatih ekskul, per pertemuan, dari RKAS ---------- */
let bentuk='lembar';
function latih(){
 let keg='';const out=[];
 S.rkas.forEach(r=>{if(!r.kr){keg=r.u;return}
  if(!/^5\.?1\.?02\.?02/.test(r.kr)||!/pelatih|instruktur|pembina|tutor/i.test(r.u))return;
  const v=r.tq?+r.tq[tw-1]||0:sum(r.vol.slice((tw-1)*3,tw*3)),n=Math.min(60,Math.floor(v+1e-6));
  const id=thn()+'|'+r.kk+'|'+r.u+'|'+r.hrg;
  if(n>0)out.push({key:id,kel:pakaiKel(id,kelBaris(r.u,keg)),u:r.u,keg,n,un:r.sat||'',hrg:r.hrg})});
 return out}
const dataE=k=>{const e=H().eks[k]=H().eks[k]||{};e.p=e.p||{};return e};
window.hnEks=(i,j,f,v)=>{const e=dataE(latih()[i].key),t=String(v).trim().slice(0,150);if(j<0)e[f]=t;else{const k=tw+'-'+j;(e.p[k]=e.p[k]||{})[f]=t}tulis()};
window.hnBentuk=v=>{bentuk=v;draw()};
const tglId=v=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||'');if(!m)return'..............................';const d=new Date(+m[1],m[2]-1,+m[3]);return['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()]+', '+d.getDate()+' '+BLN[d.getMonth()]+' '+m[1]};
const pajakE=j=>Math.round(j*N(H().pajakEks)/100);
const ttdE=(atas,nama,ekor)=>'<div>'+atas+'<br><br><br><br><u><b>'+esc(nama||'..............................')+'</b></u>'+(ekor||'')+'</div>';
const kepalaE=r=>judul('TANDA TERIMA HONOR '+esc(r.u.replace(/^\s*honor(arium)?\s+/i,'').toUpperCase()))+'<div class="sub">TRIWULAN '+tw+' &ndash; TAHUN ANGGARAN '+thn()+'</div>';
const sigE=penerima=>'<div class="sig tiga">'+ttdE('Mengetahui,<br><b>Kepala Sekolah</b>',S.profil.kepsek.nama,nipT(S.profil.kepsek))+ttdE('Lunas dibayar,<br><b>Bendahara</b>',S.profil.bendahara.nama,nipT(S.profil.bendahara))+(penerima===null?'':ttdE('Yang menerima,<br><b>Pelatih/Instruktur</b>',penerima))+'</div>';
function lembarE(r){
 const e=H().eks[r.key]||{},P=e.p||{},p=pajakE(r.hrg);
 return Array.from({length:r.n},(_,j)=>{const d=P[tw+'-'+j]||{},nama=d.nm||e.nm||'';
  const b=(l,v)=>'<tr><td style="width:170px">'+l+'</td><td style="width:12px">:</td><td>'+v+'</td></tr>';
  return'<div class="paper hn pg-hn kw">'+kepalaE(r)+'<table class="isi">'+b('Nama pelatih','<b>'+esc(nama||'..............................')+'</b>')+b('Kegiatan',esc(r.keg))+b('Pertemuan ke',(j+1)+' dari '+r.n)+b('Hari / tanggal',tglId(d.tgl))+b('Materi latihan',esc(d.mat||'..............................'))+b('Honor','Rp '+rp(r.hrg))+b('Pajak','Rp '+rp(p))+b('Diterima','<b>Rp '+rp(r.hrg-p)+'</b>')+b('Terbilang','<i>'+terb(r.hrg-p)+'</i>')+'</table>'+sigE(nama)+'</div>'}).join('')}
function rekapE(r){
 const e=H().eks[r.key]||{},P=e.p||{},p=pajakE(r.hrg);
 const tr=Array.from({length:r.n},(_,j)=>{const d=P[tw+'-'+j]||{};return'<tr><td class="c">'+(j+1)+'</td><td>'+tglId(d.tgl)+'</td><td><b>'+esc(d.nm||e.nm||'................')+'</b></td><td>'+esc(d.mat||'')+'</td><td class="r">'+rp(r.hrg)+'</td><td class="r">'+rp(p)+'</td><td class="r">'+rp(r.hrg-p)+'</td><td class="ttdk">'+(j+1)+'. ..........</td></tr>'}).join('');
 return'<div class="paper hn pg-hn">'+kepalaE(r)+'<div class="c" style="margin-bottom:10px">'+esc(r.keg)+'</div><table class="t"><tr><th>NO</th><th>HARI / TANGGAL</th><th>NAMA PELATIH</th><th>MATERI</th><th>HONOR</th><th>PAJAK</th><th>DITERIMA</th><th>TTD</th></tr>'+tr+'<tr><td colspan="4" class="c"><b>TOTAL '+r.n+' PERTEMUAN</b></td><td class="r"><b>'+rp(r.n*r.hrg)+'</b></td><td class="r"><b>'+rp(r.n*p)+'</b></td><td class="r"><b>'+rp(r.n*(r.hrg-p))+'</b></td><td></td></tr></table><p><b>Terbilang:</b> <i>'+terb(r.n*(r.hrg-p))+'</i></p>'+sigE(null)+'</div>'}
function ekskul(){
 const semuaL=latih(),list=semuaL.filter(r=>r.kel==kel),opt=opsi;
 const inp=(i,j,f,v,t,x)=>'<input type="'+(t||'text')+'" value="'+esc(v||'')+'" '+(x||'')+' onchange="hnEks('+i+','+j+',\''+f+'\',this.value)">';
 const bln=m=>String(m).padStart(2,'0'),batas='min="'+thn()+'-'+bln(tw*3-2)+'-01" max="'+thn()+'-'+bln(tw*3)+'-'+new Date(thn(),tw*3,0).getDate()+'"';
 const isian=semuaL.map((r,i)=>{if(r.kel!=kel)return'';const e=H().eks[r.key]||{},P=e.p||{};
  return'<div class="card noprint"><h3>'+esc(r.u)+'</h3><p>'+esc(r.keg)+'. Dari RKAS: <b>'+r.n+' pertemuan</b> ('+esc(r.un)+') x Rp '+rp(r.hrg)+' = <b>Rp '+rp(r.n*r.hrg)+'</b></p><p><label>Nama pelatih '+inp(i,-1,'nm',e.nm)+'</label></p><div style="overflow-x:auto"><table><tr><th>Ke</th><th>Tanggal</th><th>Materi latihan</th><th>Pelatih lain (bila berbeda)</th></tr>'
  +Array.from({length:r.n},(_,j)=>{const d=P[tw+'-'+j]||{};return'<tr><td class="n">'+(j+1)+'</td><td>'+inp(i,j,'tgl',d.tgl,'date',batas)+'</td><td>'+inp(i,j,'mat',d.mat)+'</td><td>'+inp(i,j,'nm',d.nm)+'</td></tr>'}).join('')+'</table></div></div>'}).join('');
 return head('Honor & Absensi','<button class="amb" onclick="window.print()"'+(list.length?'':' disabled')+'>Cetak</button>')
 +'<div class="ctx noprint">'+pilihan()+'<label>Triwulan<select onchange="hnSet(\'tw\',this.value)">'+opt([1,2,3,4].map(n=>[n,'Triwulan '+n]),tw)+'</select></label><label>Bentuk<select onchange="hnBentuk(this.value)">'+opt([['lembar','Satu tanda terima per pertemuan'],['rekap','Rekap semua pertemuan']],bentuk)+'</select></label><label>Pajak (%)<input type="number" min="0" style="width:80px" value="'+N(H().pajakEks)+'" onchange="hnSet(\'pajakEks\',this.value)"></label></div>'
 +kartuTtd()+(list.length?isian+list.map(bentuk=='rekap'?rekapE:lembarE).join(''):'<div class="msg noprint">RKAS tidak memuat honor pelatih '+KEL[kel].nm+' di triwulan '+tw+'. Pilih kelompok atau triwulan lain.</div>')}
document.head.insertAdjacentHTML('beforeend','<style>.paper.hn.kw h2{font-size:22px}.paper.hn table.isi{margin:6px 40px;width:auto;font-size:13px}.paper.hn table.isi td{border:0;padding:2px 4px;background:#fff}.paper.hn .sig.tiga{margin:14px 30px 0;font-size:13px}.paper.hn table.t td.ttdk{height:38px;white-space:nowrap}@media print{.paper.hn.kw{line-height:1.2;padding:0 0 3mm}.paper.hn.kw h4{font-size:13px}.paper.hn.kw h2{font-size:18px;margin:0}.paper.hn.kw .sub{font-size:12px}.paper.hn.kw .ul,.paper.hn.kw .sub{margin-bottom:0}.paper.hn.kw table.isi{font-size:11.5px;margin:4px 40px}.paper.hn.kw table.isi td{padding:0 4px;line-height:1.25}.paper.hn.kw .sig.tiga{margin-top:6px;font-size:12px}.paper.hn.kw{break-inside:avoid;page-break-inside:avoid;margin-bottom:6mm;border-bottom:1px dashed #888}.hn .sig{break-inside:avoid}}</style>');
const gambar=draw;
draw=function(){gambar();const s=$('#nav .sc');if(s)s.insertAdjacentHTML('beforebegin','<div class="gl">CETAK</div><div class="nv'+(page=='honor'?' on':'')+'" onclick="go(\'honor\')"><span class="ic">'+ico('doc')+'</span><span class="t">Honor &amp; Absensi</span></div>')};
draw();
})();
