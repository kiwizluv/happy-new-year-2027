/* Canvas fireworks. One Show per canvas; it only draws while its section is on screen. */
class Show{
  static calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  static small=Math.min(innerWidth,innerHeight)<600;
  static colors=["#ff5d8f","#ffc65c","#7df0d0","#8fa8ff","#ff8a5c","#e28bff","#fff0c2","#6fd3ff"];
  static glow={};
  static sprite(c){ if(!Show.glow[c]){ const k=document.createElement("canvas"); k.width=k.height=64; const x=k.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,"#fff"); g.addColorStop(.18,c); g.addColorStop(.45,c+"44"); g.addColorStop(1,c+"00"); x.fillStyle=g; x.fillRect(0,0,64,64); Show.glow[c]=k; } return Show.glow[c]; }

  constructor(canvas,water){
    this.c=canvas; this.x=canvas.getContext("2d"); this.wc=water; this.wx=water&&water.getContext("2d");
    this.p=[]; this.r=[]; this.f=[]; this.lamps=[]; this.t=0; this.q=1; this.slow=0; this.visible=false; this.max=Show.calm?250:Show.small?950:2000;
    new ResizeObserver(()=>this.size()).observe(canvas); this.size();
    new IntersectionObserver(e=>{ const v=e[e.length-1].isIntersecting; if(v&&!this.visible){ this.visible=true; this.last=performance.now(); requestAnimationFrame(n=>this.frame(n)); } this.visible=v; }).observe(canvas);
  }
  size(){ const d=Math.min(devicePixelRatio||1,Show.small?1.75:1.5),b=this.c; this.w=b.clientWidth; this.h=b.clientHeight; b.width=this.w*d; b.height=this.h*d; this.x.setTransform(d,0,0,d,0,0); if(this.wc){ this.wc.width=this.wc.clientWidth/2; this.wc.height=this.wc.clientHeight/2; } }
  pick(){ return Show.colors[Math.random()*Show.colors.length|0]; }
  /* x and y are 0..1 of the canvas */
  launch(x,y,kind,color,size=1){ if(!this.visible) return; const tx=x*this.w,ty=y*this.h,time=.75+Math.random()*.25; this.r.push({x:tx+(Math.random()-.5)*50,y:this.h,sx:0,tx,ty,t:0,time,kind,color:color||this.pick(),size,h:[]}); const r=this.r[this.r.length-1]; r.sx=r.x; if(Math.random()<.4) Sound.whistle(x*2-1); }
  add(x,y,vx,vy,life,color,o){ if(this.p.length<this.max) this.p.push(Object.assign({x,y,vx,vy,life,max:life,color,g:70,drag:1.5,h:[]},o)); }
  burst(x,y,kind,color,size=1){
    color=color||this.pick(); const S=Math.min(this.w,this.h*1.15)*.34*size+40, n=(Show.calm?.35:Show.small?.65:1)*this.q, TAU=Math.PI*2, c2=this.pick();
    kind=kind||["peony","peony","ring","willow","crackle","heart","double"][Math.random()*7|0];
    this.f.push({x,y,t:0,color,s:S*1.5});
    const ball=(count,sp,col,life,o)=>{ for(let i=0;i<count*n;i++){ const a=Math.random()*TAU,z=Math.sqrt(1-Math.pow(Math.random(),2)*.9),v=sp*z*(.93+Math.random()*.1); this.add(x,y,Math.cos(a)*v,Math.sin(a)*v,life*(.75+Math.random()*.4),col,o); } };
    if(kind==="heart"){ const m=Math.round(64*n)+14; for(let k=0;k<2;k++) for(let i=0;i<m;i++){ const a=i/m*TAU,q=(k?.62:1)*S*.098; this.add(x,y,16*Math.pow(Math.sin(a),3)*q,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*q,2.1,k?"#ffc65c":"#ff5d8f",{g:26}); } }
    else if(kind==="ring"){ const m=Math.round(58*n)+10,tilt=.35+Math.random()*.65,ro=Math.random()*3; for(let i=0;i<m;i++){ const a=i/m*TAU,u=Math.cos(a)*S*1.65,v=Math.sin(a)*S*1.65*tilt; this.add(x,y,u*Math.cos(ro)-v*Math.sin(ro),u*Math.sin(ro)+v*Math.cos(ro),1.6,color); } ball(34,S*.7,c2,1.3); }
    else if(kind==="willow") ball(105,S*1.45,"#ffc65c",3.3,{g:62,drag:1.15,long:1});
    else if(kind==="crackle"){ ball(95,S*1.6,color,1.5,{pop:1}); Sound.crackle(x/this.w*2-1); }
    else if(kind==="double"){ ball(80,S*1.8,color,1.7); ball(50,S*.85,c2,1.6); }
    else ball(125,S*1.75,color,1.7,{to:Math.random()<.5?c2:0});
    Sound.boom(x/this.w*2-1,Math.min(1,size*.8));
  }
  /* sparks fly out and hold as text, then fall */
  write(text,y=.36,hold=3.2,wide=0){
    const k=document.createElement("canvas"),H=k.height=170,x=k.getContext("2d",{willReadFrequently:true}),F='150px Chonburi, Georgia, serif'; x.font=F; const W=k.width=Math.ceil(x.measureText(text).width)+12; x.fillStyle="#fff"; x.textAlign="center"; x.textBaseline="middle"; x.font=F; x.fillText(text,W/2,H/2+4);
    const d=x.getImageData(0,0,W,H).data,pts=[],step=Show.small?6:5; for(let j=0;j<H;j+=step) for(let i=0;i<W;i+=step) if(d[(j*W+i)*4+3]>130) pts.push([i-W/2,j-H/2]);
    const sc=(wide||Math.min(this.w*.9,this.h*1.25,980))/W,cx=this.w/2,cy=this.h*y; this.f.push({x:cx,y:cy,t:0,color:"#ffc65c",s:wide?wide*1.6:this.w*.7});
    const cols=["#ffc65c","#ffc65c","#fff0c2","#ff8a5c"];
    pts.forEach(p=>this.p.push({x:cx,y:cy,vx:0,vy:0,life:hold+1.6,max:hold+1.6,color:cols[Math.random()*4|0],g:60,drag:1.2,h:[],sx:cx,sy:cy,tx:cx+p[0]*sc,ty:cy+p[1]*sc,hold,age:0}));
    Sound.boom(0,1);
  }
  lamp(o={}){ if(o.x===undefined&&this.w>800){ const k=Math.random(); o.x=k<.5?k*.62:1-(1-k)*.62; } const z=o.size||(.35+Math.random()*.75); this.lamps.push({x:(o.x??Math.random())*this.w,y:o.y===undefined?this.h+30:o.y*this.h,z,v:(8+z*15)*(o.fast||1),ph:Math.random()*6,text:o.text,age:0}); }
  drawLamp(l,x){ const s=22*l.z*(l.text?1.7:1)*(Show.small?.85:1),px=l.x+Math.sin(this.t*.5+l.ph)*9,Q=this.hush&&this.w<=800?1-.78*Math.max(0,1-Math.pow(Math.abs(l.y/this.h-.33)/.2,4)):1; x.globalAlpha=(.5*l.z+.2)*Q; x.globalCompositeOperation="lighter"; x.drawImage(Show.sprite("#ff9a3c"),px-s*3,l.y-s*3,s*6,s*6); x.globalCompositeOperation="source-over"; x.globalAlpha=Math.min(1,.55+l.z*.5)*Q;
    const g=x.createLinearGradient(0,l.y-s,0,l.y+s); g.addColorStop(0,"#f0803e"); g.addColorStop(1,"#fff0b0"); x.fillStyle=g; x.beginPath(); x.moveTo(px-s*.55,l.y+s); x.quadraticCurveTo(px-s*1.05,l.y-s*.3,px-s*.6,l.y-s*.85); x.quadraticCurveTo(px,l.y-s*1.3,px+s*.6,l.y-s*.85); x.quadraticCurveTo(px+s*1.05,l.y-s*.3,px+s*.55,l.y+s); x.closePath(); x.fill();
    if(l.text){ x.globalAlpha=Math.max(0,Math.min(1,(10-l.age)/3)); x.fillStyle="#fff4e2"; x.font="20px Sriracha, sans-serif"; x.textAlign="center"; x.shadowColor="#120b36"; x.shadowBlur=8; const half=x.measureText(l.text).width/2+12; x.fillText(l.text,Math.max(half,Math.min(this.w-half,px)),l.y+s+28,this.w-24); x.shadowBlur=0; }
    x.globalAlpha=1; }
  frame(now){
    if(!this.visible) return; const gap=(now-this.last)/1000,dt=Math.max(0,Math.min(.1,gap)); this.last=now; this.t+=dt; const x=this.x;
    if(gap<.5){ this.slow+=((gap>.03?1:0)-this.slow)*.04; if(this.slow>.6&&this.q>.4){ this.q-=.15; this.slow=.2; } } x.clearRect(0,0,this.w,this.h);
    if(this.under) this.under(dt,x);
    this.lamps=this.lamps.filter(l=>{ l.y-=l.v*dt; l.age+=dt; this.drawLamp(l,x); return l.y>-60; });
    x.globalCompositeOperation="lighter"; x.lineCap="round";
    this.f=this.f.filter(f=>{ f.t+=dt; const a=1-f.t/.75; if(a<=0) return false; x.globalAlpha=a*a*(Show.calm?.25:.6); x.drawImage(Show.sprite(f.color),f.x-f.s,f.y-f.s,f.s*2,f.s*2); return true; });
    this.r=this.r.filter(r=>{ r.t+=dt; const k=Math.min(1,r.t/r.time),e=1-Math.pow(1-k,2.2); r.h.push(r.x,r.y); if(r.h.length>18) r.h.splice(0,2); r.x=r.sx+(r.tx-r.sx)*k; r.y=this.h+(r.ty-this.h)*e; this.trail(r,"#ffe2a0",.8,2.2); if(k>=1){ this.burst(r.tx,r.ty,r.kind,r.color,r.size); return false; } return true; });
    const born=[];
    this.p=this.p.filter(p=>{
      p.life-=dt; if(p.life<=0){ if(p.pop&&born.length<60) born.push(p); return false; }
      p.h.push(p.x,p.y); const L=p.long?26:12; if(p.h.length>L) p.h.splice(0,2);
      let a=Math.min(1,p.life/p.max*2.1);
      if(p.hold!==undefined&&p.age<p.hold){ p.age+=dt; const k=1-Math.pow(1-Math.min(1,p.age/.9),4); p.x=p.sx+(p.tx-p.sx)*k; p.y=p.sy+(p.ty-p.sy)*k; a=.82+.18*Math.sin(this.t*9+p.tx*3); if(p.age>=p.hold){ p.vx=(Math.random()-.5)*50; p.vy=(Math.random()-.5)*36; } }
      else { const d=Math.exp(-p.drag*dt); p.vx*=d; p.vy=p.vy*d+p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; }
      const c=p.to&&p.life<p.max*.5?p.to:p.color; this.trail(p,c,p.hold&&p.age<p.hold?a*.12:a*.75,p.long?1.5:1.9); x.globalAlpha=a; const s=p.hold?(Show.small?6.5:10):p.long?5:7; x.drawImage(Show.sprite(c),p.x-s,p.y-s,s*2,s*2); return p.y<this.h+20; });
    born.forEach(b=>{ for(let i=0;i<3;i++) this.add(b.x,b.y,(Math.random()-.5)*190,(Math.random()-.5)*190,.35,"#fff0c2"); });
    x.globalAlpha=1; x.globalCompositeOperation="source-over";
    if(this.wx) this.reflect(); requestAnimationFrame(n=>this.frame(n));
  }
  trail(p,c,a,w){ const h=p.h,x=this.x; if(h.length<4) return; x.strokeStyle=c; x.lineWidth=w; const m=(h.length>>2)*2; x.globalAlpha=a*.35; x.beginPath(); x.moveTo(h[0],h[1]); for(let i=2;i<=m;i+=2) x.lineTo(h[i],h[i+1]); x.stroke(); x.globalAlpha=a; x.beginPath(); x.moveTo(h[m],h[m+1]); for(let i=m+2;i<h.length;i+=2) x.lineTo(h[i],h[i+1]); x.lineTo(p.x,p.y); x.stroke(); }
  reflect(){ const w=this.wx,W=this.wc.width,H=this.wc.height,cw=this.c.width,ch=this.c.height,n=Math.min(40,H>>1),sh=H/n; w.clearRect(0,0,W,H); if(!cw||!ch) return; w.globalAlpha=.62; for(let i=0;i<n;i++){ const k=i/n,src=ch*.94*k; w.drawImage(this.c,0,ch-src-ch*.94/n,cw,ch*.94/n,Math.sin(this.t*2.2+i*.75)*(1+k*7),i*sh,W,sh+.6); }
    w.globalAlpha=.1; w.fillStyle="#ffd9b0"; for(let i=0;i<16;i++){ const y=(i*37%100)/100*H; w.fillRect((i*61%100)/100*W+Math.sin(this.t+i)*9,y,18+y*.3,1); } w.globalAlpha=1; }
}

