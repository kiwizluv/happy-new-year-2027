/* Draws the two riverbanks: Indonesia (Monas) on the left, Thailand (Wat Arun) on the right. */
(function(){
  let s=7; const R=()=>(s=(s*16807)%2147483647)/2147483647;
  const DARK="#1c0f45", MID="#2c1660", LIT=["#ffd27a","#ffb65c","#ff9fb0"];
  const rect=(x,y,w,h,f)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}"/>`;
  function tower(x,w,h,f,cap){
    let o=rect(x,300-h,w,h,f);
    if(cap) o+=`<path d="M${x+w*.2} ${300-h}L${x+w/2} ${300-h-cap}L${x+w*.8} ${300-h}z" fill="${f}"/>`;
    for(let yy=300-h+8;yy<288;yy+=9) for(let xx=x+5;xx<x+w-5;xx+=7) if(R()<.36) o+=rect(xx,yy,3,4,LIT[R()*3|0]);
    return o;
  }
  /* a stepped Khmer-style spire, mirrored round cx */
  function prang(cx,top,base,width,f){
    const n=11,H=base-top; let l=[],lights="";
    for(let i=0;i<=n;i++){ const k=i/n, w=width*(.07+.93*Math.pow(k,1.75)), y=top+H*k;
      l.push([w*.86,y]); l.push([w,y+1.5]); l.push([w,y+4.5]);
      if(i>1&&i<n) for(let a=-1;a<=1.001;a+=2/Math.max(2,Math.round(w/5))) lights+=`<circle cx="${(cx+a*w*.88).toFixed(1)}" cy="${(y+3).toFixed(1)}" r="1.15" fill="#ffd27a"/>`; }
    const r=l.map(p=>`${(cx+p[0]).toFixed(1)} ${p[1].toFixed(1)}`), q=l.slice().reverse().map(p=>`${(cx-p[0]).toFixed(1)} ${p[1].toFixed(1)}`);
    return `<path d="M${r.join("L")}L${cx+width} 300L${cx-width} 300L${q.join("L")}z" fill="${f}"/>`+rect(cx-.9,top-18,1.8,20,"#ffd27a")+lights;
  }
  /* temple hall: three stacked gables with curved finials */
  function hall(x,w){
    let o=""; [[0,46],[.13,62],[.27,80]].forEach(([k,h],i)=>{ const a=x+w*k,b=x+w*(1-k),y=300-h,m=(a+b)/2;
      o+=`<path d="M${a-7} ${y+19}Q${(a+m)/2} ${y+9} ${m} ${y-16}Q${(b+m)/2} ${y+9} ${b+7} ${y+19}L${b} ${y+17}L${b} 300L${a} 300L${a} ${y+17}z" fill="${i%2?DARK:MID}"/><path d="M${a-7} ${y+19}Q${(a+m)/2} ${y+9} ${m} ${y-16}Q${(b+m)/2} ${y+9} ${b+7} ${y+19}M${m} ${y-16}q-1-7 4-11" fill="none" stroke="#ffb65c" stroke-width="1.7" stroke-linecap="round"/>`; });
    for(let i=1;i<6;i++) o+=rect(x+w*i/6-3,276,6,24,"#ffd27a");
    return o;
  }
  const palm=(x,h)=>`<g stroke="${DARK}" fill="none" stroke-linecap="round"><path stroke-width="3.4" d="M${x} 300q5-${h*.5} 1-${h}"/>${[-34,-24,-9,9,24,34].map(d=>`<path stroke-width="3.6" d="M${x+1} ${300-h}q${d*.55}-${14-Math.abs(d)*.1} ${d} ${Math.abs(d)*.42}"/>`).join("")}</g>`;
  const id=`<svg viewBox="0 0 440 300">${tower(-4,40,96,MID)}${tower(44,30,150,MID,24)}${tower(82,40,118,DARK)}${tower(222,34,128,MID)}${tower(262,30,88,DARK)}${tower(300,26,62,MID)}
    <g><path d="M154 92L164 92L170 246L148 246z" fill="#e9dcff"/><path d="M159 92L164 92L170 246L159 246z" fill="#b9a2ec"/>
    <path d="M112 238L206 238Q190 262 182 282L136 282Q128 262 112 238z" fill="#cdb9f5"/><path d="M159 238L206 238Q190 262 182 282L159 282z" fill="#a38ade"/>
    ${rect(110,234,98,5,"#efe5ff")}${rect(128,282,62,7,"#a38ade")}${rect(112,289,94,11,"#8a70c9")}${rect(147,86,24,7,"#efe5ff")}
    <path d="M159 40Q176 62 168 76Q165 86 159 86Q153 86 150 76Q144 64 153 56Q157 50 159 40z" fill="#ffc65c"/><path d="M160 56Q168 70 163 79Q159 84 156 78Q153 70 160 56z" fill="#fff0b0"/></g>
    ${palm(344,52)}${palm(376,38)}<path d="M-5 296Q200 290 440 300L440 301L-5 301z" fill="${DARK}"/></svg>`;
  const th=`<svg viewBox="0 0 440 300">${tower(398,46,112,MID)}${tower(366,26,146,MID,20)}${hall(18,104)}${prang(168,186,300,26,MID)}${prang(312,186,300,26,MID)}${prang(240,62,300,64,DARK)}${prang(196,214,300,17,MID)}${prang(284,214,300,17,MID)}${palm(352,44)}<path d="M0 300Q240 290 445 296L445 301L0 301z" fill="${DARK}"/></svg>`;
  document.querySelectorAll(".side.id").forEach(e=>e.innerHTML=id);
  document.querySelectorAll(".side.th").forEach(e=>e.innerHTML=th);

  let stars=""; for(let i=0;i<150;i++) stars+=`<circle cx="${(R()*100).toFixed(2)}%" cy="${(R()*100).toFixed(2)}%" r="${(.4+R()*1.1).toFixed(2)}" opacity="${(.3+R()*.7).toFixed(2)}"/>`;
  document.querySelector(".stars").innerHTML=`<svg width="100%" height="100%" fill="#fff4e2">${stars}</svg>`;

  const st=[[-38,26],[-26,12],[-14,22],[14,18],[26,8],[38,24],[-32,34],[32,34],[-7,8],[7,14]];
  document.getElementById("cup").innerHTML=`<svg viewBox="0 0 200 290"><g fill="#f3cf8d" stroke="#9a5a2c" stroke-width="1.5">${st.map(([x,y])=>`<rect x="${96+x}" y="${y}" width="8" height="140" rx="3"/>`).join("")}</g>
    <g class="stick"><rect x="95" y="16" width="10" height="150" rx="3" fill="#ffe3a8" stroke="#9a5a2c" stroke-width="1.5"/><rect x="95" y="16" width="10" height="24" rx="3" fill="#c22f4e"/></g>
    <path d="M42 98H158L150 278Q100 294 50 278z" fill="#a8482f"/><path d="M42 98H78L80 285Q62 283 50 278z" fill="#c9653f"/><ellipse cx="100" cy="98" rx="58" ry="9" fill="#6b2626"/><path d="M42 98Q100 118 158 98L157.500 112Q100 132 42.500 112z" fill="#ffc65c"/><path d="M49 256Q100 274 151 256L150.500 267Q100 285 49.500 267z" fill="#ffc65c"/>
    <path d="M100 164c-9-15-30-6-24 11 4 11 16 18 24 26 8-8 20-15 24-26 6-17-15-26-24-11z" fill="#ffc65c"/></svg>`;
})();
