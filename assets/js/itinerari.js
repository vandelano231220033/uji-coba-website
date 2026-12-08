/* Halaman Rencana Perjalanan - desain "Equator Heritage Tourism".
   Isi diambil dari database lokal: destinasi (D / dst2), akun pengguna (usr), rencana (pl) dan bookmark (bm).
   Dimuat sebelum app.js; app.js memanggil ITI.render() lalu ITI.init(). */
window.ITI=(function(){
const E=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RP=n=>"Rp "+Math.round(n).toLocaleString("id-ID");
const P={
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 pinplus:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><path d="M12 7v6M9 10h6"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 wallet:'<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
 check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
 down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
 tune:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 hotel:'<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
 food:'<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
 cafe:'<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
 tix:'<path d="M2 9a3 3 0 0 1 0 6v3a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-3a3 3 0 0 1 0-6V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
 tree:'<path d="M12 22v-5M7 17h10l-3-5h2l-4-7-4 7h2z"/>',
 star:'<path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/>',
 map:'<path d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2zM9 3v16M15 5v16"/>',
 bookmark:'<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',plusc:'<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
 up:'<path d="m6 15 6-6 6 6"/>',dn:'<path d="m6 9 6 6 6-6"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
 car:'<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M9.5 17h5M3 12h18"/>',
 move:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 dots:'<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>'
};
const ic=(n,s)=>`<svg class="it-i" width="${s||18}" height="${s||18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||P.pin}</svg>`;
/* kategori database -> ikon dan warna penanda */
const CAT={"Hotel":["hotel","s"],"Kuliner":["food","g"],"Cafe":["cafe","g"],"Event":["star","t"],"Oleh-Oleh":["bag","p"],"Paket Wisata":["tree","t"]};
const cat=d=>CAT[d[3]]||["pin","p"];
const GR={p:["#8d4b00","#b15f00"],s:["#3f465c","#5c647a"],g:["#9a6b00","#E5A93C"],t:["#005137","#0D9488"]};
const DUR=[[30,"30 Menit"],[60,"1 Jam"],[90,"1.5 Jam"],[120,"2 Jam"],[180,"3 Jam"],[240,"4 Jam"],[480,"8 Jam"]];
const tm=s=>{const a=String(s||"08:00").split(":");return (+a[0]||0)*60+(+a[1]||0)},ft=m=>{m=Math.max(0,Math.min(23*60+59,Math.round(m)));return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const slots=v=>{let o="",f=false;for(let m=0;m<1440;m+=15){const t=ft(m);if(t==v)f=true;o+=`<option value="${t}"${t==v?" selected":""}>${t}</option>`}return f?o:`<option value="${E(v)}" selected>${E(v)}</option>`+o};
const dl=m=>{const x=DUR.find(a=>a[0]==m);return x?x[1]:(m%60?(m/60).toFixed(1):m/60)+" Jam"};
let root=null,map=null,layer=null,reorder=false,filt="",day=1,lastFocus=null,qf="";
/* ---------- data (database lokal) ---------- */
const byId=id=>D.find(x=>x[0]==id);
const plan=()=>{const p=pln();p.dy=Math.max(1,+p.dy||1);p.dm=p.dm||{};p.lim=+p.lim||0;
 p.ids.forEach(id=>{if(!byId(id))return;let m=p.dm[id];if(!m){m=p.dm[id]={d:1,t:null,du:90};m.t=nextTime(p,1)}if(m.d>p.dy)m.d=p.dy});
 if(day>p.dy)day=p.dy;return p};
const list=(p,n)=>p.ids.filter(id=>byId(id)&&p.dm[id]&&p.dm[id].d==n);
function nextTime(p,n){const L=p.ids.filter(id=>byId(id)&&p.dm[id]&&p.dm[id].d==n&&p.dm[id].t);if(!L.length)return"08:00";const m=p.dm[L[L.length-1]];return ft(tm(m.t)+m.du+30)}
const save=()=>{try{sud()}catch(e){}};
const price=d=>{const q=d[14]||{};if(q.a==null&&q.b==null)return null;if((q.a||0)==0&&(q.b||0)==0)return"Gratis";return q.a!=null&&q.b!=null&&q.a!=q.b?RP(q.a)+" – "+RP(q.b):RP(q.a!=null?q.a:q.b)};
const gm=d=>`https://www.google.com/maps/search/?api=1&query=${d[11]},${d[12]}`;
const km=a=>{let s=0;for(let i=1;i<a.length;i++)if(a[i-1][11]!=null&&a[i][11]!=null)s+=hv(a[i-1][11],a[i-1][12],a[i][11],a[i][12]);return s};
const regs=a=>[...new Set(a.map(d=>d[2]))];
const fk=n=>(Math.round(n*10)/10).toString().replace(".",",");
const allIds=p=>p.ids.filter(id=>byId(id));
const total=p=>allIds(p).reduce((s,id)=>s+(avg(byId(id))||0),0);
const spots=p=>allIds(p).map(byId);
/* ---------- potongan tampilan ---------- */
function photo(d,cap){const k=cat(d)[1],g=GR[k]||GR.p,u=d[9]||d[8];return `<div class="it-ph" data-pid="${E(d[0])}" style="background:linear-gradient(135deg,${d[4]&&d[4][0]?d[4][0]:g[0]},${d[4]&&d[4][1]?d[4][1]:g[1]})">${u?`<img src="${E(u)}" alt="${E(d[1])}" loading="lazy">`:""}${cap?`<span class="it-cap">${E(d[3])}</span>`:""}</div>`}
function item(p,id,i,n){
 const d=byId(id),m=p.dm[id],c=cat(d),pr=price(d),nx=i<n-1?byId(list(p,day)[i+1]):null,dist=nx&&d[11]!=null&&nx[11]!=null?hv(d[11],d[12],nx[11],nx[12]):null;
 const meta=[[pr==null?"cash":pr=="Gratis"?"tix":"cash",pr==null?"Harga belum tercantum":pr=="Gratis"?"Tiket: Gratis":"Tiket: "+pr],["pin",d[2]],["clock",d[6]=="24/7"?"Buka 24/7":d[6]]];
 const dayOpts=Array.from({length:p.dy},(_,k)=>k+1).filter(k=>k!=day).map(k=>`<button type="button" role="menuitem" data-a="mv" data-d="${k}" class="neu">${ic("move",15)} Pindah ke Hari ${k}</button>`).join("");
 return `<li class="it-st k-${c[1]}" data-id="${E(id)}"><span class="it-mk" aria-hidden="true">${ic(c[0],18)}</span><article class="it-card">${photo(d,1)}<div class="it-bd"><div class="it-top"><div class="it-tm"><label class="it-time${c[1]=="t"?" it-teal":""}"><select class="it-tin" data-a="tm" aria-label="Jam mulai ${E(d[1])}">${slots(m.t)}</select> WIB</label><label class="it-du">Durasi: <select class="it-dsel" data-a="du" aria-label="Durasi ${E(d[1])}">${DUR.map(x=>`<option value="${x[0]}"${x[0]==m.du?" selected":""}>${x[1]}</option>`).join("")}</select></label></div><div class="it-ctl">${reorder?`<button type="button" class="it-ib" data-a="up" aria-label="Naik" ${i==0?"disabled":""}>${ic("up",16)}</button><button type="button" class="it-ib" data-a="dn" aria-label="Turun" ${i==n-1?"disabled":""}>${ic("dn",16)}</button>`:""}</div></div><h3>${E(d[1])}</h3><p>${E(d[5])}</p><div class="it-ft"><div class="it-meta">${meta.map(x=>`<span>${ic(x[0],15)}${E(x[1])}</span>`).join("")}</div><div class="it-ac"><a class="it-mini" href="destinasi.html?id=${encodeURIComponent(id)}">Detail</a>${d[11]!=null?`<a class="it-mini" href="${gm(d)}" target="_blank" rel="noopener">Rute Peta</a>`:""}<span class="it-kw"><button type="button" class="it-ib" data-a="mn" aria-label="Menu aktivitas" aria-haspopup="true" aria-expanded="false">${ic("dots",18)}</button><span class="it-pop" role="menu" hidden>${dayOpts}<button type="button" role="menuitem" data-a="rm">${ic("trash",15)} Hapus dari rencana</button></span></span></div></div></div></article></li>${dist!=null?`<li class="it-tr">${ic("car",15)}<span>Jarak ± ${fk(dist)} km (garis lurus) ke ${E(nx[1])}</span></li>`:""}`}
function metrics(p){const n=allIds(p).length;return [["Total Singgah",n+" Lokasi","p","pin"],["Durasi Wisata",p.dy+" Hari"+(p.dy>1?" "+(p.dy-1)+" Malam":""),"s","cal"],["Estimasi Anggaran",RP(total(p)),"t","wallet"]].map(m=>`<div class="it-me"><span class="it-mi m-${m[2]}">${ic(m[3],22)}</span><div><small>${m[0]}</small><b class="${m[2]=="t"?"t":""}">${m[1]}</b></div></div>`).join("")}
function planBar(u,p){return `<div class="it-pb"><label>Rencana<select data-a="psel" aria-label="Pilih rencana">${u.pl.map((x,i)=>`<option value="${i}"${i==u.cp?" selected":""}>${E(x.n)}</option>`).join("")}</select></label><label>Nama rencana<input data-a="pname" value="${E(p.n)}" maxlength="60"></label><span class="it-pbb"><button type="button" class="it-btn" data-a="pnew">${ic("plus",16)}<span>Rencana baru</span></button><button type="button" class="it-btn" data-a="pdel" aria-label="Hapus rencana">${ic("trash",16)}</button></span></div>`}
function tabs(p){return Array.from({length:p.dy},(_,i)=>i+1).map(n=>{const a=n==day,L=list(p,n).map(byId),r=regs(L);return `<button type="button" role="tab" class="it-tab${a?" on":""}" data-day="${n}" aria-selected="${a}"><span class="it-th"><span>Hari ${n}</span><span class="it-ts">${a?ic("check",17):E(r[0]||"")}</span></span><b>${E(r.length?r.slice(0,2).join(" & "):"Belum ada kegiatan")}</b><small>${L.length} Kegiatan • ${fk(km(L))} km</small></button>`}).join("")+`<span class="it-dact"><button type="button" class="it-ib" data-a="dayadd" aria-label="Tambah hari" title="Tambah hari">${ic("plus",18)}</button><button type="button" class="it-ib" data-a="daydel" aria-label="Hapus hari terakhir" title="Hapus hari terakhir" ${p.dy<2?"disabled":""}>${ic("x",18)}</button></span>`}
function timeline(p){const L=list(p,day),r=regs(L.map(byId));
 return `<div class="it-tlh"><div><span class="it-ey">Jadwal Terperinci</span><h2>Hari ${day}${r.length?": Eksplorasi "+E(r.slice(0,3).join(", ")):""}</h2></div><button type="button" class="it-ord${reorder?" on":""}" data-a="ord" aria-pressed="${reorder}">${ic("tune",18)}<span>${reorder?"Selesai":"Atur Urutan"}</span></button></div>${L.length?`<ol class="it-tl">${L.map((id,i)=>item(p,id,i,L.length)).join("")}</ol>`:`<p class="it-empty">Belum ada kegiatan di hari ini. Tambahkan destinasi pertama Anda.</p>`}<button type="button" class="it-add" data-a="open">${ic("plusc",20)}<span>+ Tambahkan Destinasi / Tempat Singgah ke Hari ${day}</span></button>`}
function mapHead(p){const n=list(p,day).map(byId).filter(d=>d[11]!=null).length;return `<div class="it-wh"><h3>${ic("map",20)}<span>Peta Jalur Hari ${day}</span></h3><span class="it-chip">${n} Titik Terhubung</span></div>`}
function mapFoot(p){const L=list(p,day).map(byId).filter(d=>d[11]!=null);let u="";
 if(L.length){const f=L[0][11]+","+L[0][12],t=L[L.length-1][11]+","+L[L.length-1][12],w=L.slice(1,-1).map(d=>d[11]+","+d[12]).join("|");u=L.length==1?gm(L[0]):`https://www.google.com/maps/dir/?api=1&origin=${f}&destination=${t}${w?"&waypoints="+encodeURIComponent(w):""}&travelmode=driving`}
 const all=list(p,day).map(byId);return `<div class="it-mf"><div><b>${E(regs(all).join(" – ")||"Belum ada jalur")}</b><small>Total ± ${fk(km(all))} km (garis lurus)</small></div>${u?`<a class="it-mini on" href="${u}" target="_blank" rel="noopener">Buka Maps</a>`:""}</div>`}
function steps(p){const L=list(p,day);return L.length?`<ol class="it-steps">${L.map((id,i)=>`<li><span><i>${i+1}</i>${E(byId(id)[1])}</span><time>${E(p.dm[id].t)}</time></li>`).join("")}</ol>`:""}
function budget(p){const tot=total(p),lim=p.lim,pc=lim?tot/lim*100:0,sisa=lim-tot,cl=pc>100?"r":pc>=85?"a":"g",st=!lim?"Atur batas":pc>100?"Melebihi batas":pc>=85?"Hampir batas":"Terkendali";
 const by={};allIds(p).forEach(id=>{const d=byId(id);by[d[3]]=(by[d[3]]||0)+(avg(d)||0)});
 const nop=allIds(p).filter(id=>avg(byId(id))==null).length;
 return `<div class="it-wh"><h3>${ic("wallet",20)}<span>Kalkulator Anggaran</span></h3><span class="it-stt s-${lim?cl:"a"}">${st}</span></div><dl class="it-bl"><div><dt><label for="it-lim">Batas Anggaran Liburan:</label></dt><dd><input id="it-lim" class="it-lim" type="number" min="0" step="100000" inputmode="numeric" data-a="lim" value="${lim||""}" placeholder="Rp 0"></dd></div><div><dt>Total Estimasi Terjadwal:</dt><dd class="hl">${RP(tot)}</dd></div></dl>${lim?`<div class="it-gauge" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,Math.round(pc))}" aria-label="Anggaran terpakai"><i class="s-${cl}" style="width:${Math.min(100,pc).toFixed(1)}%"></i></div><div class="it-gl"><span>Terpakai: ${pc.toFixed(1).replace(".",",")}%</span><span class="${sisa<0?"neg":"pos"}">${sisa<0?"Lebih: "+RP(-sisa):"Sisa Kuota: "+RP(sisa)}</span></div>`:`<p class="it-hint">Isi batas anggaran untuk melihat sisa kuota.</p>`}<ul class="it-li">${Object.keys(by).map(k=>`<li><span>${ic(cat([0,0,0,k])[0],16)}${E(k)}</span><b>${RP(by[k])}</b></li>`).join("")}</ul>${nop?`<p class="it-hint">${nop} tujuan belum mencantumkan harga.</p>`:""}`}
function recs(p){const bm=(cu()||{bm:[]}).bm,pool=D.filter(d=>!p.ids.includes(d[0])),cats=[...new Set(pool.map(d=>d[3]))],f=pool.filter(d=>!filt||d[3]==filt).sort((a,b)=>bm.includes(b[0])-bm.includes(a[0])).slice(0,5);
 return `<div class="it-wh"><h3>${ic("bookmark",20)}<span>Rekomendasi Kalbar</span></h3><a class="it-all" href="jelajahi.html">Semua</a></div><div class="it-fl" role="group" aria-label="Filter kategori">${["",...cats].map(c=>`<button type="button" class="it-pill${c==filt?" on":""}" data-f="${E(c)}" aria-pressed="${c==filt}">${c?E(c):"Semua"}</button>`).join("")}</div><ul class="it-rc">${f.length?f.map(d=>`<li><div class="it-rt">${photo(d)}</div><div class="it-rx"><span>${E(d[2])}${bm.includes(d[0])?" · Tersimpan":""}</span><b>${E(d[1])}</b><small>${E(d[3])}${price(d)?" · "+E(price(d)):""}</small></div><button type="button" class="it-plus" data-r="${E(d[0])}" title="Tambahkan ke Hari ${day}" aria-label="Tambahkan ${E(d[1])} ke Hari ${day}">${ic("plus",18)}</button></li>`).join(""):`<li class="it-empty">Semua destinasi sudah ada di rencana.</li>`}</ul>`}
function qlist(p){const q=(root.querySelector("#it-q").value||"").toLowerCase(),c=root.querySelector("#it-qc").value,L=D.filter(d=>!p.ids.includes(d[0])&&(!c||d[3]==c)&&(d[1]+" "+d[2]).toLowerCase().includes(q));
 root.querySelector("#it-ql").innerHTML=L.length?L.map(d=>`<li><button type="button" class="it-qi" data-q="${E(d[0])}"><span class="it-qm">${ic(cat(d)[0],18)}</span><span><b>${E(d[1])}</b><small>${E(d[2])} · ${E(d[3])} · ${price(d)==null?"Harga belum tercantum":E(price(d))}</small></span></button></li>`).join(""):`<li class="it-empty">${D.length?"Tidak ada destinasi yang cocok.":"Belum ada destinasi di database."}</li>`}
function printDoc(p){return `<div class="it-pd"><h1>${E(p.n)} – Rencana Perjalanan Wisata Kalimantan Barat</h1><p>${p.dy} Hari${p.dy>1?" "+(p.dy-1)+" Malam":""} • Estimasi anggaran ${RP(total(p))} • Disporapar Kalimantan Barat</p>${Array.from({length:p.dy},(_,i)=>i+1).map(n=>`<h2>Hari ${n}</h2><table><tbody>${list(p,n).map(id=>{const d=byId(id);return `<tr><th>${E(p.dm[id].t)} WIB</th><td><b>${E(d[1])}</b> (${E(d[2])})<br>${E(d[5])}<br><small>${E(price(d)||"Harga belum tercantum")} • Durasi ${E(dl(p.dm[id].du))}</small></td></tr>`}).join("")||"<tr><td>Belum ada kegiatan.</td></tr>"}</tbody></table>`).join("")}</div>`}
/* ---------- kerangka ---------- */
function render(){
 try{Object.assign(TR.en,EN)}catch(e){}
 reorder=false;filt="";day=1;
 return `<div class="it"><section class="it-hero"><div class="it-w"><div class="it-hc"><div class="it-hr"><div><span class="it-badge">${ic("shield",15)}<span>Itinerari Resmi Pariwisata Khatulistiwa</span></span><h1>Rencana Perjalanan Wisata Kalimantan Barat</h1></div><div class="it-acts"><button type="button" class="it-btn" data-a="pdf">${ic("down",18)}<span>Unduh PDF</span></button><button type="button" class="it-btn" data-a="share">${ic("share",18)}<span>Bagikan</span></button><button type="button" class="it-btn pr" data-a="open">${ic("pinplus",18)}<span>+ Destinasi Baru</span></button></div></div><div class="it-ms" id="it-ms"></div><div id="it-pb"></div></div></div></section>
 <section class="it-body"><div class="it-w it-grid"><div class="it-main"><div class="it-tabs" role="tablist" aria-label="Pilih hari" id="it-tabs"></div><div class="it-panel" id="it-tl" role="tabpanel"></div></div>
 <aside class="it-side"><div class="it-wd"><div id="it-mh"></div><div class="it-map"><div id="it-m" aria-label="Peta jalur hari terpilih"></div></div><div id="it-mf"></div><div id="it-st"></div></div><div class="it-wd" id="it-bd"></div><div class="it-wd" id="it-rc"></div><div class="it-wd it-sync"><b>Sinkronisasi Jadwal Wisata</b><div><button type="button" class="it-sy" data-a="gcal">${ic("cal",18)}<span>Google Kalender</span></button><button type="button" class="it-sy" data-a="wa">${ic("send",18)}<span>Kirim WhatsApp</span></button></div></div></aside></div></section>
 <div class="it-mo" id="it-mo" hidden><div class="it-dlg" role="dialog" aria-modal="true" aria-labelledby="it-mt"><div class="it-dh"><h3 id="it-mt">Tambah ke Rencana</h3><button type="button" class="it-ib" data-a="close" aria-label="Tutup">${ic("x",20)}</button></div><div class="it-two"><label>Cari destinasi<input id="it-q" type="search" placeholder="Ketik nama atau wilayah" autocomplete="off"></label><label>Kategori<select id="it-qc"><option value="">Semua kategori</option>${CT.map(c=>`<option value="${c}">${c}</option>`).join("")}</select></label></div><ul class="it-ql" id="it-ql"></ul></div></div>
 <div class="it-print" id="it-print"></div></div>`}
function paint(){
 const u=cu(),p=plan(),$=i=>root.querySelector("#"+i);
 $("it-ms").innerHTML=metrics(p);$("it-pb").innerHTML=planBar(u,p);$("it-tabs").innerHTML=tabs(p);$("it-tl").innerHTML=timeline(p);$("it-mh").innerHTML=mapHead(p);$("it-mf").innerHTML=mapFoot(p);$("it-st").innerHTML=steps(p);$("it-bd").innerHTML=budget(p);$("it-rc").innerHTML=recs(p);$("it-print").innerHTML=printDoc(p);
 drawMap(p);photos();try{tl(root)}catch(e){}}
/* foto dari folder repository bila destinasi belum punya foto tersimpan */
function photos(){root.querySelectorAll(".it-ph[data-pid]").forEach(el=>{if(el.querySelector("img"))return;const d=byId(el.dataset.pid);if(!d)return;dimg(d[0]).then(x=>{const s=x.b||x.p;if(s&&el.isConnected&&!el.querySelector("img")){const i=new Image;i.alt=d[1];i.loading="lazy";i.onerror=()=>i.remove();i.src=s;el.prepend(i)}})})}
function drawMap(p){const m=root.querySelector("#it-m");if(!m)return;
 if(!window.L){if(!m.dataset.f){m.dataset.f=1;m.innerHTML='<a class="it-mini on" style="margin:auto" href="https://www.openstreetmap.org/#map=8/-0.03/109.33" target="_blank" rel="noopener">Buka peta</a>'}return}
 try{if(!map){map=L.map(m,{scrollWheelZoom:false}).setView([-0.03,109.33],7);L.tileLayer(TILE,TO).addTo(map);layer=L.layerGroup().addTo(map);if(window.ResizeObserver)new ResizeObserver(()=>map&&map.invalidateSize()).observe(m)}
  layer.clearLayers();const A=list(p,day).map(byId).filter(d=>d[11]!=null),pts=A.map(d=>[d[11],d[12]]);
  A.forEach((d,i)=>L.marker(pts[i],{icon:L.divIcon({html:`<span class="it-pn">${i+1}</span>`,className:"it-pnw",iconSize:[28,28],iconAnchor:[14,14]})}).addTo(layer).bindPopup(`<b>${E(d[1])}</b><br>${E(p.dm[d[0]].t)} WIB`));
  if(pts.length>1)L.polyline(pts,{color:"#8d4b00",weight:3,opacity:.8,dashArray:"6 6"}).addTo(layer);
  if(pts.length)map.fitBounds(L.latLngBounds(pts),{padding:[28,28],maxZoom:13});
  setTimeout(()=>map&&map.invalidateSize(),300)}catch(e){}}
/* ---------- aksi ---------- */
const say=m=>{try{toast(T(m))}catch(e){}};
function addId(id){const p=plan();if(p.ids.includes(id))return;p.dm[id]={d:day,t:nextTime(p,day),du:90};p.ids.push(id);save();paint();const el=root.querySelector(`[data-id="${CSS.escape(id)}"]`);if(el&&el.scrollIntoView)el.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});say(byId(id)[1]+" ditambahkan ke Hari "+day)}
function openM(){const mo=root.querySelector("#it-mo");lastFocus=document.activeElement;root.querySelector("#it-q").value="";root.querySelector("#it-qc").value="";qlist(plan());mo.hidden=false;document.body.style.overflow="hidden";setTimeout(()=>root.querySelector("#it-q").focus(),30)}
function closeM(){const mo=root.querySelector("#it-mo");mo.hidden=true;document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function dayText(p){return `${p.n} - Hari ${day}\n`+list(p,day).map(id=>`${p.dm[id].t} WIB - ${byId(id)[1]} (${byId(id)[2]})`).join("\n")}
function onClick(e){
 const t=e.target.closest("[data-a],[data-day],[data-f],[data-r],[data-q]");
 if(!t){root.querySelectorAll(".it-pop:not([hidden])").forEach(x=>{x.hidden=true;x.previousElementSibling.setAttribute("aria-expanded","false")});return}
 const u=cu(),p=plan();
 if(t.dataset.day){day=+t.dataset.day;reorder=false;paint();return}
 if(t.dataset.f!==undefined&&!t.dataset.a){filt=t.dataset.f;root.querySelector("#it-rc").innerHTML=recs(p);photos();try{tl(root.querySelector("#it-rc"))}catch(x){}return}
 if(t.dataset.r){addId(t.dataset.r);return}
 if(t.dataset.q){closeM();addId(t.dataset.q);return}
 const a=t.dataset.a,li=t.closest(".it-st"),id=li&&li.dataset.id,L=list(p,day),i=L.indexOf(id);
 if(a=="open")openM();else if(a=="close")closeM();
 else if(a=="ord"){reorder=!reorder;root.querySelector("#it-tl").innerHTML=timeline(p);photos();try{tl(root.querySelector("#it-tl"))}catch(x){}}
 else if(a=="up"||a=="dn"){const j=a=="up"?i-1:i+1;if(i<0||j<0||j>=L.length)return;const x=L[i],y=L[j],ix=p.ids.indexOf(x),iy=p.ids.indexOf(y);[p.ids[ix],p.ids[iy]]=[y,x];const s=p.dm[x].t;p.dm[x].t=p.dm[y].t;p.dm[y].t=s;save();paint();const f=root.querySelector(`[data-id="${CSS.escape(x)}"] [data-a="${a}"]`);if(f&&!f.disabled)f.focus()}
 else if(a=="mn"){const q=t.nextElementSibling,o=q.hidden;root.querySelectorAll(".it-pop").forEach(z=>{z.hidden=true;z.previousElementSibling.setAttribute("aria-expanded","false")});q.hidden=!o;t.setAttribute("aria-expanded",String(o))}
 else if(a=="rm"){if(i<0)return;p.ids.splice(p.ids.indexOf(id),1);delete p.dm[id];save();paint();say(byId(id)[1]+" dihapus dari rencana")}
 else if(a=="mv"){if(i<0)return;const n=+t.dataset.d;p.dm[id].d=n;p.dm[id].t=nextTime({ids:p.ids.filter(z=>z!=id),dm:p.dm},n);save();paint();say("Dipindah ke Hari "+n)}
 else if(a=="dayadd"){p.dy++;day=p.dy;save();paint()}
 else if(a=="daydel"){if(p.dy<2)return;if(list(p,p.dy).length){say("Kosongkan atau pindahkan kegiatan di hari terakhir dulu.");return}p.dy--;if(day>p.dy)day=p.dy;save();paint()}
 else if(a=="pnew"){u.pl.push({id:Date.now().toString(36),n:T("Rencana")+" "+(u.pl.length+1),ids:[],dy:1,dm:{},lim:0});u.cp=u.pl.length-1;day=1;save();paint()}
 else if(a=="pdel"){mdl(`<h3>${T("Hapus rencana ini?")}</h3><p><b>${E(p.n)}</b>. ${T("Tindakan ini tidak dapat dibatalkan.")}</p><div class="mb"><button class="btn" type="button" id="mc">${T("Batal")}</button><button class="btn x" type="button" id="my"><i class="ic i-trash"></i> ${T("Ya, hapus")}</button></div>`,()=>{u.pl.splice(u.cp,1);u.cp=0;day=1;save();paint()})}
 else if(a=="pdf"){say("Menyiapkan dokumen rencana…");setTimeout(()=>window.print(),350)}
 else if(a=="share"){const x=allIds(p).length?p.n+"\n"+Array.from({length:p.dy},(_,k)=>k+1).map(n=>`Hari ${n}: `+list(p,n).map(z=>byId(z)[1]).join(", ")).join("\n"):p.n,d={title:p.n,text:x,url:location.href};
  if(navigator.share)navigator.share(d).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(x+"\n"+location.href).then(()=>say("Rencana disalin ke clipboard."),()=>say("Salin tautan dari bilah alamat browser."));else say("Salin tautan dari bilah alamat browser.")}
 else if(a=="gcal"){const L2=list(p,day),ds=new Date(Date.now()+864e5*7),z=n=>String(n).padStart(2,"0"),dt=ds.getFullYear()+z(ds.getMonth()+1)+z(ds.getDate()),f=x=>x.replace(":","")+"00",st=L2.length?p.dm[L2[0]].t:"09:00",lm=L2.length?p.dm[L2[L2.length-1]]:null,en=lm?ft(tm(lm.t)+lm.du):"17:00";
  window.open("https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(p.n+" - Hari "+day)+"&details="+encodeURIComponent(dayText(p))+"&dates="+dt+"T"+f(st)+"/"+dt+"T"+f(en),"_blank","noopener")}
 else if(a=="wa"){window.open("https://wa.me/?text="+encodeURIComponent(dayText(p)),"_blank","noopener")}
}
function onChange(e){const t=e.target,a=t.dataset.a;if(!a)return;const u=cu(),p=plan(),li=t.closest(".it-st"),id=li&&li.dataset.id;
 if(a=="psel"){u.cp=+t.value;day=1;save();paint()}
 else if(a=="pname"){p.n=t.value.trim()||p.n;save();paint()}
 else if(a=="lim"){p.lim=Math.max(0,+t.value||0);save();paint()}
 else if(a=="tm"&&id){if(t.value)p.dm[id].t=t.value;save();root.querySelector("#it-st").innerHTML=steps(p);root.querySelector("#it-print").innerHTML=printDoc(p)}
 else if(a=="du"&&id){p.dm[id].du=+t.value;save();root.querySelector("#it-print").innerHTML=printDoc(p)}}
function onKey(e){const mo=root&&root.querySelector("#it-mo");if(!mo||mo.hidden)return;
 if(e.key=="Escape"){e.preventDefault();closeM()}
 else if(e.key=="Tab"){const q=[...mo.querySelectorAll("input,select,button")].filter(x=>!x.disabled&&x.offsetParent!==null);if(!q.length)return;const a=q[0],z=q[q.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}}
function init(){
 root=document.querySelector(".it");if(!root)return;map=null;layer=null;
 paint();
 root.addEventListener("click",onClick);root.addEventListener("change",onChange);
 const f=()=>qlist(plan());root.querySelector("#it-q").addEventListener("input",f);root.querySelector("#it-qc").addEventListener("change",f);
 root.querySelector("#it-mo").addEventListener("mousedown",e=>{if(e.target.id=="it-mo")closeM()});
 document.addEventListener("keydown",onKey);
 window.addEventListener("beforeprint",()=>root.classList.add("printing"));window.addEventListener("afterprint",()=>root.classList.remove("printing"));
 return Promise.resolve()}
const EN={"Itinerari Resmi Pariwisata Khatulistiwa":"Official Equator Tourism Itinerary","Rencana Perjalanan Wisata Kalimantan Barat":"West Kalimantan Travel Itinerary","Unduh PDF":"Download PDF","Bagikan":"Share","+ Destinasi Baru":"+ New Destination","Total Singgah":"Total Stops","Durasi Wisata":"Trip Duration","Estimasi Anggaran":"Estimated Budget","Jadwal Terperinci":"Detailed Schedule","Atur Urutan":"Reorder","Selesai":"Done","Rekomendasi Kalbar":"West Kalimantan Picks","Semua":"All","Kalkulator Anggaran":"Budget Calculator","Terkendali":"On track","Hampir batas":"Near limit","Melebihi batas":"Over limit","Atur batas":"Set limit","Batas Anggaran Liburan:":"Trip Budget Limit:","Total Estimasi Terjadwal:":"Scheduled Estimate Total:","Isi batas anggaran untuk melihat sisa kuota.":"Enter a budget limit to see the remaining quota.","Sinkronisasi Jadwal Wisata":"Sync Trip Schedule","Google Kalender":"Google Calendar","Kirim WhatsApp":"Send via WhatsApp","Buka Maps":"Open Maps","Rute Peta":"Route Map","Detail":"Details","Hapus dari rencana":"Remove from plan","Tambah ke Rencana":"Add to Plan","Cari destinasi":"Search destination","Rencana":"Plan","Nama rencana":"Plan name","Rencana baru":"New plan","Belum ada kegiatan":"No activities yet","Belum ada kegiatan di hari ini. Tambahkan destinasi pertama Anda.":"No activities on this day yet. Add your first destination.","Semua destinasi sudah ada di rencana.":"All destinations are already in the plan."};
return {render,init}})();