/* Paper confetti over the whole page */
const Confetti={ p:[], heart:new Path2D("M0 8C-14-2-9-13-3.5-13-1-13 0-10.5 0-9 0-10.5 1-13 3.5-13 9-13 14-2 0 8z"), go(n=170,hearts){ if(Show.calm) return; const c=document.getElementById("confetti"); if(!this.p.length){ c.width=innerWidth; c.height=innerHeight; }
    const run=!this.p.length; if(Show.small) n*=.6; for(let i=0;i<n;i++) this.p.push({x:Math.random()*c.width,y:-Math.random()*c.height*.9-10,v:90+Math.random()*130,a:Math.random()*6,s:6+Math.random()*7,c:hearts?["#ff5d8f","#ffb3c4","#ffc65c","#fff0f3"][i%4]:Show.colors[i%8],h:hearts}); if(run){ this.l=performance.now(); requestAnimationFrame(t=>this.step(t,c)); } },
  step(t,c){ const x=c.getContext("2d"),d=Math.min(.04,(t-this.l)/1000); this.l=t; x.clearRect(0,0,c.width,c.height); this.p=this.p.filter(p=>{ p.y+=p.v*d; p.a+=d*4; x.save(); x.translate(p.x+Math.sin(p.a*.6)*24,p.y); x.rotate(p.a*.5); x.scale(1,p.h?.75+.25*Math.cos(p.a):Math.cos(p.a)); x.fillStyle=p.c; if(p.h){ x.scale(p.s/11,p.s/11); x.fill(Confetti.heart); } else x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66); x.restore(); return p.y<c.height+20; }); if(this.p.length) requestAnimationFrame(n=>this.step(n,c)); else x.clearRect(0,0,c.width,c.height); } };

