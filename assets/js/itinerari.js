/* Halaman Itinerari (pengganti Kontak) - desain "Equator Heritage Tourism".
   Dimuat sebelum app.js. app.js memanggil ITI.render() dan ITI.init(). */
window.ITI=(function(){
const KEY="itin1",BASE=2450000,LIMIT=3000000;
const U=["https://lh3.googleusercontent.com/aida-public/AB6AXuCzdRN-xSDYSj1IFrIZX7eEsKotXVauJoBbaJGZT0lzGnZmc6gH-twXHMDVl_GcnxbdqFGYAp8YJM9ItqP_b3235FoUJQuYJMALQluc14m1SV-_LyvKboq9eabjBDxXXe8BLXqeU7c9IIAPdQWuwqwo-u6_bAWy_qNxZGxR0Lj7FdEHEFcGpSAj_iQfOjDj2PKXTgQtxgu67GRJDv58sM6g9FqjJzbB2W6iOUuTFKI", "https://lh3.googleusercontent.com/aida-public/AB6AXuBr_I2krMTtAhG__xaopcA81XvR7y70j6ORz7vL8-zjF_lw8s1sJfx-2256WnIpzSLccxUyi9d3T4O0onoCUUNs-XvowFMOvOzp1lPRuju_fPqpAG3kxrvkjeCU1y9Fa5GIulPbJQ4bqabgIvQaokYhf8sCiB2MyCnKSlSeMJM4PT2m7k35YKaxW7CuRzTIQFCbvDY9y0ofcca18NoI0SVe_-D52bXYlshB9ANmEW0", "https://lh3.googleusercontent.com/aida-public/AB6AXuDGw7xmn27A4yBao2JnM8p5xEihWrfiI44qOdo4S7dpGawxSFfMPD-Tus_5xnUc7Q6fbpzc50zTvomuP8UQN0-K_U2JeVqWGGigN1NC_sLxPHgFeXET0UpxenxngAMANAEOV0UfEsCOGBBnKyDjvMd8rpyrztcIgSyVP8SdqADkg6X0mIb9sIr6za0i_Q7ETnR4tpULql3P2ZSriHMD1Qcdrh8WN2_DDvkpP6migJE", "https://lh3.googleusercontent.com/aida-public/AB6AXuCzeuNvY7g_IyRivKsFsjXNX7jVvK88zXyYfYCDvNufpjl9SzoiQ3eEhFdvexfyInvGO0tK5-m7TqtyceAKog__apHwXleYWdtWRLmZFSdd2_O7vIfB26eO5UmPX67omNxMz0sdlL9Wpi2kKwmc_0L9owXEpzHoQoZ1RcnkEODWgK8QlCv6sub-O5TGqgi48NtJMKLw4fAEdsxdbuVFdoNbf8OgfTsvmmHLwTkCfu4", "https://lh3.googleusercontent.com/aida-public/AB6AXuCNIyHq3CDX8UwuTeyxEyQH3dFtjBtf24zYnH2nvJIG37xbPl-_XpNtlfxHblFSMG0xlD0tl-DyOd-2RuyL4keSctcgvtKgrGenH2fu3m9Um9YcgofZ2si9YioAqvSF5cAWijivQ23uoLs5p8KQIyHtNtAARhLt1FEoAPbyD9HcshGk6zYdo-lOjZ-r2M63pYM1QWR2Gok4We3RcYwXLBeSsU73lujE9-ajEu5Qhrs", "https://lh3.googleusercontent.com/aida-public/AB6AXuCbJZIyMXFzlGE9RjxSd3DfI7ijV6acwVA63L5ZVYCA420F8xV5wa5TNg3bi15nwrkfF8mbMaawJJapS8ghlnnPb36epzerHNdTacX-GER8-LA0cpvCRhTRs9lnIO7mGRj6TSWEqQep4Rmm4eBI-iBT9p1AOkxwEp5AR7MAm6Xt6yY3cndLQRWii9bOGPPk_yDL-u0xpnObHsHG2reSzP-0cV0Nf_ftOsfprDpy1rw", "https://lh3.googleusercontent.com/aida-public/AB6AXuD2dQg3K6rlrH03iamFeB3tLY5HWikToPKx7ACSgu9_4Gzq6yF1YX5T3qhInn8eHyVlECEYi5_Oqcc8KhZYNK0sFw7bjvIg0JbV7Y6wvd5H87BOGNWBuvxO81v4buUXorT5Tkwl1vMCpQrr37VjRtDWWHtGoU3eHQxaZOpLRuSE-opv5B9WjY_up09jxMx0EPDdHiRHtWYYhB18AWoTvzjTPa4HKKWZi3SKXWsX-58", "https://lh3.googleusercontent.com/aida-public/AB6AXuCATx9IYmTJfEWKFPLbbUXJsam6ml-1JDbz_K-NmBpTDKrHGlyWk8S57BqALoXFGqf-yQr2rIW6w1tjgEKks4KiaRWmFbNa9z5pY6zcOe5TnQ1bsU3MrdI6FEOmLfX2MUEe0sTJETU8IgsDEQHyBRd8uSTHVdQOUO67JPI2LwC-laHD16R-1uXe73moZoKD-R-kWRxfeUMpIirNDpaXdSJwXXaaS-N5ZWkFkZYD-IQ", "https://lh3.googleusercontent.com/aida-public/AB6AXuBVO1L-8wMgicF7uzmJdWKfUyTuovgEA2JsXJGPBkI0Ta6LCMgH34D03_0PlA64nS1gqM3HQAmaGUui8mw6ivYLLmbh2un2r7B01M-0JcO9QSHpAKtgbvlBz5WfLQtKcDEC2EFg0_EDUGkArBWpjT6pKsWnhse5hfKCHrh3vg4Rhg2uQ-fON5l-sj0IsoofH-0f0CMhY4uuiQPD0UvZlP3SaqFNLKNBJLCVCVLlsdQ"];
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
 flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
 land:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
 food:'<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
 boat:'<path d="M3 17l2 4h14l2-4z"/><path d="M12 3v10M12 5l6 8H6"/>',
 cafe:'<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
 tix:'<path d="M2 9a3 3 0 0 1 0 6v3a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-3a3 3 0 0 1 0-6V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
 car:'<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M9.5 17h5M3 12h18"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',
 store:'<path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
 city:'<path d="M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2M3 21h18"/>',
 map:'<path d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2zM9 3v16M15 5v16"/>',
 bookmark:'<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 plusc:'<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 bed:'<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
 send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
 up:'<path d="m6 15 6-6 6 6"/>',
 dn:'<path d="m6 9 6 6 6-6"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
 tree:'<path d="M12 22v-5M7 17h10l-3-5h2l-4-7-4 7h2z"/>',
 bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
 plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2l-1.4 1.4L9 11l-3 3-3-.5L2 15l4 2 2 4 1.5-1-.5-3 3-3 3.4 5.6z"/>',
 dots:'<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>'
};
const ic=(n,s)=>`<svg class="it-i" width="${s||18}" height="${s||18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||P.pin}</svg>`;
/* kind: warna penanda timeline; ic: ikon penanda */
const DAYS=[
 {n:1,tag:"Hari 1",tabTitle:"Pontianak & Khatulistiwa",sub:"Km",km:"23 km",title:"Eksplorasi Pontianak & Garis Khatulistiwa",route:"Jalur Pontianak Kota",tot:"Total 23.4 km • Est. Waktu 1j 10m",city:"Pontianak"},
 {n:2,tag:"Hari 2",side:"Singkawang",tabTitle:"Pesona Kota Seribu Kelenteng",km:"Pasir Panjang",title:"Menyusuri Singkawang: Budaya, Kuliner, dan Pantai",route:"Jalur Singkawang",tot:"Total 24 km • Est. Waktu 1j 30m",city:"Singkawang"},
 {n:3,tag:"Hari 3",side:"Kuliner & Oleh-Oleh",tabTitle:"Belanja Khas & Keberangkatan",km:"Pasar PSP",title:"Belanja Khas Pontianak & Keberangkatan",route:"Jalur Pontianak – Bandara",tot:"Total 28 km • Est. Waktu 1j 15m",city:"Pontianak"}
];
const SEED=()=>({day:1,d:{
1:[
 {id:"tugu",t:"08:30",du:"1.5 Jam",ti:"Tugu Khatulistiwa (Equator Monument)",ds:"Merasakan sensasi berdiri tepat di garis lintang nol derajat bumi tanpa bayangan pada saat titik kulminasi matahari. Galeri museum edukasi sains astronomi.",tg:"Ikon Kalbar",ic:"flag",k:"p",im:"tugu-khatulistiwa",rm:U[0],m:[["tix","Tiket: Gratis (Donasi Museum Rp 5.000)"],["car","15 km dari pusat kota"]],ac:"Rute Peta",ll:[0.0006,109.3339],tr:"Perjalanan 25 menit (8.4 km) via Jembatan Kapuas I"},
 {id:"kadriah",t:"11:00",du:"1.5 Jam",ti:"Keraton Kadriah & Masjid Jami Pontianak",ds:"Istana kayu belian peninggalan Kesultanan Pontianak tahun 1771. Menyimpan cermin pecah seribu, singgasana raja, meriam kuno Portugis, dan arsitektur Melayu khas Kalbar.",tg:"Wisata Sejarah & Religi",ic:"land",k:"s",im:"keraton-kadriah",rm:U[1],m:[["cash","Infaq sukarela"],["compass","Kampung Beting"]],ac:"Rute Peta",ll:[-0.0264,109.3441]},
 {id:"bubur",t:"13:00",du:"1 Jam",ti:"Makan Siang: Bubur Pedas & Pondok Kakap",ds:"Mencicipi kuliner warisan leluhur Bubur Pedas dengan rempah daun kesum, serta olahan ikan kakap asam pedas segar khas pesisir Kalimantan Barat.",tg:"Kuliner Otentik",ic:"food",k:"g",im:"bubur-pedas",rm:U[2],m:[["cash","Est: Rp 45.000 - Rp 95.000/org"],["store","Jl. Teuku Umar & Jl. Ismail Marzuki"]],ac:"Menu Favorit",ll:[-0.0346,109.3321]},
 {id:"kapuas",t:"15:30",du:"2 Jam",ti:"Susur Sungai Kapuas via Waterfront Pontianak",ds:"Mengarungi sungai terpanjang di Indonesia dengan kapal wisata hias beratap teras terbuka. Menikmati semilir angin sore, kehidupan tepi air, dan panorama sunset.",tg:"Sunset Kapuas",ic:"boat",k:"t",im:"susur-kapuas",rm:U[3],m:[["tix","Tiket Kapal: Rp 15.000 / orang"],["pin","Alun-Alun Kapuas"]],ac:"Jadwal Kapal",ll:[-0.0233,109.3395]},
 {id:"asiang",t:"19:00",du:"1.5 Jam",ti:"Kopi Asiang & Pusat Nongkrong Gajah Mada",ds:"Merasakan denyut Pontianak sebagai Kota Seribu Warung Kopi. Kopi hitam saring beraroma pekat dipadukan dengan selai srikaya buatan rumahan.",tg:"Budaya Kopi",ic:"cafe",k:"p",im:"kopi-asiang",rm:U[4],m:[["cash","Kisaran: Rp 12.000 - Rp 35.000"],["city","Kawasan Pecinan Gajah Mada"]],ac:"Rute Peta",ll:[-0.0245,109.3372]}
],
2:[
 {id:"vihara",t:"09:30",du:"1.5 Jam",ti:"Vihara Tri Dharma Bumi Raya",ds:"Kelenteng tertua di Singkawang yang menjadi pusat perayaan Cap Go Meh. Arsitektur merah-emas dan ukiran naga menunjukkan akar budaya Tionghoa di Kalimantan Barat.",tg:"Budaya & Religi",ic:"land",k:"s",im:"vihara-bumi-raya",m:[["cash","Donasi sukarela"],["pin","Pusat Kota Singkawang"]],ac:"Rute Peta",ll:[0.9086,108.9846],tr:"Perjalanan 10 menit dalam kota"},
 {id:"choipan",t:"12:00",du:"1 Jam",ti:"Makan Siang: Choi Pan & Bakmi Tiaw",ds:"Choi pan berisi bengkuang dan talas dengan sambal bawang, ditemani bakmi tiaw khas Singkawang. Kuliner peranakan Tionghoa yang menjadi ciri kota ini.",tg:"Kuliner Otentik",ic:"food",k:"g",im:"choi-pan",m:[["cash","Est: Rp 20.000 - Rp 50.000/org"],["store","Kawasan Pasar Hongkong"]],ac:"Menu Favorit",ll:[0.9060,108.9835],tr:"Perjalanan 30 menit (14 km) ke Pasir Panjang"},
 {id:"pasirpanjang",t:"14:30",du:"3 Jam",ti:"Pantai Pasir Panjang",ds:"Pantai berpasir putih dengan deretan pohon kelapa dan ombak tenang. Cocok untuk bersantai, berfoto, dan menikmati matahari terbenam di Laut Natuna.",tg:"Wisata Bahari",ic:"boat",k:"t",im:"pasir-panjang",m:[["tix","Retribusi: Rp 10.000 / orang"],["pin","Kecamatan Singkawang Selatan"]],ac:"Rute Peta",ll:[0.9700,108.9180],tr:"Perjalanan 35 menit (16 km) kembali ke kota"},
 {id:"pasarhk",t:"19:00",du:"1.5 Jam",ti:"Jajan Malam di Pasar Hongkong",ds:"Menyusuri lorong jajanan malam dengan aneka gorengan, kue tradisional, dan minuman segar. Suasana ramai khas kota yang tak pernah tidur saat akhir pekan.",tg:"Kuliner Malam",ic:"cafe",k:"p",im:"pasar-hongkong",m:[["cash","Kisaran: Rp 15.000 - Rp 40.000"],["store","Pusat Kota Singkawang"]],ac:"Rute Peta",ll:[0.9055,108.9840]}
],
3:[
 {id:"sarapan",t:"08:00",du:"1 Jam",ti:"Sarapan: Kwetiau Sapi Pontianak",ds:"Kwetiau goreng dan kuah dengan irisan daging sapi, hidangan sarapan favorit warga Pontianak sebelum memulai hari.",tg:"Kuliner Otentik",ic:"food",k:"g",im:"kwetiau-sapi",m:[["cash","Est: Rp 25.000 - Rp 45.000/org"],["store","Kawasan Kota Pontianak"]],ac:"Menu Favorit",ll:[-0.0255,109.3420],tr:"Perjalanan 15 menit ke pasar"},
 {id:"psp",t:"10:00",du:"2 Jam",ti:"Belanja Oleh-Oleh Khas di Pasar PSP",ds:"Memilih buah tangan khas Kalimantan Barat: olahan lidah buaya, kopi, camilan, dan kerajinan. Bandingkan harga sebelum membeli dan siapkan uang tunai.",tg:"Oleh-Oleh",ic:"bag",k:"p",im:"pasar-psp",m:[["cash","Anggaran disarankan: Rp 150.000"],["store","Pasar PSP"]],ac:"Rute Peta",ll:[-0.0306,109.3300],tr:"Perjalanan 35 menit (22 km) ke bandara"},
 {id:"supadio",t:"14:00",du:"2 Jam",ti:"Keberangkatan: Bandara Supadio",ds:"Tiba di bandara dua jam sebelum jadwal terbang. Sisakan waktu untuk pengemasan oleh-oleh dan pemeriksaan bagasi.",tg:"Keberangkatan",ic:"plane",k:"s",im:"bandara-supadio",m:[["pin","Kubu Raya"],["car","Sekitar 20 km dari pusat kota"]],ac:"Rute Peta",ll:[-0.1507,109.4040]}
]}});
const RECS=[
 {id:"r-radakng",c:"Budaya",loc:"Pontianak Kota",ti:"Rumah Adat Radakng",sb:"Rumah Panjang Dayak Megah",im:"rumah-radakng",rm:U[5],ic:"land",k:"s",cost:0,ll:[-0.0225,109.3500],ds:"Rumah panjang adat Dayak di Pontianak, tempat berbagai pertunjukan seni dan budaya digelar.",tg:"Budaya Dayak",du:"1.5 Jam",ac:"Rute Peta",m:[["pin","Pontianak Kota"]]},
 {id:"r-pasirpanjang",c:"Alam",loc:"Singkawang",ti:"Pantai Pasir Panjang",sb:"Wisata Bahari & Resort",im:"pasir-panjang",rm:U[6],ic:"boat",k:"t",cost:10000,ll:[0.9700,108.9180],ds:"Pantai berpasir putih dengan ombak tenang di Singkawang.",tg:"Wisata Bahari",du:"2 Jam",ac:"Rute Peta",m:[["tix","Retribusi: Rp 10.000 / orang"],["pin","Singkawang"]]},
 {id:"r-sentarum",c:"Alam",loc:"Kapuas Hulu",ti:"Taman Nasional Danau Sentarum",sb:"Surganya Biosfer & Madu Hutan",im:"danau-sentarum",rm:U[7],ic:"tree",k:"t",cost:0,ll:[0.8,112.1],ds:"Kawasan danau musiman dan hutan rawa air tawar. Perjalanan darat dan air memerlukan waktu tersendiri dari Pontianak.",tg:"Taman Nasional",du:"1 Hari",ac:"Rute Peta",m:[["pin","Kapuas Hulu"]]},
 {id:"r-aloevera",c:"Kuliner",loc:"Pontianak Utara",ti:"Aloevera Center Pontianak",sb:"Agrowisata Lidah Buaya Raksasa",im:"aloevera-center",rm:U[8],ic:"bag",k:"g",cost:0,ll:[0.0030,109.3250],ds:"Agrowisata lidah buaya dengan aneka minuman dan produk olahan khas Pontianak.",tg:"Agrowisata",du:"1 Jam",ac:"Rute Peta",m:[["pin","Pontianak Utara"]]}
];
const GR={p:["#8d4b00","#b15f00"],s:["#3f465c","#5c647a"],g:["#9a6b00","#E5A93C"],t:["#005137","#0D9488"]};
let S=null,root=null,map=null,layer=null,reorder=false,filt="Semua",lastFocus=null,tmr=0;
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&v.d&&v.d[1]&&v.d[2]&&v.d[3])return v}catch(e){}return SEED()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const all=()=>[].concat(S.d[1],S.d[2],S.d[3]);
const extra=()=>all().reduce((a,x)=>a+(x.cost||0),0);
const hm=t=>t.replace(":",".");
/* ---------- potongan tampilan ---------- */
function photo(x){const g=GR[x.k]||GR.p;return `<div class="it-ph" style="background:linear-gradient(135deg,${g[0]},${g[1]})">${x.im?`<img src="images/itinerari/${E(x.im)}.jpg" data-fb="${E(x.rm||"")}" alt="${E(x.ti)}" loading="lazy">`:""}${x.tg?`<span class="it-cap">${E(x.tg)}</span>`:""}</div>`}
function item(x,i,n){
 const op=x.k=="t"?" it-teal":"";
 return `<li class="it-st k-${x.k}" data-id="${E(x.id)}"><span class="it-mk" aria-hidden="true">${ic(x.ic,18)}</span><article class="it-card">${photo(x)}<div class="it-bd"><div class="it-top"><div class="it-tm"><span class="it-time${op}">${E(x.t)} WIB</span><span class="it-du">Durasi: ${E(x.du)}</span></div><div class="it-ctl">${reorder?`<button type="button" class="it-ib" data-a="up" aria-label="Naik" ${i==0?"disabled":""}>${ic("up",16)}</button><button type="button" class="it-ib" data-a="dn" aria-label="Turun" ${i==n-1?"disabled":""}>${ic("dn",16)}</button>`:""}</div></div><h3>${E(x.ti)}</h3><p>${E(x.ds)}</p><div class="it-ft"><div class="it-meta">${(x.m||[]).map(m=>`<span>${ic(m[0],15)}${E(m[1])}</span>`).join("")}</div><div class="it-ac">${x.ll?`<a class="it-mini" href="${gm(x.ll)}" target="_blank" rel="noopener">${E(x.ac||"Rute Peta")}</a>`:""}<span class="it-kw"><button type="button" class="it-ib" data-a="mn" aria-label="Menu aktivitas" aria-haspopup="true" aria-expanded="false">${ic("dots",18)}</button><span class="it-pop" role="menu" hidden><button type="button" role="menuitem" data-a="rm">${ic("trash",15)} Hapus dari jadwal</button></span></span></div></div></div></article></li>${x.tr?`<li class="it-tr" aria-hidden="false">${ic("car",15)}<span>${E(x.tr)}</span></li>`:""}`}
