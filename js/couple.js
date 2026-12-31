/* Bear (Indonesia), Bunny (Thailand) and the five-month cake, all drawn in SVG. */
const Couple=(()=>{
  const eyes=c=>`<g class="open" fill="${c}"><circle cx="-16" cy="-95" r="4.6"/><circle cx="16" cy="-95" r="4.6"/><g fill="#fff"><circle cx="-14.400" cy="-96.800" r="1.6"/><circle cx="17.600" cy="-96.800" r="1.6"/></g></g><g class="happy" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M-22-93q6-8 12 0M10-93q6-8 12 0"/></g>`;
  const cheeks=`<g class="cheeks" fill="#ff8fa3" opacity=".75"><ellipse cx="-27" cy="-83" rx="7" ry="4.500"/><ellipse cx="27" cy="-83" rx="7" ry="4.500"/></g>`;
  const heart=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-14-2-9-13-3.500-13-1-13 0-10.500 0-9 0-10.500 1-13 3.500-13 9-13 14-2 0 8z" fill="${f}"/>`;
  const wrap=x=>`<svg viewBox="-80 -205 160 210" aria-hidden="true">${x}</svg>`;
  const bear=()=>wrap(`<ellipse cx="0" cy="1" rx="40" ry="5" fill="#120b36" opacity=".35"/>
   <g class="body"><g class="balloon"><path d="M-37-56Q-52-90-52-126" fill="none" stroke="#fff4e2" stroke-width="1.500"/>${heart(-52,-148,2,"#ff5d8f")}<path d="M-64-164q2-6 8-6" fill="none" stroke="#ffd0dc" stroke-width="3" stroke-linecap="round"/></g>
   <g fill="#8f5a3c"><ellipse class="leg a" cx="-17" cy="-8" rx="14" ry="10"/><ellipse class="leg b" cx="17" cy="-8" rx="14" ry="10"/></g>
   <ellipse class="arm out" cx="-32" cy="-46" rx="9.500" ry="17" transform="rotate(28 -32 -46)" fill="#9c6544"/>
   <ellipse cx="0" cy="-38" rx="34" ry="32" fill="#a9704d"/><ellipse cx="0" cy="-32" rx="21" ry="22" fill="#e8c39b"/>
   <g fill="#a9704d"><circle cx="-31" cy="-121" r="15"/><circle cx="31" cy="-121" r="15"/><ellipse cx="0" cy="-92" rx="44" ry="37"/></g><g fill="#e8a98f"><circle cx="-31" cy="-121" r="8"/><circle cx="31" cy="-121" r="8"/></g>
   <path d="M-29-64Q0-48 29-64L31-55Q0-38-31-55z" fill="#e23d5b"/><path d="M12-52l12 22-11 3-9-22z" fill="#c22f4e"/><path d="M-29-60Q0-44 30-60" fill="none" stroke="#fff4e2" stroke-width="2" stroke-dasharray="4 4"/>
   ${cheeks}<ellipse cx="0" cy="-82" rx="16" ry="11.500" fill="#f3d9b8"/><ellipse cx="0" cy="-87" rx="5.500" ry="4" fill="#3b1f1a"/><path d="M-6-80q3 5 6 0q3 5 6 0" fill="none" stroke="#3b1f1a" stroke-width="2.200" stroke-linecap="round"/>${eyes("#3b1f1a")}
   <path d="M-15-125L2-163L17-122Q1-131-15-125z" fill="#7d6bff"/><path d="M-9-139l19 6M-4-150l12 4" stroke="#ffc65c" stroke-width="4"/><circle cx="2" cy="-163" r="6" fill="#ffc65c"/>
   <ellipse class="arm in" cx="33" cy="-46" rx="9.500" ry="18" fill="#9c6544"/></g>`);
  const flower=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-7" rx="5" ry="7.500" transform="rotate(${a})" fill="#fff6e3"/>`).join("")}<circle r="4.500" fill="#ffc65c"/></g>`;
  const bunny=()=>wrap(`<ellipse cx="0" cy="1" rx="38" ry="5" fill="#120b36" opacity=".35"/>
   <g class="body"><g fill="#ffe9ee"><ellipse class="leg a" cx="-16" cy="-8" rx="13" ry="10"/><ellipse class="leg b" cx="16" cy="-8" rx="13" ry="10"/></g>
   <g class="ear l"><ellipse cx="-18" cy="-148" rx="11" ry="33" transform="rotate(-8 -18 -148)" fill="#fff5f7"/><ellipse cx="-18" cy="-146" rx="5.500" ry="24" transform="rotate(-8 -18 -146)" fill="#ffb3c4"/></g>
   <g class="ear r"><ellipse cx="18" cy="-148" rx="11" ry="33" transform="rotate(8 18 -148)" fill="#fff5f7"/><ellipse cx="18" cy="-146" rx="5.500" ry="24" transform="rotate(8 18 -146)" fill="#ffb3c4"/></g>
   <ellipse class="arm out" cx="31" cy="-46" rx="8.500" ry="16" transform="rotate(-24 31 -46)" fill="#ffe9ee"/>
   <path d="M-20-64Q0-54 20-64Q40-26 37-13Q26-7 18-13Q9-6 0-13Q-9-6-18-13Q-26-7-37-13Q-40-26-20-64z" fill="#ff8fb0"/>${[-24,-8,8,24].map((x,i)=>`<circle cx="${x}" cy="${i%2?-34:-26}" r="2.600" fill="#fff4e2"/>`).join("")}
   <ellipse cx="0" cy="-92" rx="42" ry="35" fill="#fff5f7"/>${cheeks}<path d="M-4-87h8l-4 5z" fill="#ff7d9a"/><path d="M-6-80q3 4.500 6 0q3 4.500 6 0" fill="none" stroke="#6b3347" stroke-width="2.200" stroke-linecap="round"/>${eyes("#4a2238")}
   ${flower(27,-119,1.15)}${flower(13,-126,.8)}
   <ellipse class="arm in" cx="-32" cy="-46" rx="8.500" ry="17" fill="#ffe9ee"/></g>`);

  const cx=[98,124,150,176,202], col=["#ffb3c4","#ffe08a","#ffab7a","#b9d4ff","#d6bcff"];
  const cake=()=>`<svg viewBox="0 0 300 330" aria-hidden="true">
   <defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb44d" stop-opacity="0"/></radialGradient></defs>
   <path d="M30 246H270L282 330H18z" fill="#fff0dc"/><path d="M30 246H270L272 262Q257 280 242 262Q227 280 211 262Q196 280 181 262Q165 280 150 262Q135 280 119 262Q104 280 89 262Q73 280 58 262Q43 280 28 262z" fill="#ff8fb0"/>
   <ellipse cx="150" cy="240" rx="126" ry="13" fill="#d9d2ff"/><ellipse cx="150" cy="236" rx="126" ry="12" fill="#f3efff"/>
   <g class="cakeBody"><rect x="46" y="164" width="208" height="74" rx="14" fill="#ffd9a8"/><rect x="46" y="205" width="208" height="9" fill="#ff8fb0" opacity=".8"/>
   <path d="M44 172Q44 154 62 154H238Q256 154 256 172V184Q247 199 238 184Q229 176 220 188Q209 206 198 188Q188 177 176 186Q163 200 150 186Q137 177 126 188Q114 206 103 188Q92 176 82 186Q72 200 62 184Q52 178 44 186z" fill="#fff6f0"/>
   <rect x="76" y="116" width="148" height="44" rx="11" fill="#ffc1cf"/><path d="M74 122Q74 107 90 107H210Q226 107 226 122V130Q217 143 208 131Q196 122 186 133Q174 146 163 132Q150 122 138 133Q126 146 115 132Q103 122 93 131Q83 142 74 130z" fill="#ff7d9f"/>
   ${[62,238].map(x=>`<g transform="translate(${x} 150)"><path d="M-10-4Q0-14 10-4Q8 8 0 13Q-8 8-10-4z" fill="#e23d5b"/><path d="M-8-6l8 3 8-3-5-5h-6z" fill="#5fbf7f"/></g>`).join("")}
   <g class="cakeFace"><circle cx="126" cy="209" r="5" fill="#5a2a35"/><circle cx="174" cy="209" r="5" fill="#5a2a35"/><circle cx="127.800" cy="207" r="1.700" fill="#fff"/><circle cx="175.800" cy="207" r="1.700" fill="#fff"/><path d="M142 213q8 9 16 0" fill="none" stroke="#5a2a35" stroke-width="3" stroke-linecap="round"/><ellipse cx="110" cy="218" rx="8" ry="5" fill="#ff8fa3"/><ellipse cx="190" cy="218" rx="8" ry="5" fill="#ff8fa3"/></g>
   ${cx.map((x,i)=>`<g class="candle"><rect x="${x-5}" y="68" width="10" height="42" rx="3" fill="${col[i]}"/><path d="M${x-5} 80l10-6M${x-5} 92l10-6M${x-5} 104l10-6" stroke="#fff" stroke-width="2.500"/><path d="M${x} 68v-6" stroke="#5a2a35" stroke-width="2"/>
     <g class="flame5"><circle cx="${x}" cy="50" r="30" fill="url(#halo)"/><path d="M${x} 33Q${x+11} 48 ${x+7} 56Q${x} 66 ${x-7} 56Q${x-11} 48 ${x} 33z" fill="#ffab3d"/><path d="M${x} 45Q${x+5} 53 ${x+3} 57Q${x} 62 ${x-3} 57Q${x-5} 53 ${x} 45z" fill="#fff3bf"/></g>
     <g class="smoke" fill="#e9dcff"><circle cx="${x}" cy="58" r="4"/><circle cx="${x+3}" cy="52" r="5"/><circle cx="${x-2}" cy="46" r="3.500"/></g></g>`).join("")}</g></svg>`;
  return {bear,bunny,cake,heart};
})();
