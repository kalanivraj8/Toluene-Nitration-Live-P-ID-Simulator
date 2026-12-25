/* ===== DCS graphics (white theme): section layouts, overview, faceplate ===== */
const L=LAYOUT[PAGE.id],svg=$('svg');
svg.setAttribute('viewBox',`0 0 ${L.w} ${L.h}`);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
const el=(t,a,p,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!==undefined)e.textContent=x;(p||svg).appendChild(e);return e};
const defs=el('defs',{});
[['ar','ma'],['aru','mu']].forEach(([id,cls])=>{const m=el('marker',{id,markerWidth:9,markerHeight:9,refX:8,refY:4.5,orient:'auto'},defs);el('path',{d:'M0,0 L9,4.5 L0,9z',class:cls},m)});
{const g=el('linearGradient',{id:'eqg',x1:0,y1:0,x2:1,y2:0},defs);[['0','--g1'],['.45','--g2'],['1','--g3']].forEach(s=>el('stop',{offset:s[0],style:`stop-color:var(${s[1]})`},g))}
const fcol=a=>a=='HH'?'var(--bad)':a?'var(--warn)':'var(--ok)';
const cvar=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||'#888';
const LVM={'R-101':'LIC-101','R-102':'LIC-102','D-101':'LIC-103','V-101':'LIC-104','R-103':'LIC-105','D-102':'LIC-106','R-104':'LIC-107','D-103':'LIC-108','R-105':'LIC-109','D-104':'LIC-110','K-201':'LIC-201','K-601':'LIC-601','V-601':'LIC-602'};
const LF=[],PVT=[],TILES=[];
const txt=(x,y,s,cls,a,fs,p)=>el('text',{x,y,class:cls||'',...(a?{'text-anchor':a}:{}),...(fs?{'font-size':fs}:{})},p,s);
function drawEq(e){const[t,x,y,w,h,tag,nm,o]=e,O=o||{},ns=(nm||'').split('|');const k=LVM[tag];
 const lv=(lx,ly,lw,lh)=>{if(!k)return;const r=el('rect',{x:lx+2,y:ly-2,width:lw-4,height:0,class:'lv'});LF.push({r,k,y:ly-2,h:lh-4})};
 const bk=(bx,by,bw,bh)=>el('rect',{x:bx,y:by,width:bw,height:bh,rx:4,class:'tb'});
 if(t=='v'){el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:16,class:'eq'});lv(x-w/2,y+h/2,w,h);el('line',{x1:x,y1:y-h/2-18,x2:x,y2:y+h/4,class:'ag'});el('line',{x1:x-18,y1:y+h/4,x2:x+18,y2:y+h/4,class:'ag3'});el('circle',{cx:x,cy:y-h/2-20,r:7,class:'eq'});
  bk(x-34,y-27,68,48);txt(x,y-11,tag,'tg','middle',13);ns.forEach((s,i)=>txt(x,y+4+i*12,s,'nm','middle',9))}
 else if(t=='d'){el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:h/2,class:'eq'});lv(x-w/2,y+h/2,w,h);if(h>=60){bk(x-46,y-17,92,h>=70?40:30);txt(x,y-2,tag,'tg','middle',13);ns.forEach((s,i)=>txt(x,y+13+i*11,s,'nm','middle',9))}else{txt(x,y+5,tag,'tg','middle',12);ns.forEach((s,i)=>txt(x,y+h/2+14+i*11,s,'nm','middle',9))}}
 else if(t=='f'){el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:22,class:'eq'});lv(x-w/2,y+h/2,w,h);bk(x-40,y-22,80,48);txt(x,y-6,tag,'tg','middle',13);ns.forEach((s,i)=>txt(x,y+9+i*12,s,'nm','middle',9))}
 else if(t=='c'){el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:8,class:'eq'});lv(x-w/2,y+h/2,w,h*.2);for(let i=y-h/2+16;i<y+h/2-8;i+=16)el('line',{x1:x-w/2+3,x2:x+w/2-3,y1:i,y2:i,class:'tray'});bk(x-41,y-22,82,52);txt(x,y-6,tag,'tg','middle',13);ns.forEach((s,i)=>txt(x,y+9+i*11,s,'nm','middle',8.5))}
 else if(t=='m'){el('circle',{cx:x,cy:y,r:w,class:'eq'});el('line',{x1:x-w*.6,y1:y-w*.6,x2:x+w*.6,y2:y+w*.6,class:'ag'});el('line',{x1:x-w*.6,y1:y+w*.6,x2:x+w*.6,y2:y-w*.6,class:'ag'})}
 else if(t=='x'){el('circle',{cx:x,cy:y,r:w,class:'eq'});el('path',{d:`M${x-w*.7},${y} l${w*.28},${-w*.55} l${w*.28},${w*1.1} l${w*.28},${-w*1.1} l${w*.28},${w*.55}`,class:'zz'})}
 else if(t=='p'){el('circle',{cx:x,cy:y,r:w,class:'eq'});el('path',{d:`M${x-w*.5},${y-w*.6} L${x+w*.7},${y} L${x-w*.5},${y+w*.6}z`,class:'zz'})}
 else if(t=='h'){el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:6,class:'eq'});el('line',{x1:x-w/2+12,x2:x-w/2+12,y1:y-h/2,y2:y+h/2,class:'tray'});el('line',{x1:x+w/2-12,x2:x+w/2-12,y1:y-h/2,y2:y+h/2,class:'tray'});el('path',{d:`M${x-w/2+12},${y} l12,-10 l12,20 l12,-20 l12,20 l12,-20 l12,10`,class:'zz'});
  txt(x,y-h/2-8,tag,'tg','middle',12);ns.forEach((s,i)=>txt(x,y+h/2+14+i*11,s,'nm','middle',9))}
 if(O.lx!==undefined)txt(O.lx,O.ly,`${tag} – ${nm||'reflux drum'}`,'tg2',O.a||'start',10)}