const gm=l=>`https://www.google.com/maps/search/?api=1&query=${l[0]},${l[1]}`;
function tabs(){return DAYS.map(d=>{const a=d.n==S.day,c=S.d[d.n].length;return `<button type="button" role="tab" class="it-tab${a?" on":""}" data-day="${d.n}" aria-selected="${a}"><span class="it-th"><span>${d.tag}</span><span class="it-ts">${a?ic("check",17):E(d.side||"")}</span></span><b>${E(d.tabTitle)}</b><small>${c} Kegiatan • ${E(d.km)}</small></button>`}).join("")}
function timeline(){const d=DAYS[S.day-1],L=S.d[S.day];
 return `<div class="it-tlh"><div><span class="it-ey">Jadwal Terperinci</span><h2>Hari ${d.n}: ${E(d.title)}</h2></div><button type="button" class="it-ord${reorder?" on":""}" data-a="ord" aria-pressed="${reorder}">${ic("tune",18)}<span>${reorder?"Selesai":"Atur Urutan"}</span></button></div>${L.length?`<ol class="it-tl">${L.map((x,i)=>item(x,i,L.length)).join("")}</ol>`:`<p class="it-empty">Belum ada kegiatan di hari ini. Tambahkan destinasi pertama Anda.</p>`}<button type="button" class="it-add" data-a="open">${ic("plusc",20)}<span>+ Tambahkan Destinasi / Tempat Singgah ke Hari ${d.n}</span></button>`}
