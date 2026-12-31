(()=>{
"use strict";
const $=id=>document.getElementById(id), body=document.body, stage=$("stage"), H=ISI.namaDia, M=ISI.namaKamu, Y=ISI.tahun;

/* ---------- Words of the interface ---------- */
const T={
 en:{indonesia:"Indonesia",thailand:"Thailand",lead:`${H}, wait for ${Y} with me`,note:"Our clocks say the same thing. One midnight, two countries.",lastMinute:"Last minute. Get ready to count out loud!",
  enter:"Turn the sound on and wait",open:`Open ${Y}`,openLead:`It's ${Y}, ${H}`,openNote:"The sky is ready when you are. Best with sound.",wishBtn:"Release a wish",lateBtn:"Count from 10 first",downBtn:"One more thing to celebrate",light:"Light a candle",blow:"Blow them out together",relight:"Light them again",units:["days","hours","minutes","seconds"],
  greetNote:"Same second, same sky. Tap anywhere to light your own.",reasonsTitle:"Tap the sky",reasonBtn:"Light another one",reasonStart:"Every firework here is one thing I love about you.",reasonCount:(a,b)=>`${a} of ${b}`,
  letterTitle:"One last lantern, just for you",letterBtn:"Open the letter",oldBtn:"Read last year's letter again",oldTitle:"My letter from last New Year",yearTitle:"How we got here",photoTitle:"Places we went together",boothTitle:"Matching shirts, two countries",videoTitle:"Press play",notesTitle:"Four things I want to say",
  fortuneTitle:"Shake for your fortune",fortuneText:"Like siam si at the temple, except every stick in this cup is from me.",shakeBtn:"Shake the cup",stick:n=>`Stick ${n}`,
  againBtn:"Count down again",wishLabel:`What do you wish for in ${Y}?`,wishNote:`It stays on your phone. You'll see it again at sunrise, and you can send it to ${M} then if you want.`,wishShare:`Send to ${M}`,wishCopied:`Copied. Paste it in your chat with ${M}.`,wishHello:`My wish for ${Y}:`,wishSend:"Release it",cancel:"Not now",close:"Close",prev:"Previous",next:"Next",wishBack:"You sent these up before midnight. May they come true.",
  sound:"Sound",langLabel:"เปลี่ยนเป็นภาษาไทย",greet:"Happy New Year",photo:n=>`Photo ${n}`},
 th:{indonesia:"อินโดนีเซีย",thailand:"ไทย",lead:`${H} มารอปี ${Y} ด้วยกันนะ`,note:"นาฬิกาของเราตรงกัน เที่ยงคืนเดียวกัน แค่อยู่คนละประเทศ",lastMinute:"นาทีสุดท้ายแล้ว เตรียมนับดังๆ ด้วยกันนะ!",
  enter:"เปิดเสียงแล้วรอด้วยกัน",open:`เปิดปี ${Y}`,openLead:`ปี ${Y} แล้วนะ ${H}`,openNote:"ท้องฟ้าพร้อมแล้ว เปิดเสียงด้วยนะ",wishBtn:"ปล่อยโคมขอพร",lateBtn:"นับถอยหลังจาก 10 ก่อน",downBtn:"ยังมีอีกเรื่องที่ต้องฉลอง",light:"จุดเทียน",blow:"เป่าเทียนด้วยกัน",relight:"จุดเทียนอีกครั้ง",units:["วัน","ชั่วโมง","นาที","วินาที"],
  greetNote:"วินาทีเดียวกัน ฟ้าผืนเดียวกัน แตะตรงไหนก็ได้เพื่อจุดพลุของเธอเอง",reasonsTitle:"แตะที่ท้องฟ้า",reasonBtn:"จุดอีกหนึ่งลูก",reasonStart:"พลุทุกลูกตรงนี้ คือหนึ่งสิ่งที่ฉันรักในตัวเธอ",reasonCount:(a,b)=>`${a} จาก ${b}`,
  letterTitle:"โคมดวงสุดท้าย สำหรับเธอคนเดียว",letterBtn:"เปิดจดหมาย",oldBtn:"อ่านจดหมายปีที่แล้วอีกครั้ง",oldTitle:"จดหมายของฉันจากปีใหม่ที่แล้ว",yearTitle:"กว่าจะมาถึงวันนี้",photoTitle:"ที่ที่เราไปด้วยกัน",boothTitle:"เสื้อคู่ของเรา จากสองประเทศ",videoTitle:"กดเล่นดูนะ",notesTitle:"สี่เรื่องที่อยากบอกเธอ",
  fortuneTitle:"เขย่าเซียมซีรับปีใหม่",fortuneText:"เหมือนเซียมซีที่วัด แต่ทุกใบในกระบอกนี้มาจากฉัน",shakeBtn:"เขย่าเซียมซี",stick:n=>`ใบที่ ${n}`,
  againBtn:"นับถอยหลังอีกครั้ง",wishLabel:`ปี ${Y} เธออยากขอพรอะไร`,wishNote:`คำขอจะอยู่ในเครื่องของเธอ แล้วจะได้เห็นอีกครั้งตอนพระอาทิตย์ขึ้น ถ้าอยากส่งให้ ${M} ก็ส่งได้ตอนนั้น`,wishShare:`ส่งให้ ${M}`,wishCopied:`คัดลอกแล้ว วางในแชตกับ ${M} ได้เลย`,wishHello:`คำขอพรปี ${Y} ของฉัน:`,wishSend:"ปล่อยโคม",cancel:"ยังก่อน",close:"ปิด",prev:"ก่อนหน้า",next:"ถัดไป",wishBack:"คำขอที่เธอปล่อยขึ้นไปก่อนเที่ยงคืน ขอให้เป็นจริงนะ",
  sound:"เสียง",langLabel:"Switch to English",greet:"Happy New Year",photo:n=>`รูปที่ ${n}`}
};
const store={get(k,d){try{return JSON.parse(localStorage.getItem("ny27_"+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem("ny27_"+k,JSON.stringify(v))}catch(e){}}};
let lang=store.get("lang",ISI.bahasa)==="th"?"th":"en"; const t=k=>T[lang][k], L=v=>v==null?"":typeof v==="string"||Array.isArray(v)?v:(v[lang]??v.en??v.th);
const el=(tag,text,cls)=>{const e=document.createElement(tag); if(text!=null) e.textContent=text; if(cls) e.className=cls; return e;};

/* ---------- Clock: corrected against the web server when the phone's clock is off ---------- */
const q=new URLSearchParams(location.search); let offset=0; const now=()=>Date.now()+offset;
let target=Date.parse(ISI.jam12), state="before", armed=false, lateLoad=false, shownSec=null, reason=-1;
if(q.has("demo")) target=Date.now()+(Math.max(3,+q.get("demo")||20))*1000; else if(q.has("buka")) target=Date.now()-1000;
if(location.protocol.startsWith("http")&&!q.has("demo")&&!q.has("buka")){ const a=Date.now(); fetch(location.href,{method:"HEAD",cache:"no-store"}).then(r=>{ const d=Date.parse(r.headers.get("date")),b=Date.now(); if(d&&b-a<4000){ const o=d+500-(a+b)/2; if(Math.abs(o)>2500) offset=o; } if(state==="gate"&&now()<target){ lateLoad=false; setState("before"); } }).catch(()=>{}); }

const sky=new Show($("sky"),$("water"));
let annivSky=null, tapSky=null, timers=[]; const later=(f,ms)=>timers.push(setTimeout(f,ms)); const clearAll=()=>{timers.forEach(clearTimeout);timers=[]};

function setState(s){ state=s; sky.hush=s!=="party"; body.dataset.state=s; body.classList.toggle("locked",s!=="party"); buttons(); shownSec=null; }
function buttons(){
  const gate=state==="gate"; $("enterBtn").hidden=!(gate||(state==="before"&&!armed)); $("enterBtn").textContent=gate?t("open"):t("enter");
  $("wishBtn").hidden=!(state==="before"&&armed); $("lateBtn").hidden=!gate; if(state!=="party") $("downBtn").hidden=true;
  $("countLead").textContent=gate?t("openLead"):t("lead"); $("countNote").textContent=gate?t("openNote"):t("note"); $("digits").hidden=gate;
}
function digits(str){ const box=$("digits"); if(box.children.length!==str.length){ box.replaceChildren(...[...str].map(c=>el(c===":"?"i":"span",c))); } else [...str].forEach((c,i)=>{ if(box.children[i].textContent!==c) box.children[i].textContent=c; }); }
const ID=["","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh"], TH=["","หนึ่ง","สอง","สาม","สี่","ห้า","หก","เจ็ด","แปด","เก้า","สิบ"];

function tick(){
  const wib=new Date(now()+7*3600e3).toISOString().slice(11,16); document.querySelectorAll(".clock").forEach(c=>{ if(c.textContent!==wib) c.textContent=wib; });
  if(state!=="before"&&state!=="final") return;
  const s=Math.ceil((target-now())/1000); if(s===shownSec) return;
  if(s<=0) return party(); shownSec=s;
  if(s<=10){ if(state!=="final"){ if($("wishBox").open){ release(); $("wishBox").close(); } setState("final"); shownSec=s; }
    const n=$("finalNum"); n.textContent=s; n.classList.remove("pop"); void n.offsetWidth; n.classList.add("pop"); $("finalId").textContent=ID[s]; $("finalTh").textContent=TH[s]; Sound.beat(s); return; }
  if(s===14) Sound.fade(0);
  const p=v=>String(v).padStart(2,"0"), h=Math.floor(s/3600); digits(s<60?String(s):(h?p(h)+":":"")+p(Math.floor(s/60)%60)+":"+p(s%60));
  if(s<=60) $("countNote").textContent=t("lastMinute");
}
setInterval(tick,100);

/* ---------- Midnight ---------- */
function party(){
  setState("party"); body.classList.add("locked"); clearAll(); scrollTo({top:0,behavior:"instant"});
  stage.classList.remove("flash"); void stage.offsetWidth; stage.classList.add("flash"); $("greet").classList.remove("show");
  Sound.bells(); Confetti.go(); if(!Sound.on) $("soundBtn").classList.add("nudge");
  [.12,.3,.5,.7,.88].forEach((x,i)=>{ sky.burst(x*sky.w,(i%2?.3:.17)*sky.h,"double",Show.colors[i],.8); later(()=>sky.launch(x,.2+Math.random()*.2,"peony"),250+i*130); });
  later(()=>sky.write(String(Y),.34,3.4),1500);
  later(()=>Sound.song(.75,true),1800);
  later(()=>{ $("greet").classList.add("show"); },5600);
  const kinds=["willow","heart","ring","peony","crackle","heart","double","willow"];
  for(let i=0;i<26;i++) later(()=>sky.launch(.08+Math.random()*.84,.1+Math.random()*.42,kinds[i%8],null,.75+Math.random()*.45),6400+i*560);
  for(let i=0;i<22;i++) later(()=>sky.launch(.05+(i%11)*.09,.12+Math.random()*.3,i%3?"peony":"willow",null,.95),21500+i*150);
  later(()=>sky.launch(.5,.27,"heart","#ff5d8f",1.6),25600); later(()=>Confetti.go(110),25900);
  for(let i=0;i<12;i++) later(()=>sky.lamp({fast:1.7}),2500+i*900);
  later(()=>{ $("after").hidden=false; tapSky=tapSky||new Show($("tapSky")); if(!annivSky){ annivSky=new Show($("annivSky")); Drift.attach(annivSky); } landing.observe($("lantern")); $("downBtn").hidden=false; body.classList.remove("locked"); renderWishes(); },10500);
  later(ambient,28500);
}
function ambient(){ if(state!=="party") return; if(sky.visible&&!document.hidden){ sky.launch(.1+Math.random()*.8,.12+Math.random()*.36,null,null,.6+Math.random()*.4); if(Math.random()<.5&&sky.lamps.length<14) sky.lamp(); } later(ambient,900+Math.random()*1500); }

/* lanterns drift up while we wait */
for(let i=0;i<(Show.small?9:16);i++) sky.lamp({y:.12+Math.random()*.8});
setInterval(()=>{ if(sky.visible&&!document.hidden&&(state==="before"||state==="gate")&&sky.lamps.length<(Show.small?11:18)) sky.lamp(); },2600);

/* ---------- Sound, screen, preloading ---------- */
const song=$("song"); song.src=ISI.lagu;
function soundUI(){ $("soundBtn").setAttribute("aria-pressed",Sound.on); $("soundBtn").classList.remove("nudge"); }
function songNow(){ if(state==="party") Sound.song(.75); else if(state==="before"&&target-now()>16000) Sound.song(.35); }
$("soundBtn").onclick=()=>{ Sound.set(!Sound.on); if(Sound.on) songNow(); soundUI(); };
let lock; async function awake(){ try{ lock=await navigator.wakeLock.request("screen"); }catch(e){} }
document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&armed){ awake(); if(Sound.on) Sound.unlock(); } });
function arm(){ armed=true; Sound.set(true); soundUI(); awake(); }
$("enterBtn").onclick=()=>{ const wasGate=state==="gate"; arm(); if(wasGate) party(); else { songNow(); buttons(); preload(); } };
$("lateBtn").onclick=()=>{ arm(); target=now()+10400; setState("before"); };
$("againBtn").onclick=()=>{ clearAll(); arm(); Sound.fade(0); scrollTo({top:0,behavior:"instant"}); target=now()+10900; $("greet").classList.remove("show"); setState("before"); };
$("downBtn").onclick=()=>$("anniv").scrollIntoView();
const BOOTH=ISI.fotoKembar||[];
let loaded=false; function preload(){ if(loaded) return; loaded=true; [...ISI.foto,...BOOTH].forEach(f=>{ new Image().src=f.file; }); document.querySelectorAll("#videos video").forEach(v=>{ v.preload="auto"; v.load(); }); }
stage.addEventListener("pointerdown",e=>{ if(state!=="party"||e.target.closest("button")) return; const r=$("sky").getBoundingClientRect(); sky.launch((e.clientX-r.left)/r.width,Math.min(.8,Math.max(.06,(e.clientY-r.top)/r.height))); });

/* ---------- Wishes ---------- */
$("wishBtn").onclick=()=>$("wishBox").showModal(); $("wishCancel").onclick=()=>$("wishBox").close();
/* any length is kept in full; the lantern in the sky only carries the first words. Also called at 10 seconds so a half-typed wish is not lost */
function release(){ const v=$("wishText").value.trim(); if(!v) return; store.set("wishes",[...store.get("wishes",[]),v]); const line=v.replace(/\s+/g," "); sky.lamp({x:.5,size:1.15,text:line.length>32?line.slice(0,30).trim()+"…":line,y:.98,fast:1.5}); Sound.chime(); $("wishText").value=""; }
$("wishForm").onsubmit=e=>{ e.preventDefault(); release(); $("wishBox").close(); };
function renderWishes(){ const w=store.get("wishes",[]); $("wishes").replaceChildren(...(w.length?[el("p",t("wishBack")),...w.map(x=>el("blockquote",x,x.length>90?"long":"")),wishShare(w)]:[])); }
/* nothing is sent by the page: it opens the phone's share menu, or copies the text where there is none */
function wishShare(w){
  const d=el("div"),b=el("button",t("wishShare")),n=el("p"),text=[t("wishHello"),...w].join("\n\n"); d.className="wishShare"; b.className="btn"; b.type="button"; n.setAttribute("role","status"); d.append(b,n);
  b.onclick=async()=>{
    if(navigator.share) try{ await navigator.share({text}); return; }catch(e){ if(e.name==="AbortError") return; }
    try{ await navigator.clipboard.writeText(text); }
    catch(e){ const a=el("textarea"); a.value=text; a.style.cssText="position:fixed;opacity:0"; d.append(a); a.select(); const ok=document.execCommand("copy"); a.remove(); if(!ok){ prompt(t("wishShare"),text); return; } }
    n.textContent=t("wishCopied");
  };
  return d;
}

/* ---------- Five months ---------- */
const A=ISI.anniversary, anniv=$("anniv"); let lit=0, blown=false, wait=false;
$("cake").innerHTML=Couple.cake(); document.querySelectorAll(".puff").forEach(e=>e.innerHTML=`<svg viewBox="-13 -15 26 25" width="100%" style="display:block">${Couple.heart(0,0,1,"#ff5d8f")}</svg>`); document.querySelectorAll(".pal.bear").forEach(e=>e.innerHTML=Couple.bear()); document.querySelectorAll(".pal.bunny").forEach(e=>e.innerHTML=Couple.bunny());
function annivPaint(pop){
  const c=lit&&!blown?A.lilin[lit-1]:null; $("annivTitle").textContent=blown?L(A.ucapan):c?L(c.bulan):L(A.judul); $("annivBody").textContent=blown?L(A.pesan):c?L(c.cerita):L(A.pembuka);
  $("annivBtn").textContent=blown?t("relight"):lit===5?t("blow"):t("light"); $("since").hidden=!blown;
  anniv.dataset.lit=lit; anniv.style.setProperty("--lit",lit); anniv.classList.toggle("blown",blown); if(annivSky) annivSky.season=blown?6:lit;
  document.querySelectorAll("#cake .candle").forEach((e,i)=>e.classList.toggle("lit",!blown&&i<lit));
  if(pop){ const x=$("annivText"); x.classList.remove("new"); void x.offsetWidth; x.classList.add("new"); } sinceTick();
}
function sinceTick(){ if(!blown) return; const s=Math.max(0,Math.floor((now()-Date.parse(A.mulai))/1000)),v=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60],b=$("since"); if(b.children.length!==4) b.replaceChildren(...v.map(()=>{ const d=el("div"); d.append(el("b"),el("span")); return d; })); v.forEach((n,i)=>{ b.children[i].children[0].textContent=n; b.children[i].children[1].textContent=t("units")[i]; }); }
setInterval(sinceTick,1000);
function walk(ms){ anniv.classList.add("walking"); setTimeout(()=>anniv.classList.remove("walking"),ms); }
function lightNext(){
  if(wait) return;
  if(blown){ blown=false; lit=0; walk(1500); return annivPaint(true); }
  if(lit<5){ lit++; Sound.note(lit-1); walk(1500); annivPaint(true); wait=true; setTimeout(()=>wait=false,650); return; }
  /* all five are lit: blow, dark, hug */
  wait=true; anniv.classList.add("blowing"); Sound.blow();
  setTimeout(()=>{ anniv.classList.remove("blowing"); anniv.classList.add("quietText"); blown=true; annivPaint(); walk(1100); },800);
  setTimeout(()=>{ anniv.classList.add("hug"); Sound.bells(); Confetti.go(150,true); const S=annivSky; S.write("5",.24,2.2,Math.min(S.w*.42,S.h*.24)); [.14,.86].forEach((x,i)=>S.launch(x,.2+i*.05,"heart",null,.9)); },1900);
  for(let i=0;i<4;i++) setTimeout(()=>annivSky.launch((i%2?.8:.05)+Math.random()*.15,.1+Math.random()*.24,i%2?"peony":"heart",null,.7),3600+i*480);
  setTimeout(()=>{ annivSky.p.forEach(p=>{ if(p.hold){ p.age=p.hold; p.life=Math.min(p.life,.5); } }); },5000);
  setTimeout(()=>{ anniv.classList.remove("quietText"); annivPaint(true); wait=false; },5600);
}
$("annivBtn").onclick=()=>{ if(!wait&&blown) anniv.classList.remove("hug"); lightNext(); }; $("cake").onclick=()=>{ if(!blown) lightNext(); };
[$("bear"),$("bunny")].forEach(e=>e.onclick=()=>{ e.classList.remove("hop"); void e.offsetWidth; e.classList.add("hop"); Sound.chime(); const r=e.getBoundingClientRect(),q=anniv.getBoundingClientRect(); if(annivSky) annivSky.burst(r.left-q.left+r.width/2,r.top-q.top,"heart","#ff5d8f",.12); });