function drawValve(vx,vy,dir){const rot={u:0,r:90,d:180,l:270}[dir],g=el('g',{transform:`translate(${vx},${vy}) rotate(${rot})`});
 el('path',{d:'M-9,-6 L9,6 L9,-6 L-9,6 Z',class:'valve'},g);el('line',{x1:0,y1:0,x2:0,y2:-10,class:'valve'},g);el('path',{d:'M-6,-10 A6,6 0 0 1 6,-10 Z',class:'valve act'},g)}
const OFF={u:[0,-58],d:[0,58],l:[-62,0],r:[62,0]};
function bubble(c,bx,by,side){const g=el('g',{class:'ig'});c.g=g;c.bx=bx;c.by=by;
 c.sh=c.tag.startsWith('PSV')?el('path',{d:`M${bx-13},${by+11} L${bx},${by-13} L${bx+13},${by+11}z`,class:'bub'},g):c.tag.startsWith('TAHH')?el('path',{d:`M${bx},${by-16} L${bx+16},${by} L${bx},${by+16} L${bx-16},${by}z`,class:'bub'},g):el('circle',{cx:bx,cy:by,r:15,class:'bub'},g);
 const p=c.tag.split('-');txt(bx,by-2,p[0],'bt','middle',8.5,g);txt(bx,by+8,p[1],'bt','middle',8.5,g);
 const tx=side=='l'?bx-20:bx+20,an=side=='l'?'end':'start';
 c.vt=el('text',{x:tx,y:by-1,class:'val','text-anchor':an},g,'');
 if(c.kc!==undefined)c.svt=el('text',{x:tx,y:by+11,class:'svt','text-anchor':an},g,'');
 g.addEventListener('click',()=>dfpOpen(c.tag))}
function drawInst(){const masters=[];
 for(const tag in L.inst){const c=C[tag]||I[tag],s=L.inst[tag];if(!c)continue;
  if('udlr'.includes(s[0])){const[d,vx,vy,side]=s,[dx,dy]=OFF[d],bx=vx+dx,by=vy+dy;drawValve(vx,vy,d);
   const ux=Math.sign(dx),uy=Math.sign(dy);el('line',{x1:bx-ux*17,y1:by-uy*17,x2:vx+ux*17,y2:vy+uy*17,class:'sig'});bubble(c,bx,by,side||(d=='l'?'l':'r'))}
  else if(s[0]=='i'){const[,bx,by,tx,ty,side]=s;const a=Math.atan2(ty-by,tx-bx);el('line',{x1:bx+Math.cos(a)*16,y1:by+Math.sin(a)*16,x2:tx,y2:ty,class:'tap'});el('circle',{cx:tx,cy:ty,r:2.5,class:'dot'});bubble(c,bx,by,side||'r')}
  else if(s[0]=='m'){bubble(c,s[1],s[2],s[4]||'r');masters.push([c,s[3]])}}
 masters.forEach(([c,st])=>{const t=C[st];if(!t||t.bx===undefined)return;const a=Math.atan2(t.by-c.by,t.bx-c.bx);el('line',{x1:c.bx+Math.cos(a)*17,y1:c.by+Math.sin(a)*17,x2:t.bx-Math.cos(a)*17,y2:t.by-Math.sin(a)*17,class:'sig casc','marker-end':'url(#aru)'});
  const mx=(c.bx+t.bx)/2,my=(c.by+t.by)/2;txt(mx+(t.bx>=c.bx?6:-6),my,'CAS',' casl',t.bx>=c.bx?'start':'end',9)})}
