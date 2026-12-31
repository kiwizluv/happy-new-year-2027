/* All effects are synthesised, so there is nothing extra to download at midnight. */
const Sound=(()=>{
  let ctx,out,noise,on=false;
  const song=document.getElementById("song"); let fadeT;
  function unlock(){
    if(!ctx){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return;
      ctx=new A(); const c=ctx.createDynamicsCompressor(); out=ctx.createGain(); out.gain.value=.8; out.connect(c); c.connect(ctx.destination);
      noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate); const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
    ctx.resume();
  }
  function env(peak,dur,pan,delay=0,attack=.005){ const t=ctx.currentTime+delay,g=ctx.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+attack); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; g.connect(p); p.connect(out);} else g.connect(out); return [g,t]; }
  function hiss(type,f0,f1,peak,dur,pan,delay){ const [g,t]=env(peak,dur,pan,delay),s=ctx.createBufferSource(),f=ctx.createBiquadFilter(); s.buffer=noise; f.type=type; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+dur); s.connect(f); f.connect(g); s.start(t,Math.random()); s.stop(t+dur); }
  function tone(type,f0,f1,peak,dur,pan,delay,attack){ const [g,t]=env(peak,dur,pan,delay,attack),o=ctx.createOscillator(); o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur); o.connect(g); o.start(t); o.stop(t+dur); }
  const ok=()=>on&&ctx&&ctx.state==="running";
  let last=0;
  return {
    unlock, get on(){return on},
    set(v){ on=v; if(v) unlock(); else { clearInterval(fadeT); song.pause(); } },
    boom(pan=0,size=1){ if(!ok()) return; const n=ctx.currentTime; if(n-last<.05) return; last=n;
      hiss("lowpass",900,60,.75*size,1.3,pan); tone("sine",110,34,.8*size,.7,pan); hiss("highpass",2500,5000,.05*size,.9,pan,.25); },
    crackle(pan=0){ if(!ok()) return; for(let i=0;i<14;i++) hiss("highpass",3000,6000,.12,.04,pan,.3+Math.random()*.9); },
    whistle(pan=0){ if(ok()) tone("sine",420,1500,.035,.8,pan,0,.2); },
    beat(n){ if(!ok()) return; tone("sine",95,42,.9,.28); tone("sine",85,40,.6,.25,0,.2); tone("triangle",n<=3?880:587,n<=3?870:580,.22,.5); },
    bells(){ if(!ok()) return; [392,523.25,659.25,783.99,1046.5].forEach((f,i)=>{ tone("sine",f,f*.999,.24,4.2,(i-2)*.3,i*.07); tone("sine",f*2.76,f*2.75,.05,1.6,(i-2)*.3,i*.07); }); },
    chime(){ if(ok()) [784,1175,1568].forEach((f,i)=>tone("sine",f,f*.999,.11,1.4,0,i*.09)); },
    note(i){ if(ok()) [523.25,587.33,659.25,783.99,880].slice(i,i+1).forEach(f=>{ tone("sine",f,f*.999,.24,1.6); tone("sine",f*2,f*1.999,.09,1.1,0,.06); tone("triangle",f*1.5,f*1.499,.05,1.2,0,.12); }); },
    blow(){ if(ok()) hiss("bandpass",700,2200,.55,.9,0,0); },
    rattle(){ if(ok()) for(let i=0;i<16;i++) hiss("bandpass",1400+Math.random()*1800,1200,.3,.05,0,i*.065+Math.random()*.02); },
    song(vol,restart){ if(!on) return; if(restart) try{song.currentTime=0}catch(e){} song.volume=restart?vol:Math.min(song.volume,vol); const p=song.play(); if(p) p.catch(()=>{}); this.fade(vol); },
    fade(to,then){ clearInterval(fadeT); fadeT=setInterval(()=>{ const d=to-song.volume; if(Math.abs(d)<.03){ song.volume=to; clearInterval(fadeT); if(to===0) song.pause(); then&&then(); } else song.volume=Math.max(0,Math.min(1,song.volume+Math.sign(d)*.025)); },70); }
  };
})();