/* ---------- Tap the sky ---------- */
function nextReason(x=.2+Math.random()*.6,y=.14+Math.random()*.16){ reason=(reason+1)%ISI.alasan.length; if(tapSky) tapSky.launch(x,y,reason%5===4?"heart":null,null,.85); setTimeout(()=>{ showReason(); const r=$("reasonText"); r.classList.remove("new"); void r.offsetWidth; r.classList.add("new"); },750); }
function showReason(){ $("reasonText").textContent=reason<0?t("reasonStart"):L(ISI.alasan[reason]); $("reasonCount").textContent=reason<0?"":t("reasonCount")(reason+1,ISI.alasan.length); }
$("reasons").addEventListener("click",e=>{ if(e.target.closest("button")) return nextReason(); const r=$("reasons").getBoundingClientRect(); nextReason((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height); });

/* ---------- Letter ---------- */
$("letterBtn").onclick=()=>{ $("lantern").classList.add("open"); $("letterBtn").setAttribute("aria-expanded","true"); $("letterBody").hidden=false; Sound.chime(); Confetti.go(90,true); };
const landing=new IntersectionObserver(e=>{ if(e.some(x=>x.isIntersecting)){ $("lantern").classList.add("landed"); landing.disconnect(); } },{rootMargin:"0px 0px -12% 0px"});
$("oldBtn").onclick=()=>{ $("oldBox").showModal(); $("oldBox").scrollTop=0; }; if(!ISI.suratLama.length) $("oldBtn").hidden=true;
$("oldBody").replaceChildren(...ISI.suratLama.map(x=>el("p",x)));

/* ---------- Photos ---------- */
let cur=0, album=ISI.foto; function view(i,from){ album=from||album; cur=(i+album.length)%album.length; const f=album[cur]; $("viewImg").src=f.file; $("viewImg").alt=t("photo")(cur+1); $("viewCap").textContent=L(f.tulisan); }
ISI.foto.forEach((f,i)=>{ const b=el("button",null,i%5===0?"big":""); b.type="button"; const im=el("img"); im.loading="lazy"; im.src=f.file; b.append(im); b.onclick=()=>{ view(i,ISI.foto); $("viewer").showModal(); }; $("strip").append(b); });
BOOTH.forEach((f,i)=>{ const b=el("button"); b.type="button"; const im=el("img"); im.loading="lazy"; im.src=f.file; im.alt=""; b.append(im); b.onclick=()=>{ view(i,BOOTH); $("viewer").showModal(); }; $("boothStrip").append(b); }); $("booth").hidden=!BOOTH.length;
$("viewPrev").onclick=()=>view(cur-1); $("viewNext").onclick=()=>view(cur+1);
$("viewer").addEventListener("keydown",e=>{ if(e.key==="ArrowLeft") view(cur-1); if(e.key==="ArrowRight") view(cur+1); });
let sx=null; $("viewImg").addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true}); $("viewImg").addEventListener("touchend",e=>{ const d=e.changedTouches[0].clientX-sx; if(Math.abs(d)>45) view(cur+(d<0?1:-1)); });
const chev=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
$("stripPrev").innerHTML=chev("M15 5l-7 7 7 7"); $("stripNext").innerHTML=chev("M9 5l7 7-7 7");
$("boothPrev").innerHTML=chev("M15 5l-7 7 7 7"); $("boothNext").innerHTML=chev("M9 5l7 7-7 7"); $("boothPrev").onclick=()=>$("boothStrip").scrollBy({left:-innerWidth*.7,behavior:"smooth"}); $("boothNext").onclick=()=>$("boothStrip").scrollBy({left:innerWidth*.7,behavior:"smooth"});
$("stripPrev").onclick=()=>$("strip").scrollBy({left:-innerWidth*.7,behavior:"smooth"}); $("stripNext").onclick=()=>$("strip").scrollBy({left:innerWidth*.7,behavior:"smooth"});
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close()); document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{ if(e.target===d) d.close(); }));