function mapHead(){const d=DAYS[S.day-1],L=S.d[S.day].filter(x=>x.ll);return `<div class="it-wh"><h3>${ic("map",20)}<span>Peta Jalur Hari ${d.n}</span></h3><span class="it-chip">${L.length} Titik Terhubung</span></div>`}
function mapFoot(){const d=DAYS[S.day-1],L=S.d[S.day].filter(x=>x.ll);let u="";if(L.length){const f=L[0].ll,t=L[L.length-1].ll,w=L.slice(1,-1).map(x=>x.ll.join(",")).join("|");u=L.length==1?gm(f):`https://www.google.com/maps/dir/?api=1&origin=${f}&destination=${t}${w?"&waypoints="+encodeURIComponent(w):""}&travelmode=driving`}
 return `<div class="it-mf"><div><b>${E(d.route)}</b><small>${E(d.tot)}</small></div>${u?`<a class="it-mini on" href="${u}" target="_blank" rel="noopener">Buka Maps</a>`:""}</div>`}
function steps(){const L=S.d[S.day];return L.length?`<ol class="it-steps">${L.map((x,i)=>`<li><span><i>${i+1}</i>${E(x.ti.replace(/^(Makan Siang|Sarapan|Keberangkatan): /,"").split(/ (&|via|\() ?/)[0])}</span><time>${E(x.t)}</time></li>`).join("")}</ol>`:""}
function budget(){const ex=extra(),tot=BASE+ex,pc=tot/LIMIT*100,sisa=LIMIT-tot,cl=pc>100?"r":pc>=85?"a":"g",st=pc>100?"Melebihi batas":pc>=85?"Hampir batas":"Terkendali";
 return `<div class="it-wh"><h3>${ic("wallet",20)}<span>Kalkulator Anggaran</span></h3><span class="it-stt s-${cl}">${st}</span></div><dl class="it-bl"><div><dt>Batas Anggaran Liburan:</dt><dd>${RP(LIMIT)}</dd></div><div><dt>Total Estimasi Terjadwal:</dt><dd class="hl">${RP(tot)}</dd></div></dl><div class="it-gauge" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,Math.round(pc))}" aria-label="Anggaran terpakai"><i class="s-${cl}" style="width:${Math.min(100,pc).toFixed(1)}%"></i></div><div class="it-gl"><span>Terpakai: ${pc.toFixed(1).replace(".",",")}%</span><span class="${sisa<0?"neg":"pos"}">${sisa<0?"Lebih: "+RP(-sisa):"Sisa Kuota: "+RP(sisa)}</span></div><ul class="it-li">${[["bed","Akomodasi (2 Malam)",1100000],["car","Transportasi Sewa Mobil",750000],["food","Konsumsi & Kuliner",420000],["tix","Tiket Destinasi & Wahana",180000]].map(r=>`<li><span>${ic(r[0],16)}${r[1]}</span><b>${RP(r[2])}</b></li>`).join("")}${ex?`<li><span>${ic("plus",16)}Aktivitas Tambahan</span><b>${RP(ex)}</b></li>`:""}</ul>`}
function recs(){const f=RECS.filter(r=>filt=="Semua"||r.c==filt),cats=["Semua","Alam","Budaya","Kuliner"];
 return `<div class="it-wh"><h3>${ic("bookmark",20)}<span>Rekomendasi Kalbar</span></h3><a class="it-all" href="jelajahi.html">Semua</a></div><div class="it-fl" role="group" aria-label="Filter kategori">${cats.map(c=>`<button type="button" class="it-pill${c==filt?" on":""}" data-f="${c}" aria-pressed="${c==filt}">${c}</button>`).join("")}</div><ul class="it-rc">${f.length?f.map(r=>`<li><div class="it-rt">${photo({k:r.k,im:r.im,rm:r.rm,ti:r.ti})}</div><div class="it-rx"><span>${E(r.loc)}</span><b>${E(r.ti)}</b><small>${E(r.sb)}</small></div><button type="button" class="it-plus" data-r="${r.id}" title="Tambahkan ke Jadwal" aria-label="Tambahkan ${E(r.ti)} ke jadwal Hari ${S.day}">${ic("plus",18)}</button></li>`).join(""):`<li class="it-empty">Belum ada rekomendasi di kategori ini.</li>`}</ul>`}
function metrics(){const n=all().length;return [["pinplus-p","Total Singgah",n+" Lokasi","p","pin"],["cal-s","Durasi Wisata","3 Hari 2 Malam","s","cal"],["wal-t","Estimasi Anggaran",RP(BASE+extra()),"t","wallet"]].map(m=>`<div class="it-me"><span class="it-mi m-${m[3]}">${ic(m[4],22)}</span><div><small>${m[1]}</small><b class="${m[3]=="t"?"t":""}">${m[2]}</b></div></div>`).join("")}
function printDoc(){return `<div class="it-pd"><h1>Rencana Perjalanan Wisata Kalimantan Barat</h1><p>3 Hari 2 Malam • Estimasi anggaran ${RP(BASE+extra())} • Disporapar Kalimantan Barat</p>${DAYS.map(d=>`<h2>Hari ${d.n}: ${E(d.title)}</h2><table><tbody>${S.d[d.n].map(x=>`<tr><th>${E(x.t)} WIB</th><td><b>${E(x.ti)}</b><br>${E(x.ds)}<br><small>${(x.m||[]).map(m=>E(m[1])).join(" • ")}</small></td></tr>`).join("")}</tbody></table>`).join("")}</div>`}
/* ---------- kerangka halaman ---------- */
function render(){
 try{if(typeof TR!="undefined")Object.assign(TR.en,EN)}catch(e){}
 S=load();reorder=false;filt="Semua";
 return `<div class="it"><section class="it-hero"><div class="it-w"><div class="it-hc"><div class="it-hr"><div><span class="it-badge">${ic("shield",15)}<span>Itinerari Resmi Pariwisata Khatulistiwa</span></span><h1>Rencana Perjalanan Wisata Kalimantan Barat</h1></div><div class="it-acts"><button type="button" class="it-btn" data-a="pdf">${ic("down",18)}<span>Unduh PDF</span></button><button type="button" class="it-btn" data-a="share">${ic("share",18)}<span>Bagikan</span></button><button type="button" class="it-btn pr" data-a="open">${ic("pinplus",18)}<span>+ Destinasi Baru</span></button></div></div><div class="it-ms" id="it-ms"></div></div></div></section>
 <section class="it-body"><div class="it-w it-grid"><div class="it-main"><div class="it-tabs" role="tablist" aria-label="Pilih hari" id="it-tabs"></div><div class="it-panel" id="it-tl" role="tabpanel"></div></div>
 <aside class="it-side"><div class="it-wd"><div id="it-mh"></div><div class="it-map"><div id="it-m" aria-label="Peta jalur hari terpilih"></div></div><div id="it-mf"></div><div id="it-st"></div></div><div class="it-wd" id="it-bd"></div><div class="it-wd" id="it-rc"></div><div class="it-wd it-sync"><b>Sinkronisasi Jadwal Wisata</b><div><button type="button" class="it-sy" data-a="gcal">${ic("cal",18)}<span>Google Kalender</span></button><button type="button" class="it-sy" data-a="wa">${ic("send",18)}<span>Kirim WhatsApp</span></button></div></div></aside></div></section>
 <div class="it-mo" id="it-mo" hidden><div class="it-dlg" role="dialog" aria-modal="true" aria-labelledby="it-mt"><div class="it-dh"><h3 id="it-mt">Tambah Aktivitas Wisata</h3><button type="button" class="it-ib" data-a="close" aria-label="Tutup">${ic("x",20)}</button></div><form id="it-f" novalidate><label>Nama Tempat / Aktivitas<input name="n" type="text" required maxlength="80" placeholder="Contoh: Rumah Betang Ensaid Panjang Sintang"></label><div class="it-two"><label>Waktu Mulai<input name="t" type="time" value="09:00" required></label><label>Kategori<select name="c"><option value="alam">Wisata Alam</option><option value="budaya">Budaya & Sejarah</option><option value="kuliner">Kuliner Khas</option><option value="belanja">Belanja Oleh-Oleh</option></select></label></div><label>Estimasi Biaya (Rp)<input name="b" type="number" min="0" step="1000" placeholder="50000"></label><label>Catatan Tambahan<textarea name="d" rows="2" maxlength="200" placeholder="Catatan baju ganti, tiket masuk, atau kontak pengelola..."></textarea></label><p class="it-err" id="it-er" role="alert" hidden></p><div class="it-fa"><button type="button" class="it-btn" data-a="close">Batal</button><button type="submit" class="it-btn pr">Simpan ke Jadwal</button></div></form></div></div>
 <div class="it-print" id="it-print"></div></div>`}
function paint(){
 const $=i=>root.querySelector("#"+i);
 $("it-ms").innerHTML=metrics();$("it-tabs").innerHTML=tabs();$("it-tl").innerHTML=timeline();$("it-mh").innerHTML=mapHead();$("it-mf").innerHTML=mapFoot();$("it-st").innerHTML=steps();$("it-bd").innerHTML=budget();$("it-rc").innerHTML=recs();$("it-print").innerHTML=printDoc();
 drawMap();try{if(typeof tl=="function")tl(root)}catch(e){}}
function drawMap(){const m=root.querySelector("#it-m");if(!m)return;
 if(!window.L){if(!m.dataset.f){m.dataset.f=1;m.innerHTML='<a class="it-mini on" style="margin:auto" href="https://www.openstreetmap.org/#map=12/-0.03/109.33" target="_blank" rel="noopener">Buka peta</a>'}return}
 try{if(!map){map=L.map(m,{scrollWheelZoom:false}).setView([-0.03,109.33],12);L.tileLayer(TILE,TO).addTo(map);layer=L.layerGroup().addTo(map);if(window.ResizeObserver)new ResizeObserver(()=>map&&map.invalidateSize()).observe(m)}
  layer.clearLayers();const L2=S.d[S.day].filter(x=>x.ll),pts=L2.map(x=>x.ll);
  L2.forEach((x,i)=>L.marker(x.ll,{icon:L.divIcon({html:`<span class="it-pn">${i+1}</span>`,className:"it-pnw",iconSize:[28,28],iconAnchor:[14,14]})}).addTo(layer).bindPopup(`<b>${E(x.ti)}</b><br>${E(x.t)} WIB`));
  if(pts.length>1)L.polyline(pts,{color:"#8d4b00",weight:3,opacity:.8,dashArray:"6 6"}).addTo(layer);
  if(pts.length)map.fitBounds(L.latLngBounds(pts),{padding:[28,28],maxZoom:15});
  setTimeout(()=>map&&map.invalidateSize(),300)}catch(e){}}
/* ---------- aksi ---------- */
const sort=a=>a.sort((x,y)=>x.t<y.t?-1:x.t>y.t?1:0);
const CAT={alam:["tree","t","Wisata Alam"],budaya:["land","s","Budaya & Sejarah"],kuliner:["food","g","Kuliner Khas"],belanja:["bag","p","Belanja Oleh-Oleh"]};
function nextTime(){const L=S.d[S.day];if(!L.length)return"09:00";const t=L[L.length-1].t.split(":"),h=Math.min(23,+t[0]+2);return String(h).padStart(2,"0")+":"+t[1]}
function addItem(x){S.d[S.day].push(x);if(!x.fix)sort(S.d[S.day]);save();paint();const el=root.querySelector(`[data-id="${x.id}"]`);if(el&&el.scrollIntoView)el.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
function openM(){const mo=root.querySelector("#it-mo"),f=root.querySelector("#it-f");lastFocus=document.activeElement;f.reset();f.t.value=nextTime();root.querySelector("#it-er").hidden=true;mo.hidden=false;document.body.style.overflow="hidden";setTimeout(()=>f.n.focus(),30)}
function closeM(){const mo=root.querySelector("#it-mo");mo.hidden=true;document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function dayText(){const d=DAYS[S.day-1];return `Hari ${d.n}: ${d.title}\n`+S.d[S.day].map(x=>`${x.t} WIB - ${x.ti}`).join("\n")}
function say(m){if(typeof toast=="function")toast(m)}
function onClick(e){
 const t=e.target.closest("[data-a],[data-day],[data-f],[data-r]");
 if(!t){root.querySelectorAll(".it-pop:not([hidden])").forEach(p=>{p.hidden=true;p.previousElementSibling.setAttribute("aria-expanded","false")});return}
 if(t.dataset.day){S.day=+t.dataset.day;reorder=false;save();paint();return}
 if(t.dataset.f){filt=t.dataset.f;root.querySelector("#it-rc").innerHTML=recs();try{tl(root.querySelector("#it-rc"))}catch(x){}return}
 if(t.dataset.r){const r=RECS.find(x=>x.id==t.dataset.r);if(!r)return;const id=r.id+"-"+Date.now();addItem({id,t:nextTime(),du:r.du,ti:r.ti,ds:r.ds,tg:r.tg,ic:r.ic,k:r.k,im:r.im,rm:r.rm,m:r.m,ac:r.ac,ll:r.ll,cost:r.cost,custom:1});say(r.ti+" ditambahkan ke Hari "+S.day);return}
 const a=t.dataset.a,li=t.closest(".it-st"),id=li&&li.dataset.id,L=S.d[S.day],i=L.findIndex(x=>x.id==id);
 if(a=="open")openM();
 else if(a=="close")closeM();
 else if(a=="ord"){reorder=!reorder;root.querySelector("#it-tl").innerHTML=timeline();try{tl(root.querySelector("#it-tl"))}catch(x){}}
 else if(a=="up"||a=="dn"){const j=a=="up"?i-1:i+1;if(i<0||j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];
   /* tukar juga waktu agar urutan dan jam tetap sejalan */const tt=L[i].t;L[i].t=L[j].t;L[j].t=tt;save();paint();const f=root.querySelector(`[data-id="${id}"] [data-a="${a}"]`);if(f&&!f.disabled)f.focus()}
 else if(a=="mn"){const p=t.nextElementSibling,o=p.hidden;root.querySelectorAll(".it-pop").forEach(q=>{q.hidden=true;q.previousElementSibling.setAttribute("aria-expanded","false")});p.hidden=!o;t.setAttribute("aria-expanded",String(o))}
 else if(a=="rm"){if(i<0)return;const x=L.splice(i,1)[0];save();paint();say(x.ti+" dihapus dari jadwal")}
 else if(a=="pdf"){say("Menyiapkan dokumen itinerari…");setTimeout(()=>window.print(),350)}
 else if(a=="share"){const u=location.href,d={title:"Rencana Wisata Kalimantan Barat",text:"Rencana perjalanan wisata Kalimantan Barat dari Disporapar Kalbar.",url:u};
   if(navigator.share)navigator.share(d).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>say("Tautan disalin ke clipboard."),()=>say("Salin tautan dari bilah alamat browser."));else say("Salin tautan dari bilah alamat browser.")}
 else if(a=="gcal"){const d=DAYS[S.day-1],L2=S.d[S.day],y=new Date().getFullYear()+"",ds=new Date(Date.now()+864e5*7),p=n=>String(n).padStart(2,"0"),dt=ds.getFullYear()+p(ds.getMonth()+1)+p(ds.getDate()),f=x=>x?x.replace(":","")+"00":"090000",st=L2.length?L2[0].t:"09:00",en=L2.length?L2[L2.length-1].t:"17:00";
   window.open("https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Wisata Kalbar - Hari "+d.n+": "+d.title)+"&details="+encodeURIComponent(dayText())+"&dates="+dt+"T"+f(st)+"/"+dt+"T"+f(en),"_blank","noopener")}
 else if(a=="wa"){window.open("https://wa.me/?text="+encodeURIComponent("Rencana wisata Kalimantan Barat\n"+dayText()),"_blank","noopener")}
}
function onSubmit(e){e.preventDefault();const f=e.target,n=f.n.value.trim(),er=root.querySelector("#it-er");
 if(!n||!f.t.value){er.textContent="Isi nama tempat dan waktu mulai.";er.hidden=false;(n?f.t:f.n).focus();return}
 const c=CAT[f.c.value]||CAT.alam,b=Math.max(0,parseInt(f.b.value,10)||0),d=f.d.value.trim();
 const x={id:"c-"+Date.now(),t:f.t.value,du:"1 Jam",ti:n,ds:d||"Aktivitas tambahan yang Anda susun sendiri.",tg:c[2],ic:c[0],k:c[1],m:[["cash",b?"Est: "+RP(b):"Biaya belum diisi"]],ac:"Rute Peta",cost:b,custom:1};
 closeM();addItem(x);say("Destinasi baru berhasil ditambahkan ke jadwal.")}
function onKey(e){const mo=root&&root.querySelector("#it-mo");if(!mo||mo.hidden)return;
 if(e.key=="Escape"){e.preventDefault();closeM()}
 else if(e.key=="Tab"){const q=[...mo.querySelectorAll("input,select,textarea,button")].filter(x=>!x.disabled&&x.offsetParent!==null);if(!q.length)return;const a=q[0],z=q[q.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}}
function onImg(e){const i=e.target;if(!i||i.tagName!="IMG"||!i.closest(".it"))return;const fb=i.dataset.fb;if(fb&&!i.dataset.t){i.dataset.t=1;i.src=fb}else i.style.display="none"}
function init(){
 root=document.querySelector(".it");if(!root)return;map=null;layer=null;
 paint();
 root.addEventListener("click",onClick);root.querySelector("#it-f").addEventListener("submit",onSubmit);
 root.querySelector("#it-mo").addEventListener("mousedown",e=>{if(e.target.id=="it-mo")closeM()});
 document.addEventListener("keydown",onKey);root.addEventListener("error",onImg,true);
 window.addEventListener("beforeprint",()=>root.classList.add("printing"));window.addEventListener("afterprint",()=>root.classList.remove("printing"));
 return Promise.resolve()}
const EN={"Itinerari":"Itinerary","Itinerari Resmi Pariwisata Khatulistiwa":"Official Equator Tourism Itinerary","Rencana Perjalanan Wisata Kalimantan Barat":"West Kalimantan Travel Itinerary","Unduh PDF":"Download PDF","Bagikan":"Share","+ Destinasi Baru":"+ New Destination","Total Singgah":"Total Stops","Durasi Wisata":"Trip Duration","Estimasi Anggaran":"Estimated Budget","Jadwal Terperinci":"Detailed Schedule","Atur Urutan":"Reorder","Selesai":"Done","Rekomendasi Kalbar":"West Kalimantan Picks","Semua":"All","Alam":"Nature","Budaya":"Culture","Kuliner":"Culinary","Kalkulator Anggaran":"Budget Calculator","Terkendali":"On track","Hampir batas":"Near limit","Melebihi batas":"Over limit","Batas Anggaran Liburan:":"Trip Budget Limit:","Total Estimasi Terjadwal:":"Scheduled Estimate Total:","Akomodasi (2 Malam)":"Accommodation (2 Nights)","Transportasi Sewa Mobil":"Car Rental","Konsumsi & Kuliner":"Food & Dining","Tiket Destinasi & Wahana":"Tickets & Rides","Aktivitas Tambahan":"Extra Activities","Sinkronisasi Jadwal Wisata":"Sync Trip Schedule","Google Kalender":"Google Calendar","Kirim WhatsApp":"Send via WhatsApp","Buka Maps":"Open Maps","Rute Peta":"Route Map","Menu Favorit":"Favorite Menu","Jadwal Kapal":"Boat Schedule","Hapus dari jadwal":"Remove from schedule","Tambah Aktivitas Wisata":"Add Tourism Activity","Nama Tempat / Aktivitas":"Place / Activity Name","Waktu Mulai":"Start Time","Kategori":"Category","Wisata Alam":"Nature Tourism","Budaya & Sejarah":"Culture & History","Kuliner Khas":"Local Cuisine","Belanja Oleh-Oleh":"Souvenir Shopping","Estimasi Biaya (Rp)":"Estimated Cost (Rp)","Catatan Tambahan":"Additional Notes","Batal":"Cancel","Simpan ke Jadwal":"Save to Schedule","Belum ada kegiatan di hari ini. Tambahkan destinasi pertama Anda.":"No activities on this day yet. Add your first destination."};
return {render,init}})();