/* Slow seasonal drift behind the five-month cake: petals, sun motes, leaves, snow, stars */
const Drift={ kinds:["star","petal","mote","leaf","snow","star","heart"],
  attach(show){ const n=Show.calm?14:Show.small?34:64,items=[]; show.season=0;
    for(let i=0;i<n;i++) items.push({x:Math.random(),y:Math.random(),v:.03+Math.random()*.05,s:.6+Math.random()*.9,p:Math.random()*6,k:0});
    show.under=(dt,x)=>{ for(const o of items){ const up=o.k===2||o.k===6; o.y+=(up?-1:1)*o.v*dt*(o.k===0||o.k===5?.25:1); o.p+=dt; if(o.y>1.05||o.y<-.05){ o.y=up?1.04:-.04; o.x=Math.random(); }
      if(o.k!==show.season&&Math.random()<dt*1.6) o.k=show.season; this.draw(x,this.kinds[o.k],o.x*show.w+Math.sin(o.p*.8)*22,o.y*show.h,o.s,o.p); } x.globalAlpha=1; }; },
  draw(x,k,px,py,s,p){ x.save(); x.translate(px,py); x.scale(s,s);
    if(k==="petal"){ x.rotate(p); x.globalAlpha=.9; x.fillStyle="#ffc0d0"; x.beginPath(); x.ellipse(0,0,7,4.2,0,0,7); x.fill(); x.fillStyle="#ff8fb0"; x.beginPath(); x.ellipse(-3,0,2.6,2,0,0,7); x.fill(); }
    else if(k==="leaf"){ x.rotate(p*.9); x.globalAlpha=.9; x.fillStyle=s>1?"#ff9a4d":"#e2683c"; x.beginPath(); x.moveTo(-9,0); x.quadraticCurveTo(0,-8,9,0); x.quadraticCurveTo(0,8,-9,0); x.fill(); x.strokeStyle="#8a3a2a"; x.lineWidth=1; x.beginPath(); x.moveTo(-11,0); x.lineTo(6,0); x.stroke(); }
    else if(k==="snow"){ x.globalAlpha=.85; x.fillStyle="#fff"; x.beginPath(); x.arc(0,0,3.4,0,7); x.fill(); }
    else if(k==="heart"){ x.globalAlpha=.85; x.rotate(Math.sin(p)*.3); x.scale(.75,.75); x.fillStyle=s>1?"#ff5d8f":"#ffb3c4"; x.fill(Confetti.heart); }
    else if(k==="mote"){ x.globalAlpha=.45+.45*Math.sin(p*2); x.drawImage(Show.sprite("#ffc65c"),-13,-13,26,26); }
    else { x.globalAlpha=.4+.5*Math.abs(Math.sin(p*1.3)); x.fillStyle="#ffe9b0"; x.beginPath(); for(let i=0;i<8;i++){ const r=i%2?1.6:6,a=i*Math.PI/4; x.lineTo(Math.cos(a)*r,Math.sin(a)*r); } x.fill(); }
    x.restore(); } };