/* ---------- Video: the song steps aside while it plays ---------- */
if(!ISI.video.length) $("film").hidden=true;
ISI.video.forEach(v=>{ const f=el("figure"),m=el("video"); m.controls=true; m.playsInline=true; m.preload="metadata"; m.src=v.file+"#t=1"; let back=false,first=true;
  m.onplay=()=>{ if(first){ first=false; m.currentTime=0; } back=back||!song.paused; clearAll(); Sound.fade(0); }; m.onpause=m.onended=()=>{ if(back){ back=false; Sound.song(.75); } if(!timers.length) later(ambient,1500); }; f.append(m,el("figcaption")); $("videos").append(f); });

/* ---------- Siam si ---------- */
let bag=[],busy=false,drawn=null; function shake(){ if(busy) return; busy=true; const c=$("cup"); c.classList.remove("out"); c.classList.add("shake"); Sound.rattle(); $("slip").replaceChildren();
  setTimeout(()=>{ c.classList.remove("shake"); c.classList.add("out"); if(!bag.length) bag=ISI.ramalan.map((_,i)=>i).sort(()=>Math.random()-.5); drawn=bag.pop(); setTimeout(()=>{ slip(); Sound.chime(); busy=false; },500); },1100); }
function slip(){ if(drawn===null) return; const d=el("div"); d.append(el("b",t("stick")(drawn+1)),el("span",L(ISI.ramalan[drawn]))); $("slip").replaceChildren(d); }
$("shakeBtn").onclick=$("cup").onclick=shake;

