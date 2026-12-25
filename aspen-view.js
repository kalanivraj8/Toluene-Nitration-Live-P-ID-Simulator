/* HTML/SVG builders for the Aspen import page (pure functions) */
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function flowsheetSVG(m){
 const B=m.blocks,idx={};B.forEach((b,i)=>idx[b.id]=i);const E=[];
 B.forEach(b=>b.out.forEach(s=>B.forEach(c=>{if(c.in.includes(s))E.push({s,a:idx[b.id],b:idx[c.id]})})));
 // break cycles (recycles) with a DFS, then longest-path levels
 const adj=B.map(()=>[]);E.forEach(e=>adj[e.a].push(e));const st=B.map(()=>0);
 const dfs=u=>{st[u]=1;adj[u].forEach(e=>{if(st[e.b]==1)e.back=true;else if(st[e.b]==0)dfs(e.b)});st[u]=2};
 const hasIn=B.map((_,i)=>E.some(e=>e.b==i));B.forEach((_,i)=>{if(!hasIn[i]&&st[i]==0)dfs(i)});B.forEach((_,i)=>{if(st[i]==0)dfs(i)});
 const lv=B.map(()=>0);for(let k=0;k<B.length;k++)E.forEach(e=>{if(!e.back&&lv[e.b]<lv[e.a]+1)lv[e.b]=lv[e.a]+1});
 const cols={};B.forEach((b,i)=>(cols[lv[i]]=cols[lv[i]]||[]).push(i));
 const W=150,H=46,GX=270,GY=130,X0=60,Y0=150,pos={};let maxR=0;
 Object.keys(cols).forEach(c=>cols[c].forEach((i,r)=>{pos[i]=[X0+c*GX,Y0+r*GY];maxR=Math.max(maxR,r)}));
 const nC=Math.max(...Object.keys(cols).map(Number))+1,w=X0*2+nC*GX-80,h=Y0+maxR*GY+H+110;let g='';
 B.forEach((b,i)=>{const[x,y]=pos[i];g+=`<g><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" class="eq"/><text x="${x+W/2}" y="${y+19}" text-anchor="middle" class="tg" font-size="13">${esc(b.id)}</text><text x="${x+W/2}" y="${y+35}" text-anchor="middle" class="nm" font-size="10">${esc(b.type)}${b.spec.TEMP!==undefined?' · '+b.spec.TEMP+' °C':''}</text></g>`});
 E.forEach((e,k)=>{const[x1,y1]=pos[e.a],[x2,y2]=pos[e.b],ax=x1+W,ay=y1+H/2,bx=x2,by=y2+H/2;let p,lx,ly;
  if(e.back||x2<=x1){const top=Math.min(y1,y2)-80-(k%4)*12;p=`${ax},${ay} ${ax+18},${ay} ${ax+18},${top} ${bx-18},${top} ${bx-18},${by} ${bx},${by}`;lx=(ax+bx)/2;ly=top-5}
  else{const mx=(ax+bx)/2;p=`${ax},${ay} ${mx},${ay} ${mx},${by} ${bx},${by}`;lx=(ax+mx)/2;ly=ay-6;if(Math.abs(ay-by)>2){lx=mx;ly=Math.min(ay,by)+(Math.abs(ay-by)/2)}}
  g+=`<polyline points="${p}" class="pipe" marker-end="url(#ar)"/><text x="${lx}" y="${ly}" class="lbl" font-size="10" text-anchor="middle">${esc(e.s)}</text>`});
 B.forEach((b,i)=>{const[x,y]=pos[i],fi=b.in.filter(s=>m.feeds.includes(s)),po=b.out.filter(s=>m.products.includes(s));
  fi.forEach((s,k)=>{const xx=x+28+k*(W-56)/Math.max(1,fi.length-1||1)*(fi.length>1?1:0);g+=`<polyline points="${xx},${y-46} ${xx},${y}" class="pipe" marker-end="url(#ar)"/><text x="${xx}" y="${y-51-(k%2)*12}" class="lbl" font-size="10" text-anchor="middle">${esc(s)}</text>`});
  po.forEach((s,k)=>{const xx=x+28+k*(W-56)/Math.max(1,po.length-1||1)*(po.length>1?1:0);g+=`<polyline points="${xx},${y+H} ${xx},${y+H+46}" class="pipe" marker-end="url(#ar)"/><text x="${xx}" y="${y+H+60+(k%2)*12}" class="lbl" font-size="10" text-anchor="middle">${esc(s)}</text>`})});
 return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ar" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9z" class="ma"/></marker><linearGradient id="eqg" x1="0" x2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset=".45" style="stop-color:var(--g2)"/><stop offset="1" style="stop-color:var(--g3)"/></linearGradient></defs>${g}</svg>`}
function tableHTML(head,rows,cls){return `<table class="xl"><tr><th></th>${head.map((h,i)=>`<th>${'ABCDEFGHIJKL'[i]} ${esc(h)}</th>`).join('')}</tr>${rows.map((r,i)=>`<tr class="r"><td>${i+1}</td>${r.map((c,j)=>`<td class="${cls&&cls[j]||'l'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`}
function modelHTML(m,c){
 const S=Object.entries(m.streams).filter(([k])=>m.feeds.includes(k)).map(([k,v])=>[k,v.flow??'(not set)',v.T??'',v.P??'']);
 m.feeds.forEach(f=>{if(!m.streams[f])S.push([f,'(not set)','',''])});
 return {summary:`<span class="chip">Property method: <b>${esc(m.method||'?')}</b></span> <span class="chip">${m.blocks.length} unit blocks</span> <span class="chip">${m.feeds.length} feeds</span> <span class="chip">${m.products.length} products / wastes</span> <span class="chip">${c.loops.length} proposed loops</span> <span class="chip">${c.indicators.length} indicators / trips</span><p class="dm">Components: ${esc(m.comps.join(', '))}</p>`,
  blocks:tableHTML(['Block','Type','Specification (from file)','Inlet streams','Outlet streams'],m.blocks.map(b=>[b.id,b.type,Object.entries(b.spec).map(([k,v])=>k+' = '+v).join(', ')||'–',b.in.join(', '),b.out.join(', ')])),
  feeds:tableHTML(['Feed stream','Flow (kg/h)','T (°C)','P (bar)'],S,['l','','','']),
  loops:tableHTML(['Tag','Block','Service','PV','SV','Manipulated variable','Action','Alarm LO … HI','Description (why / how)'],c.loops.map(l=>[l.tag,l.block,l.service,l.pv+' ('+l.unit+')',l.sp,l.mv,l.action,(l.lo===''?'':l.lo+' … '+l.hi),l.desc])),
  inds:tableHTML(['Tag','Block','Measurement','Unit','Alarm LO … HI','Purpose'],c.indicators.map(i=>[i.tag,i.block,i.service,i.unit,(i.lo===''&&i.hi===''?'':i.lo+' … '+i.hi),i.desc]))}}
if(typeof module!=='undefined')module.exports={flowsheetSVG,modelHTML,esc};
