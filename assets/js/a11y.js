/* Menu aksesibilitas Disporapar Kalbar (tidak dimuat di halaman admin) */
(function(){
"use strict";
var K="a11y",D=document,H=D.documentElement;
var DEF={fs:0,con:"",flt:"",ls:0,ws:0,lh:0,al:"",links:0,heads:0,font:0,noanim:0,noimg:0,cur:0,guide:0,mask:0,focus:0};
var S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(K)||"{}"))}catch(e){S=Object.assign({},DEF)}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var CLS=[["links","a11y-links"],["heads","a11y-heads"],["font","a11y-font"],["noanim","a11y-noanim"],["noimg","a11y-noimg"],["cur","a11y-cur"],["focus","a11y-focus"]];
function apply(){var a=H.dataset;a.fs=S.fs;a.con=S.con;a.flt=S.flt;a.ls=S.ls;a.ws=S.ws;a.lh=S.lh;a.al=S.al;
CLS.forEach(function(x){H.classList.toggle(x[1],!!S[x[0]])});moveGuide(lastY)}
var lastY=Math.round(innerHeight/2);
apply();
var TX={
id:{open:"Buka menu aksesibilitas",title:"Aksesibilitas",close:"Tutup",reset:"Atur ulang semua",skip:"Lewati ke konten utama",
 g1:"Teks dan keterbacaan",fs:"Ukuran teks",ls:"Jarak huruf",ws:"Jarak kata",lh:"Tinggi baris",al:"Perataan teks",left:"Kiri",center:"Tengah",right:"Kanan",font:"Font mudah dibaca",links:"Sorot tautan",heads:"Sorot judul",
 g2:"Kontras dan warna",con:"Kontras",hc:"Kontras tinggi",dk:"Kontras gelap",lt:"Kontras terang",flt:"Filter warna",inv:"Balik warna",gray:"Hitam putih",lowsat:"Saturasi rendah",highsat:"Saturasi tinggi",
 g3:"Navigasi dan tampilan",noanim:"Hentikan animasi",noimg:"Sembunyikan gambar",cur:"Kursor besar",guide:"Panduan baca",mask:"Masker baca",focus:"Sorot fokus keyboard",
 g4:"Baca teks (suara)",rpage:"Baca halaman",rsel:"Baca teks terpilih",pause:"Jeda / lanjut",stop:"Berhenti",nosp:"Browser ini tidak mendukung suara.",
 off:"Mati",lvl:"Tingkat",hint:"Pintasan: Alt + A. Pengaturan disimpan di perangkat ini."},
en:{open:"Open accessibility menu",title:"Accessibility",close:"Close",reset:"Reset all",skip:"Skip to main content",
 g1:"Text and readability",fs:"Text size",ls:"Letter spacing",ws:"Word spacing",lh:"Line height",al:"Text alignment",left:"Left",center:"Center",right:"Right",font:"Readable font",links:"Highlight links",heads:"Highlight headings",
 g2:"Contrast and colors",con:"Contrast",hc:"High contrast",dk:"Dark contrast",lt:"Light contrast",flt:"Color filter",inv:"Invert colors",gray:"Grayscale",lowsat:"Low saturation",highsat:"High saturation",
 g3:"Navigation and display",noanim:"Stop animations",noimg:"Hide images",cur:"Large cursor",guide:"Reading guide",mask:"Reading mask",focus:"Highlight keyboard focus",
 g4:"Read aloud (speech)",rpage:"Read page",rsel:"Read selection",pause:"Pause / resume",stop:"Stop",nosp:"This browser does not support speech.",
 off:"Off",lvl:"Level",hint:"Shortcut: Alt + A. Settings are saved on this device."}};