/* ---------- Everything that depends on the language ---------- */
function paint(){
  document.documentElement.lang=lang; document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll("[data-name]").forEach(e=>e.textContent=e.dataset.name==="me"?M:H);
  $("langBtn").textContent=lang==="en"?"ไทย":"EN"; $("langBtn").setAttribute("aria-label",t("langLabel")); $("soundBtn").setAttribute("aria-label",t("sound"));
  document.querySelector(".greet .en").textContent=`${t("greet")}, ${H}`;
  $("letterBody").replaceChildren(...L(ISI.surat).map((x,i)=>{ const p=el("p",x); p.style.animationDelay=Math.min(i*.35,3)+"s"; return p; }));
  $("path").replaceChildren(...ISI.perjalanan.map(x=>{ const li=el("li"); li.append(el("b",L(x.kapan)),el("p",L(x.cerita))); return li; }));
  $("noteList").replaceChildren(...ISI.pesan.map(x=>{ const a=el("article"); a.append(el("h3",L(x.judul)),el("p",L(x.isi))); return a; }));
  document.querySelectorAll("#videos figcaption").forEach((c,i)=>c.textContent=L(ISI.video[i].judul));
  document.querySelectorAll("#strip button").forEach((b,i)=>b.setAttribute("aria-label",`${t("photo")(i+1)}: ${L(ISI.foto[i].tulisan)}`));
  document.querySelectorAll("#boothStrip button").forEach((b,i)=>b.setAttribute("aria-label",`${t("photo")(i+1)}: ${L(BOOTH[i].tulisan)}`)); $("boothPrev").setAttribute("aria-label",t("prev")); $("boothNext").setAttribute("aria-label",t("next"));
  $("stripPrev").setAttribute("aria-label",t("prev")); $("stripNext").setAttribute("aria-label",t("next"));
  $("closing").textContent=L(ISI.penutup); showReason(); slip(); annivPaint(); buttons(); renderWishes(); shownSec=null;
}
$("langBtn").onclick=()=>{ lang=lang==="en"?"th":"en"; store.set("lang",lang); paint(); };

/* the two buttons step out of the way while reading down */
let py=0; addEventListener("scroll",()=>{ const y=scrollY; if(Math.abs(y-py)<8) return; document.querySelector(".tools").classList.toggle("away",y>py&&y>innerHeight*.6); py=y; },{passive:true});

if("scrollRestoration" in history) history.scrollRestoration="manual";
setState(now()>=target?"gate":"before"); paint(); tick();
if(document.fonts) document.fonts.load("150px Chonburi","2027").catch(()=>{});
})();
