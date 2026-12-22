/* cerdas.js - pemeriksa otomatis, pengingat cadangan, grafik, usulan pajak, mode aplikasi HP */
(function(){
const rpx=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const dana=()=>(+S.dana.silpa||0)+(+S.dana.t1||0)+(+S.dana.t2||0);
document.head.insertAdjacentHTML('beforeend','<style>.cx{margin-top:14px}.cx .b{display:flex;gap:8px;padding:8px 12px;border-radius:10px;margin:6px 0;font-size:13px;color:#14532d;background:#dcfce7}.cx .b.x{color:#7f1d1d;background:#fee2e2}.cx .g{display:grid;grid-template-columns:minmax(90px,1fr) 2fr auto;gap:10px;align-items:center;font-size:13px;margin:8px 0}.cx .g i{display:block;height:14px;border-radius:9px;background:linear-gradient(90deg,#6366f1,#06b6d4)}.cx table{width:100%;font-size:13px;border-collapse:collapse}.cx td{padding:6px;border-bottom:1px solid #8883}@media print{.cx{display:none!important}}</style>');

/* 1. Pemeriksa otomatis */
function periksa(){
 const d=S.doc,p=S.profil;if(!d)return[];
 const c=calc(d),baris=d.rows.map((x,i)=>({x,i,n:x.head?0:c.o[i].rj})).filter(r=>r.n>0);
 const tanpaNama=baris.filter(r=>!r.x.pen).length;
 const kosong=[...new Set(baris.filter(r=>r.x.cara!='Tunai'&&r.x.pen).map(r=>r.x.pen))].filter(n=>!String((S.penerima.find(q=>q.nama==n)||{}).rek||'').trim());
 const pin=baris.filter(r=>r.x.cara=='Tunai'||r.x.cara=='Non Tunai').reduce((a,r)=>a+r.n,0);
 const lain=Object.keys(S.saved).filter(k=>k!=key(d.tw,d.pc)).reduce((a,k)=>a+calc(S.saved[k]).tot,0),sisa=dana()-lain;
 const no=noSurat();
 return[
  [!String(p.rek||'').trim(),'Rekening sekolah terisi','Rekening sekolah di Profil masih kosong'],
  [kosong.length,'Rekening penerima non tunai terisi','Rekening kosong: '+kosong.join(', ')],
  [tanpaNama,'Semua belanja sudah punya penerima',tanpaNama+' belanja belum dipilih penerimanya'],
  [Math.abs(pin-c.tot)>.5,'Total Pinbuk sama dengan penawaran','Total Pinbuk '+rpx(pin)+' berbeda dengan penawaran '+rpx(c.tot)],
  [c.tot>sisa+.5,'Belanja masih dalam sisa dana','Belanja '+rpx(c.tot)+' melebihi sisa dana '+rpx(sisa)],
  [/\.\.\.\.|…/.test(no),'Nomor surat lengkap','Nomor surat masih “....”']];
}
const esc2=t=>String(t).replace(/[&<>"]/g,m=>'&#'+m.charCodeAt(0)+';');
function kartuPeriksa(){
 const a=periksa();if(!a.length)return'';const n=a.filter(r=>r[0]).length;
 return'<div class="card cx noprint"><h3>'+(n?'🔴 '+n+' hal perlu diperiksa':'🟢 Siap dicetak')+'</h3>'+a.map(([salah,ok,no])=>'<div class="b'+(salah?' x':'')+'">'+(salah?'✖':'✔')+' <span>'+esc2(salah?no:ok)+'</span></div>').join('')+'</div>';
}
const eks=window.exportXLSX;
window.exportXLSX=function(){const s=periksa().filter(r=>r[0]).map(r=>'• '+r[2]);if(s.length&&!confirm('Pemeriksa otomatis menemukan:\n'+s.join('\n')+'\n\nTetap ekspor?'))return;return eks.apply(this,arguments)};

/* 2. Pengingat cadangan */
function ingat(){
 const hari=S.lastBackup?Math.floor((Date.now()-S.lastBackup)/864e5):null;
 if(!Object.keys(S.saved).length&&!S.bkDirty)return'';if(!S.bkDirty&&hari!==null&&hari<7)return'';
 return'<div class="cx noprint"><div class="b x">💾 <span><b>Cadangkan data Anda.</b> '+(hari===null?'Belum pernah mengunduh cadangan.':'Cadangan terakhir '+hari+' hari lalu.')+' <button class="sec" onclick="bk()">Unduh cadangan</button></span></div></div>';
}

/* 3. Grafik */
function grafik(){
 const tw=[0,0,0,0],jenis={};
 Object.values(S.saved).forEach(d=>{const c=calc(d);tw[d.tw-1]+=c.tot;let k='Lainnya';d.rows.forEach((x,i)=>{if(x.head)k=x.uraian;else if(c.o[i].rj>0)jenis[k]=(jenis[k]||0)+c.o[i].rj})});
 const batang=a=>{const m=Math.max(1,...a.map(r=>r[1]));return a.map(([l,v])=>'<div class="g"><span>'+esc2(l)+'</span><span><i style="width:'+v*100/m+'%"></i></span><b>'+rpx(v)+'</b></div>').join('')};
 const top=Object.entries(jenis).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return'<div class="card cx"><h3>📊 Penyerapan per triwulan</h3>'+batang(tw.map((v,i)=>['Triwulan '+(i+1),v]))+'<h3>🏆 Jenis belanja terbesar</h3>'+(top.length?batang(top):'<p>Muncul setelah ada penawaran tersimpan.</p>')+'</div>';
}

/* 4. Usulan pajak. Belanja barang BOSP: PPN 11% bila di atas Rp2 juta (sekolah negeri), tanpa PPh 22. Jasa: PPh 23 2% (4% tanpa NPWP). */
let pkp=true,usul=[];const jns={};
function hitung(){
 const d=S.doc,c=calc(d),negeri=/negeri/i.test(S.profil.status||'');
 const a=d.rows.map((x,i)=>({x,i,n:x.head?0:c.o[i].rj})).filter(r=>r.n>0);
 a.forEach(r=>r.j=jns[r.i]||(/^5\.1\.02\.01/.test(r.x.kr||'')?'barang':''));
 const dpp=n=>pkp?n*100/111:n,grup={};
 a.forEach(r=>{if(r.j=='barang'){const g=r.x.pen||'#'+r.i;grup[g]=(grup[g]||0)+dpp(r.n)}});
 a.forEach(r=>{const jasa=r.j=='jasa'||r.j=='jasa4';
  r.ppn=pkp&&negeri&&((r.j=='barang'&&grup[r.x.pen||'#'+r.i]>2e6+.5)||(jasa&&dpp(r.n)>2e6+.5))?Math.round(dpp(r.n)*.11):0;
  r.pph=jasa?Math.round(dpp(r.n)*(r.j=='jasa4'?.04:.02)):0});
 return a;
}
function kartuPajak(){
 if(!S.doc)return'';usul=hitung();
 return'<div class="card cx noprint"><h3>🧮 Usulan pajak</h3><label><input type="checkbox" '+(pkp?'checked':'')+' onchange="cxPkp(this.checked)"> Toko/penyedia PKP (harga sudah termasuk PPN)</label><div style="overflow-x:auto"><table>'
 +usul.map((r,k)=>'<tr><td>'+esc2(r.x.uraian||'')+'<br><small>'+esc2(r.x.pen||'belum ada penerima')+' • '+rpx(r.n)+'</small></td><td><select onchange="cxJenis('+r.i+',this.value)">'+[['','Pilih jenis'],['barang','Barang'],['jasa','Jasa'],['jasa4','Jasa tanpa NPWP'],['lain','Lain / tanpa usulan']].map(([v,l])=>'<option value="'+v+'"'+(r.j==v?' selected':'')+'>'+l+'</option>').join('')+'</select></td><td>PPN '+rpx(r.ppn)+'<br>PPh 23 '+rpx(r.pph)+'</td><td>'+(r.j&&r.j!='lain'?'<button class="sec" onclick="cxPakai('+k+')">Pakai</button>':'')+'</td></tr>').join('')
 +'</table></div><p style="font-size:12px">Hanya usulan, cocokkan dengan aturan terbaru atau tanyakan ke kantor pajak. Batas Rp2 juta dihitung dari total barang per penerima. PPh 21, sewa, makan minum, dan pajak daerah tidak diusulkan. Belanja lewat SIPLah bisa sudah dipungut marketplace.</p></div>';
}
window.cxPkp=v=>{pkp=v;draw()};
window.cxJenis=(i,v)=>{jns[i]=v;draw()};
window.cxPakai=k=>{const r=usul[k],a=(S.doc.pajak[r.i]||[0,0,0,0,0]).slice();a[2]=r.pph;a[3]=r.ppn;S.doc.pajak[r.i]=a;save();toast('Usulan pajak dipakai. Simpan ulang penawaran agar permanen.');draw()};

const bungkus=(v,atas,bawah)=>{const asli=V[v];V[v]=()=>atas()+asli()+bawah()};
bungkus('beranda',ingat,grafik);
bungkus('penawaran',ingat,kartuPeriksa);
bungkus('pinbuk',()=>'',()=>kartuPajak()+kartuPeriksa());
bungkus('standing',()=>'',kartuPeriksa);

/* 5. Pasang seperti aplikasi HP */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
draw();
})();