function L(){return TX[(H.lang||"id")=="en"?"en":"id"]}
function el(t,a,h){var e=D.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var FS=[90,100,110,125,150,175];
function tog(k,l){return '<button type="button" class="a11y-t" data-a="tog" data-k="'+k+'" aria-pressed="false">'+esc(l)+'</button>'}
function opts(k,l,o){return '<div class="a11y-r"><span class="a11y-l">'+esc(l)+'</span><div class="a11y-g">'+o.map(function(x){return '<button type="button" class="a11y-t" data-a="opt" data-k="'+k+'" data-v="'+x[0]+'" aria-pressed="false">'+esc(x[1])+'</button>'}).join("")+'</div></div>'}
function step(k,l){return '<div class="a11y-r a11y-s"><span class="a11y-l">'+esc(l)+'</span><span class="a11y-sp"><button type="button" class="a11y-b" data-a="dn" data-k="'+k+'" aria-label="'+esc(l)+' −">−</button><output data-o="'+k+'"></output><button type="button" class="a11y-b" data-a="up" data-k="'+k+'" aria-label="'+esc(l)+' +">+</button></span></div>'}
function markup(){var t=L();return '<div class="a11y-h"><h2 id="a11y-title">'+esc(t.title)+'</h2><button type="button" class="a11y-x" data-a="close" aria-label="'+esc(t.close)+'">✕</button></div><div class="a11y-body">'+
'<section><h3>'+esc(t.g1)+'</h3>'+step("fs",t.fs)+step("ls",t.ls)+step("ws",t.ws)+step("lh",t.lh)+opts("al",t.al,[["left",t.left],["center",t.center],["right",t.right]])+'<div class="a11y-g">'+tog("font",t.font)+tog("links",t.links)+tog("heads",t.heads)+'</div></section>'+
'<section><h3>'+esc(t.g2)+'</h3>'+opts("con",t.con,[["hc",t.hc],["dk",t.dk],["lt",t.lt]])+opts("flt",t.flt,[["inv",t.inv],["gray",t.gray],["lowsat",t.lowsat],["highsat",t.highsat]])+'</section>'+
'<section><h3>'+esc(t.g3)+'</h3><div class="a11y-g">'+tog("noanim",t.noanim)+tog("noimg",t.noimg)+tog("cur",t.cur)+tog("guide",t.guide)+tog("mask",t.mask)+tog("focus",t.focus)+'</div></section>'+
'<section><h3>'+esc(t.g4)+'</h3><div class="a11y-g"><button type="button" class="a11y-t" data-a="rpage">'+esc(t.rpage)+'</button><button type="button" class="a11y-t" data-a="rsel">'+esc(t.rsel)+'</button><button type="button" class="a11y-t" data-a="pause">'+esc(t.pause)+'</button><button type="button" class="a11y-t" data-a="stop">'+esc(t.stop)+'</button></div><p id="a11y-note" class="a11y-n" role="status"></p></section>'+
'<button type="button" class="a11y-reset" data-a="reset">'+esc(t.reset)+'</button><p class="a11y-n">'+esc(t.hint)+'</p></div>'}
var btn,panel,skip,guide,mt,mb;
function lvl(k,v){var t=L();if(k=="fs")return FS[v+1]+"%";return v?t.lvl+" "+v:t.off}
function refresh(){if(!panel)return;
panel.querySelectorAll("[data-a=tog]").forEach(function(b){b.setAttribute("aria-pressed",S[b.dataset.k]?"true":"false")});
panel.querySelectorAll("[data-a=opt]").forEach(function(b){b.setAttribute("aria-pressed",S[b.dataset.k]==b.dataset.v?"true":"false")});
panel.querySelectorAll("output[data-o]").forEach(function(o){o.textContent=lvl(o.dataset.o,S[o.dataset.o])})}
var LIM={fs:[-1,4],ls:[0,3],ws:[0,3],lh:[0,3]};
function change(){apply();save();refresh();
if(S.noanim){var p=D.querySelector("#car .pp");if(p&&p.textContent.indexOf("❚")>-1)p.click()}}
function moveGuide(y){lastY=y;if(guide)guide.style.display=S.guide?"block":"none";if(guide&&S.guide)guide.style.top=(y-3)+"px";
if(mt){mt.style.display=mb.style.display=S.mask?"block":"none";if(S.mask){mt.style.top="0";mt.style.height=Math.max(0,y-60)+"px";mb.style.top=(y+60)+"px";mb.style.bottom="0"}}}
// ---- text to speech
var SS=window.speechSynthesis;
function say(text){stop();var n=D.getElementById("a11y-note");if(!SS){if(n)n.textContent=L().nosp;return}
var u=String(text||"").replace(/\s+/g," ").trim();if(!u)return;var parts=u.match(/[^.!?]+[.!?]*\s*/g)||[u],cur="",out=[];
parts.forEach(function(p){if((cur+p).length>180&&cur){out.push(cur);cur=p}else cur+=p});if(cur)out.push(cur);
out.forEach(function(c){var s=new SpeechSynthesisUtterance(c);s.lang=(H.lang=="en")?"en-US":(H.lang&&H.lang!="id"?H.lang:"id-ID");SS.speak(s)})}
function stop(){if(SS)SS.cancel()}
function openP(o){if(!panel)return;var on=o==null?!panel.classList.contains("open"):o;panel.classList.toggle("open",on);btn.setAttribute("aria-expanded",on?"true":"false");
if(on){setTimeout(function(){var x=panel.querySelector(".a11y-x");if(x)x.focus()},30)}else btn.focus()}
function reset(){S=Object.assign({},DEF);stop();change()}
function onClick(e){var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a,k=b.dataset.k;
if(a=="close")return openP(false);
if(a=="tog"){S[k]=S[k]?0:1;return change()}
if(a=="opt"){S[k]=S[k]==b.dataset.v?"":b.dataset.v;return change()}
if(a=="up"||a=="dn"){var d=a=="up"?1:-1,l=LIM[k];S[k]=Math.max(l[0],Math.min(l[1],S[k]+d));return change()}
if(a=="reset")return reset();
if(a=="rpage"){var m=D.querySelector("main");return say(m?m.innerText:"")}
if(a=="rsel")return say(String(getSelection()));
if(a=="pause"){if(SS){SS.paused?SS.resume():SS.pause()}return}
if(a=="stop")return stop()}
function build(){if(D.getElementById("a11y-btn"))return;
btn=el("button",{id:"a11y-btn",type:"button","aria-haspopup":"dialog","aria-expanded":"false","aria-controls":"a11y-panel"},'<i class="a11y-ic" aria-hidden="true"></i>');
panel=el("aside",{id:"a11y-panel",role:"dialog","aria-labelledby":"a11y-title",tabindex:"-1"});
guide=el("div",{id:"a11y-guide","aria-hidden":"true"});mt=el("div",{"class":"a11y-m","aria-hidden":"true"});mb=el("div",{"class":"a11y-m","aria-hidden":"true"});
skip=el("a",{"class":"a11y-skip",href:"#"},"");
H.appendChild(btn);H.appendChild(panel);H.appendChild(guide);H.appendChild(mt);H.appendChild(mb);D.body.insertBefore(skip,D.body.firstChild);
btn.onclick=function(){openP()};panel.addEventListener("click",onClick);
skip.onclick=function(e){e.preventDefault();var m=D.querySelector("main");if(m){m.setAttribute("tabindex","-1");m.focus();m.scrollIntoView()}};
labels();moveGuide(lastY)}
function labels(){var t=L();btn.setAttribute("aria-label",t.open);btn.title=t.open;skip.textContent=t.skip;panel.innerHTML=markup();refresh()}
D.addEventListener("keydown",function(e){if(e.altKey&&(e.key||"").toLowerCase()=="a"){e.preventDefault();openP()}else if(e.key=="Escape"&&panel&&panel.classList.contains("open"))openP(false)});
D.addEventListener("mousemove",function(e){if(S.guide||S.mask)moveGuide(e.clientY)},{passive:true});
D.addEventListener("touchmove",function(e){if((S.guide||S.mask)&&e.touches[0])moveGuide(e.touches[0].clientY)},{passive:true});
addEventListener("pagehide",stop);
function ready(f){D.readyState=="loading"?D.addEventListener("DOMContentLoaded",f):f()}
ready(function(){build();new MutationObserver(function(){if(panel){var o=panel.classList.contains("open");labels();panel.classList.toggle("open",o)}}).observe(H,{attributes:true,attributeFilter:["lang"]})});
})();