function drawSection(){
 (L.jackets||[]).forEach(([x,y,w,h])=>el('rect',{x,y,width:w,height:h,rx:14,class:'jk'}));
 L.pipes.forEach(p=>{el('polyline',{points:p.pts.map(a=>a.join(',')).join(' '),class:'pipe','marker-end':'url(#ar)'});if(p.n)txt(p.lx,p.ly,p.n,'lbl',p.a,10)});
 (L.ut||[]).forEach(p=>{el('polyline',{points:p.pts.map(a=>a.join(',')).join(' '),class:'ut','marker-end':'url(#aru)'});if(p.n)txt(p.lx,p.ly,p.n,'lbl2',p.a,10)});
 L.eq.forEach(drawEq);drawInst();
 (L.off||[]).forEach(([x,y,t,href,a])=>{const e=txt(x,y,t,'off',a,11);e.addEventListener('click',()=>location.href=href)})}
function drawOverview(){
 const B=L.blocks;
 const arrow=(pts,lab,lx,ly,a)=>{el('polyline',{points:pts.map(p=>p.join(',')).join(' '),class:'pipe','marker-end':'url(#ar)'});if(lab)txt(lx,ly,lab,'lbl',a||'middle',11)};
 // inter-section streams, feeds, products, wastes
 arrow([[440,330],[500,330]],'07-SEP1',470,318);arrow([[850,330],[910,330]],'013-SEP4',880,318);
 arrow([[1110,150],[1110,108],[300,108],[300,150]],'014-K2T  toluene recycle (distillation → R-102)',700,98);
 arrow([[1310,300],[1380,300]],'017-K6T',1345,286);arrow([[1310,470],[1380,470]],'018-K6B',1345,456);
 arrow([[235,650],[235,730]],'REC-ACID · WATER-VA',235,750);arrow([[675,650],[675,730]],'WAT-02 · WASTE2 · WASTE3',675,750);
 arrow([[110,62],[110,150]],'',0,0);txt(36,48,'FEEDS: 03-TOL · 01-HNO3 · 04-H2SO4 · 02-SPENT','lbl','start',11);
 B.forEach(b=>{const g=el('g',{class:'blk'});g.addEventListener('click',()=>location.href=b.href);
  el('rect',{x:b.x,y:b.y,width:b.w,height:b.h,rx:10,class:'zone'},g);el('rect',{x:b.x,y:b.y,width:b.w,height:42,rx:10,class:'zhead'},g);el('rect',{x:b.x,y:b.y+30,width:b.w,height:12,class:'zhead'},g);
  txt(b.x+16,b.y+28,b.name,'zt','start',20,g);
  b.al=el('text',{x:b.x+b.w-14,y:b.y+27,class:'zal','text-anchor':'end'},g,'ALM 0');
  // mini process strip
  const n=b.icons.length,sx=b.x+30,ex=b.x+b.w-30,st=(ex-sx)/(n-1);el('line',{x1:sx,y1:b.y+86,x2:ex,y2:b.y+86,class:'pipe2'},g);
  b.icons.forEach((nm,i)=>{const x=sx+i*st,y=b.y+86;el('rect',{x:x-13,y:y-17,width:26,height:34,rx:7,class:'eq'},g);txt(x,y+36,nm,'nm','middle',9,g)});
  b.tiles.forEach((t,i)=>{const col=i%2,row=Math.floor(i/2),tw=(b.w-48)/2,x=b.x+16+col*(tw+16),y=b.y+140+row*82;
   el('rect',{x,y,width:tw,height:68,rx:6,class:'tile'},g);const l=el('text',{x:x+10,y:y+18,class:'tl'},g,t[0]);const v=el('text',{x:x+10,y:y+52,class:'tv'},g,'');const u=el('text',{x:x+tw-10,y:y+52,class:'tu','text-anchor':'end'},g,t[2]);TILES.push({v,tag:t[1],d:t[3]})});
  txt(b.x+b.w/2,b.y+b.h-14,'click to open ▶','hint','middle',12,g)})}
