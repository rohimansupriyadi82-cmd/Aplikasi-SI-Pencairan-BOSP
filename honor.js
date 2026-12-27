/* honor.js - Tanda Terima Honor & Daftar Hadir, mengikuti format SIP-BOSP */
(function(){
const H=()=>{if(!S.honor||typeof S.honor!='object')S.honor={};const h=S.honor;['org','libur','abs'].forEach(k=>{if(!h[k]||typeof h[k]!='object')h[k]={}});return h};
const N=v=>Math.max(0,+v||0),KODE=['','H','S','I','A'];
let tw=null,mode='terima',bulan=null;
const thn=()=>+S.profil.ta||new Date().getFullYear();
const isHonor=t=>/honor/i.test(t||'');
const orang=()=>S.penerima.filter(q=>!/kepala|bendahara|pihak|toko/i.test(q.jabatan||''));
function data(q){
 const o=H().org[q.nama]||{};let t=0,k='';
 Object.values(S.saved).forEach(d=>{if(d.tw==tw)d.rows.forEach(x=>{if(x.head)k=x.uraian;else if(x.pen==q.nama&&(isHonor(x.uraian)||isHonor(k)))t+=Math.round((+x.rq||0)*(+x.rh||0))})});
 return{q,ikut:o.ikut!==undefined?!!o.ikut:/honor|operator|pelatih|penjaga|tenaga/i.test(q.jabatan||''),honor:o.honor!==undefined?N(o.honor):Math.round(t/3)};
}
const dipilih=()=>orang().map(data).filter(r=>r.ikut);
function rkasHonor(){let k='',t=0;S.rkas.forEach(r=>{if(!r.kr){k=r.u;return}if(isHonor(r.u)||isHonor(k))t+=Math.round((r.tq?+r.tq[tw-1]||0:sum(r.vol.slice((tw-1)*3,tw*3)))*r.hrg)});return t}
const lk=()=>thn()+'-'+bulan;
const libur=()=>{const l=H().libur[lk()];return Array.isArray(l)?l:String(l||'').split(/\D+/).map(Number).filter(Boolean)};
const kelas=d=>{const w=new Date(thn(),bulan,d).getDay();return w==0||libur().includes(d)?'lib':w==6?'sat6':''};
const tulis=()=>{S.bkDirty=1;save();const y=window.scrollY;draw();window.scrollTo(0,y)};
window.hnOrg=(i,f,v)=>{const q=orang()[i],o=H().org[q.nama]=H().org[q.nama]||{};o[f]=f=='ikut'?!!v:N(v);tulis()};
window.hnSet=(k,v)=>{if(k=='tw'){tw=+v;bulan=(tw-1)*3}else if(k=='mode')mode=v;else if(k=='bulan')bulan=+v;else H()[k]=v;tulis()};
window.hnLibur=d=>{const l=libur(),p=l.indexOf(d);p<0?l.push(d):l.splice(p,1);H().libur[lk()]=l;tulis()};
window.hnSel=(i,d)=>{const n=dipilih()[i].q.nama,A=H().abs[lk()]=H().abs[lk()]||{},a=A[n]=A[n]||{};a[d]=KODE[(KODE.indexOf(a[d]||'')+1)%5];tulis()};
window.hnSemua=isi=>{const A=H().abs[lk()]={};if(isi){if(!confirm('Tandai semua hari kerja bulan ini HADIR untuk semua nama? Pastikan sesuai kehadiran sebenarnya.'))return;const n=new Date(thn(),bulan+1,0).getDate();dipilih().forEach(r=>{const a=A[r.q.nama]={};for(let d=1;d<=n;d++)if(!kelas(d))a[d]='H'})}tulis()};
window.hnBuka=()=>{tw=S.ctx.tw;bulan=(tw-1)*3;go('honor')};

const judul=t=>'<h4>'+t+'</h4><h2>'+esc(S.profil.nama)+'</h2>';
function terima(){
 const pj=N(H().pajak);let J=0,P=0;
 const tr=dipilih().map((r,i)=>{const j=r.honor*3,p=Math.round(j*pj/100);J+=j;P+=p;return'<tr><td class="c">'+(i+1)+'</td><td><b>'+esc(r.q.nama)+'</b><br><i>'+esc(r.q.jabatan)+'</i></td><td class="c">1 Org x 3 Bln x Rp '+rp(r.honor)+'</td><td class="r">'+rp(j)+'</td><td class="r">'+rp(p)+'</td><td class="r"><b>'+rp(j-p)+'</b></td><td class="c">'+esc(r.q.bank||'')+'<br>'+esc(r.q.rek||'')+'</td><td>'+(i+1)+'. ............</td></tr>'}).join('');
 const nm=o=>'<br><br><br><br><u>'+esc(o.nama)+'</u>';
 return'<div class="paper hn pg-hn">'+judul('TANDA TERIMA HONORARIUM PENDIDIK DAN TENAGA KEPENDIDIKAN')+'<div class="sub">TRIWULAN '+tw+' ( '+BLN[(tw-1)*3].toUpperCase()+' - '+BLN[tw*3-1].toUpperCase()+' )</div><div class="ul">TAHUN ANGGARAN '+thn()+'</div><table class="t"><tr><th>NO</th><th>NAMA PENERIMA / JABATAN</th><th>JUMLAH SATUAN (RP)</th><th>JUMLAH (RP)</th><th>PAJAK</th><th>DITERIMA</th><th>KETERANGAN</th><th>TTD</th></tr>'+tr+'<tr><td colspan="3" class="c"><b>TOTAL KESELURUHAN</b></td><td class="r"><b>'+rp(J)+'</b></td><td class="r"><b>'+rp(P)+'</b></td><td class="r"><b>'+rp(J-P)+'</b></td><td colspan="2"></td></tr></table><p><b>Terbilang:</b> <i>'+terb(J-P)+'</i></p><div class="sig"><div>Setuju dibayar,<br><b>Kepala Sekolah</b>'+nm(S.profil.kepsek)+'</div><div><i>Lunas dibayar, Tanggal: ...</i><br><b><i>Bendahara</i></b>'+nm(S.profil.bendahara)+'</div></div></div>';
}
function absen(){
 const y=thn(),n=new Date(y,bulan+1,0).getDate(),hari=Array.from({length:n},(_,i)=>i+1),A=H().abs[lk()]||{},wd=hari.filter(d=>!kelas(d)).length;
 const tr=dipilih().map((r,i)=>{const a=A[r.q.nama]||{},k={H:0,S:0,I:0,A:0};
  const sel=hari.map(d=>{const c=kelas(d),v=c?'':a[d]||'';if(k[v]!==undefined)k[v]++;return'<td class="c '+c+'"'+(c?'':' onclick="hnSel('+i+','+d+')"')+'>'+(v=='H'?'✓':esc(v))+'</td>'}).join('');
  return'<tr><td class="c"><b>'+(i+1)+'</b></td><td class="nm"><b>'+esc(r.q.nama)+'</b><br><i>'+esc(r.q.jabatan)+'</i></td>'+sel+'<td class="c">'+k.H+'</td><td class="c">'+k.S+'</td><td class="c">'+k.I+'</td><td class="c">'+k.A+'</td><td class="c"><b>'+(wd?Math.round(k.H/wd*100):0)+'%</b></td></tr>'}).join('');
 return'<div class="paper hn pg-hn">'+judul('DAFTAR HADIR HARIAN PENDIDIK DAN TENAGA KEPENDIDIKAN')+'<div class="c">NPSN: '+esc(S.profil.npsn)+'</div><div class="ul">BULAN '+BLN[bulan].toUpperCase()+' '+y+'</div><table class="t abs"><tr><th rowspan="2">NO</th><th rowspan="2">NAMA LENGKAP</th><th colspan="'+n+'">TANGGAL</th><th colspan="5">REKAP</th></tr><tr>'+hari.map(d=>'<th class="'+kelas(d)+'" onclick="hnLibur('+d+')">'+d+'</th>').join('')+'<th>H</th><th>S</th><th>I</th><th>A</th><th>%</th></tr>'+tr+'</table><p class="noprint">Klik sel: ✓ Hadir, lalu S Sakit, I Izin, A Alpa, kosong. Klik angka tanggal untuk menandai libur. Hari kerja efektif: <b>'+wd+'</b> hari.</p><div class="ttd">'+esc(H().tempat||'................')+', '+n+' '+BLN[bulan]+' '+y+'<br>Mengetahui,<br><b>Kepala Sekolah</b><br><br><br><br><u><b>'+esc(S.profil.kepsek.nama)+'</b></u></div></div>';
}
V.honor=()=>{
 if(!tw)tw=S.ctx.tw;if(bulan===null)bulan=(tw-1)*3;
 const h=H(),opt=(a,v)=>a.map(([x,l])=>'<option value="'+x+'"'+(x==v?' selected':'')+'>'+l+'</option>').join('');
 const ada=dipilih().length,r=rkasHonor(),isi=sum(dipilih().map(x=>x.honor*3));
 return head('Honor & Absensi','<button class="amb" onclick="window.print()"'+(ada?'':' disabled')+'>Cetak</button>')
 +'<div class="ctx noprint"><label>Dokumen<select onchange="hnSet(\'mode\',this.value)">'+opt([['terima','Tanda terima honor'],['absen','Absen kehadiran']],mode)+'</select></label>'
 +(mode=='terima'?'<label>Triwulan<select onchange="hnSet(\'tw\',this.value)">'+opt([1,2,3,4].map(n=>[n,'Triwulan '+n]),tw)+'</select></label><label>Pajak (%)<input type="number" min="0" style="width:80px" value="'+N(h.pajak)+'" onchange="hnSet(\'pajak\',this.value)"></label>'
 :'<label>Bulan<select onchange="hnSet(\'bulan\',this.value)">'+opt(BLN.map((b,i)=>[i,b]),bulan)+'</select></label><label>Kota<input value="'+esc(h.tempat||'')+'" onchange="hnSet(\'tempat\',this.value)"></label><button class="sec" onclick="hnSemua(1)">Hadir semua</button><button class="sec" onclick="hnSemua(0)">Kosongkan</button>')+'</div>'
 +'<div class="card noprint"><h3>Penerima honor</h3><p>Centang nama yang dicetak. Bank dan rekening diambil dari Daftar Penerima.</p><div style="overflow-x:auto"><table><tr><th>Cetak</th><th>Nama</th><th>Honor per bulan (Rp)</th></tr>'
 +orang().map((q,i)=>{const d=data(q);return'<tr><td><input type="checkbox" style="min-width:0;width:auto" '+(d.ikut?'checked':'')+' onchange="hnOrg('+i+',\'ikut\',this.checked)"></td><td>'+esc(q.nama)+'<br><small>'+esc(q.jabatan)+'</small></td><td><input type="number" min="0" value="'+d.honor+'" onchange="hnOrg('+i+',\'honor\',this.value)"></td></tr>'}).join('')+'</table></div><button class="sec" onclick="go(\'penerima\')">Tambah atau ubah nama</button></div>'
 +(mode=='terima'&&Math.abs(r-isi)>.5?'<div class="msg e noprint">Total tanda terima Rp '+rp(isi)+' berbeda dengan honor di RKAS triwulan '+tw+' Rp '+rp(r)+'.</div>':'')
 +(ada?'<div style="overflow-x:auto">'+(mode=='terima'?terima():absen())+'</div>':'<div class="msg noprint">Belum ada nama yang dicentang.</div>');
};
document.head.insertAdjacentHTML('beforeend','<style>.paper.hn h4{text-align:center;font-size:15px;margin:0}.paper.hn h2{text-align:center;font:700 30px Arial;margin:2px 0}.hn .c{text-align:center}.hn .r{text-align:right;white-space:nowrap}.hn .sub{text-align:center;font:italic 700 14px Arial}.hn .ul{display:table;margin:4px auto 16px;border-bottom:2px solid #000;font:italic 700 13px Arial;padding:0 30px 3px}.paper.hn table.t th,.paper.hn table.t td{border:1px solid #000;padding:4px 6px}.paper.hn table.t.abs td{height:46px;padding:0;min-width:20px}.paper.hn table.t.abs td.nm{padding:4px 6px;white-space:nowrap}.paper.hn table.t.abs th{font-size:11px;padding:3px 1px;cursor:pointer}.paper.hn table.t .lib{background:#f9a4a4}.paper.hn table.t .sat6{background:#dfe6ef}.abs td[onclick]{cursor:pointer}.hn .sig{display:flex;justify-content:space-between;margin:30px 80px;font-size:14px;text-align:center}.hn .ttd{margin:24px 80px 0 auto;width:260px;text-align:center;font-size:14px}@page hn{size:330mm 215mm;margin:10mm}@media print{.pg-hn{page:hn;print-color-adjust:exact;-webkit-print-color-adjust:exact}.pg-hn tr{break-inside:avoid}}</style>');
['impor','rkas','penawaran'].forEach(v=>{const asli=V[v];V[v]=()=>asli()+(S.rkas.length?'<div class="card noprint"><h3>Cetak honor dan absensi</h3><p>Tanda terima honor per triwulan dan daftar hadir tiap bulan.</p><button onclick="hnBuka()">Buka menu cetak</button></div>':'')});
const gambar=draw;
draw=function(){gambar();const s=$('#nav .sc');if(s)s.insertAdjacentHTML('beforebegin','<div class="gl">CETAK</div><div class="nv'+(page=='honor'?' on':'')+'" onclick="go(\'honor\')"><span class="ic">'+ico('doc')+'</span><span class="t">Honor &amp; Absensi</span></div>')};
draw();
})();