if(PAGE.overview)drawOverview();else drawSection();
/* ===== faceplate ===== */
let DF=null;
document.body.insertAdjacentHTML('beforeend','<div id="dfp"></div>');
function dfpOpen(tag){if(PAGE.overview)return;DF=tag;const c=C[tag]||I[tag],o=c.kc!==undefined,p=$('dfp');p.style.display='block';
 p.innerHTML=`<div class="dh" id="dfh"><b>${c.tag}</b><span class="dm">${c.desc}</span><span id="dfx" style="cursor:pointer">✕</span></div><div style="padding:8px">
 <div><span class="pvbig" id="dpv"></span> <span class="dm">${c.unit||''}</span> <span id="dal" style="float:right;font-weight:700"></span></div>
 <div style="display:flex;gap:12px;margin:8px 0"><div class="vb" title="PV"><i id="b1"></i></div><div class="vb" title="SV"><i id="b2" style="background:var(--sv)"></i></div><div class="vb" title="MV"><i id="b3" style="background:var(--mv)"></i></div>
 <div style="flex:1">${o?`<div class="dg"><label>SV</label><input id="dsv" type="number" step="any"><label>MV %</label><input id="dmv" type="number" step="1"><label>PB %</label><input id="dpb" type="number" step="any"><label>TI s</label><input id="dti" type="number" step="1"><label>TD s</label><span>0 (PI)</span></div>
 <div style="margin-top:6px"><button id="dA">AUT</button> <button id="dM">MAN</button>${c.cas!==undefined?' <button id="dC">CAS</button>':''}</div>`:`<div class="dm">Transmitter / indicator<br>LO ${c.lo} · HI ${c.hi}${c.hh?' · HH '+c.hh:''}</div>`}</div></div>
 <div class="dm" style="font-size:10px">bars: PV · SV · MV</div><canvas id="dtr" width="290" height="70" style="width:100%;background:var(--card);border:1px solid var(--ln)"></canvas>
 <div style="margin-top:6px;display:flex;gap:6px">${o?'<button id="dtn" class="on">TUNE ▸ analysis</button>':''}</div></div>`;
 $('dfx').onclick=()=>{p.style.display='none';DF=null};
 if(o){$('dsv').onchange=e=>c.sp=+e.target.value;$('dmv').onchange=e=>{c.auto=false;if(c.cas!==undefined)c.cas=false;c.op=cl(+e.target.value,0,100)};$('dpb').onchange=e=>{c.kc=100/Math.max(1,+e.target.value);c.ep=0;persist()};$('dti').onchange=e=>{c.ti=Math.max(1,+e.target.value);persist()};
  $('dA').onclick=()=>{c.auto=true;if(c.cas!==undefined)c.cas=false;c.ep=0};$('dM').onclick=()=>{c.auto=false;if(c.cas!==undefined)c.cas=false};if($('dC'))$('dC').onclick=()=>{c.auto=true;c.cas=true;c.ep=0};$('dtn').onclick=()=>{persist();location.href='tuning.html#'+tag}}
 const h=$('dfh');h.onpointerdown=e=>{if(e.target.id=='dfx')return;const r=p.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;const mv=ev=>{p.style.left=(ev.clientX-dx)+'px';p.style.top=(ev.clientY-dy)+'px';p.style.bottom='auto'};const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 dfpUpd()}
function dfpUpd(){if(!DF)return;const c=C[DF]||I[DF],o=c.kc!==undefined,al=alarm(c),span=(c.hi-c.lo)||1,mn=c.lo-.5*span,mx=c.hi+.5*span,pc=v=>cl((v-mn)/(mx-mn)*100,0,100)+'%';
 $('dpv').textContent=(+c.pv).toFixed(c.dec);$('dpv').style.color=fcol(al);$('dal').textContent=al||'NR';$('dal').style.color=fcol(al);$('b1').style.height=pc(c.pv);
 if(o){$('b2').style.height=pc(c.sp);$('b3').style.height=c.op+'%';const fi=(id,v)=>{const e=$(id);if(e&&document.activeElement!==e)e.value=v};fi('dsv',+(+c.sp).toFixed(4));fi('dmv',c.op.toFixed(1));fi('dpb',(100/c.kc).toFixed(1));fi('dti',+c.ti.toFixed(1));
  $('dA').className=c.auto&&!c.cas?'on':'';$('dM').className=c.auto?'':'on';if($('dC'))$('dC').className=c.auto&&c.cas?'on':''}
 const cv=$('dtr'),x=cv.getContext('2d'),W=cv.width,H=cv.height,h=c.hist||[];x.clearRect(0,0,W,H);if(h.length>2){let lo=1e9,hi=-1e9;h.forEach(q=>{lo=Math.min(lo,q[0],q[1]);hi=Math.max(hi,q[0],q[1])});if(hi-lo<1e-9){hi+=1;lo-=1}const pd=(hi-lo)*.1;lo-=pd;hi+=pd;
  const ln=(i,col,d)=>{x.beginPath();x.strokeStyle=col;x.setLineDash(d);x.lineWidth=1.5;h.forEach((q,k)=>{const X=k/(h.length-1)*(W-2)+1,Y=H-2-(q[i]-lo)/(hi-lo)*(H-4);k?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()};if(o)ln(1,cvar('--sv'),[4,3]);ln(0,cvar('--ok'),[])}}
function sideUpd(){const s=$('side');if(!s)return;const rows=Object.keys(L.inst).map(t=>C[t]||I[t]).filter(Boolean);
 $('kt').innerHTML='<tr><th>Tag</th><th>PV</th><th>SV</th><th>Mode</th></tr>'+rows.map(c=>`<tr data-t="${c.tag}"><td title="${c.desc}">${c.tag}</td><td style="color:${fcol(alarm(c))};font-weight:600">${(+c.pv).toFixed(c.dec)}</td><td>${c.kc!==undefined?(+c.sp).toFixed(c.dec):'–'}</td><td>${c.kc!==undefined?modeOf(c):'–'}</td></tr>`).join('');
 s.querySelectorAll('tr[data-t]').forEach(r=>r.onclick=()=>dfpOpen(r.dataset.t));
 const al=rows.filter(c=>alarm(c));$('al').innerHTML=al.length?al.map(c=>`<div data-t="${c.tag}" style="color:${fcol(alarm(c))};cursor:pointer">${c.tag} ${alarm(c)} ${(+c.pv).toFixed(c.dec)} ${c.unit}</div>`).join(''):'<span class="dm">no active alarms</span>';
 s.querySelectorAll('#al div').forEach(r=>r.onclick=()=>dfpOpen(r.dataset.t))}
function screenUpd(){
 if(PAGE.overview){TILES.forEach(t=>{const c=C[t.tag]||I[t.tag];t.v.textContent=(+c.pv).toFixed(t.d);t.v.style.fill=fcol(alarm(c))});
  L.blocks.forEach(b=>{const n=Object.keys(LAYOUT[b.sec].inst).filter(t=>alarm(C[t]||I[t])).length;b.al.textContent=n?'ALM '+n:'NORMAL';b.al.style.fill=n?'#ffd27a':'#b7f0c8'})}
 else{for(const t in L.inst){const c=C[t]||I[t];if(!c||!c.sh)continue;const a=alarm(c);c.vt.style.fill=fcol(a);c.sh.style.stroke=a=='HH'?'var(--bad)':a?'var(--warn)':'var(--stroke)';
   if(c.svt){c.svt.textContent=`SV ${(+c.sp).toFixed(c.dec)} ${modeOf(c)}`;c.svt.style.fill=c.auto?(c.cas?'var(--cas)':'var(--sv)'):'var(--warn)'}
   c.vt.textContent=c.tag.startsWith('PSV')?(c.pv?'LIFT':'closed'):(+c.pv).toFixed(c.dec)}
  LF.forEach(l=>{const v=cl(C[l.k].pv,0,100)/100,H=l.h*v;l.r.setAttribute('height',H);l.r.setAttribute('y',l.y-H)});sideUpd()}
 dfpUpd()}
