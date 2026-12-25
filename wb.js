
/* ===== Loop Workbench: bump test → identify → tune → compare → apply ===== */
const COL=['#1f4e99','#d98a00','#0a7a3d','#c9302c','#6b47c4','#0b8a7a'],CH={};
function chartTheme(){const d=document.documentElement.dataset.theme=='dark';Chart.defaults.color=d?'#e8eef5':'#2b3a4a';Chart.defaults.borderColor=d?'rgba(255,255,255,.14)':'rgba(0,0,0,.12)';COL.splice(0,6,...(d?['#4aa3ea','#ffb300','#2fe07f','#ff6b62','#b18cff','#2de2c8']:['#1f4e99','#d98a00','#0a7a3d','#c9302c','#6b47c4','#0b8a7a']))}

function ult(K,tau,th){th=Math.max(th,.01);let a=1e-6,b=Math.PI/th;for(let i=0;i<80;i++){const m=(a+b)/2;(m*th+Math.atan(m*tau)-Math.PI>0)?b=m:a=m}const w=(a+b)/2;return{Ku:Math.sqrt(1+(w*tau)**2)/Math.abs(K),Pu:2*Math.PI/w}}
function tune(p,pid,tc){const K=Math.abs(p.K),t=p.tau,th=Math.max(p.th,.01),r=th/t,o=[];
 if(p.ig){const a=(m,Kc,Ti,Td,f)=>o.push({m,Kc,Ti,Td,f});
  a('ZN (integrating)',(pid?1.2:.9)/(K*th),pid?2*th:3.33*th,pid?.5*th:0,'Kc=0.9/(K′θ), Ti=3.33θ');
  a('SIMC (integrating)',1/(K*(tc+th)),4*(tc+th),0,'Kc=1/(K′(τc+θ)), Ti=4(τc+θ)');return o}
 const a=(m,Kc,Ti,Td,f)=>o.push({m,Kc,Ti,Td,f});
 a('ZN open-loop',(pid?1.2:.9)*t/(K*th),pid?2*th:3.33*th,pid?.5*th:0,pid?'1.2τ/(Kθ), 2θ, 0.5θ':'0.9τ/(Kθ), 3.33θ');
 a('Cohen–Coon',pid?t/(K*th)*(4/3+r/4):t/(K*th)*(.9+r/12),pid?th*(32+6*r)/(13+8*r):th*(30+3*r)/(9+20*r),pid?4*th/(11+2*r):0,'f(θ/τ) – see Cohen & Coon 1953');
 a('IMC / Lambda',(t+th/2)/(K*(tc+th/2)),t+th/2,pid?t*th/(2*t+th):0,'Kc=(τ+θ/2)/(K(τc+θ/2)), Ti=τ+θ/2');
 a('SIMC (Skogestad)',t/(K*(tc+th)),Math.min(t,4*(tc+th)),0,'Kc=τ/(K(τc+θ)), Ti=min(τ,4(τc+θ))');
 const u=ult(K,t,th);
 a('ZN closed-loop',(pid?.6:.45)*u.Ku,pid?u.Pu/2:u.Pu/1.2,pid?u.Pu/8:0,`Ku=${u.Ku.toFixed(2)}, Pu=${u.Pu.toFixed(0)} s`);
 a('Tyreus–Luyben',(pid?.45:.31)*u.Ku,2.2*u.Pu,pid?u.Pu/6.3:0,'Kc=0.31Ku, Ti=2.2Pu');return o}
function simCL(p,c,kind,Tend,step,dist){const s=Math.sign(p.K)||1,th=Math.max(p.th,.01),dt=Math.min(Tend/1500,th/5),N=Math.round(Tend/dt),nd=Math.max(1,Math.round(th/dt));
 const buf=new Array(nd).fill(0),sp=kind=='sp'?step:0,d=kind=='dist'?dist:0;let y=0,I=0,yf=0,iae=0,ise=0,itae=0,Y=[],U=[];
 for(let i=0;i<N;i++){const e=(sp-y)*s,tt=i*dt;let D=0;if(c.Td>0){const n=yf+dt/(c.Td/10+dt)*(y*s-yf);D=-c.Kc*c.Td*(n-yf)/dt;yf=n}
  let u=c.Kc*(e+I)+D;if(Math.abs(u)>50)u=Math.sign(u)*50;else I+=e*dt/c.Ti;
  buf.push(u+d);const ud=buf.shift();y+=dt*(p.ig?p.K*ud:(p.K*ud-y)/p.tau);
  iae+=Math.abs(e)*dt;ise+=e*e*dt;itae+=tt*Math.abs(e)*dt;Y.push(y);U.push(u)}
 let os=0,tr=0,ts=0,pk=0;const ymax=Math.max(...Y);
 if(kind=='sp'){os=Math.max(0,(ymax-sp)/sp*100);const a=Y.findIndex(v=>v>=.1*sp),b=Y.findIndex(v=>v>=.9*sp);tr=a>=0&&b>=0?(b-a)*dt:NaN;
  for(let i=N-1;i>=0;i--)if(Math.abs(Y[i]-sp)>.05*Math.abs(sp)){ts=i*dt;break}}
 else pk=Math.max(...Y.map(Math.abs));
 const k=Math.ceil(N/300);return{dt,Y:Y.filter((_,i)=>i%k==0),U:U.filter((_,i)=>i%k==0),T:Y.map((_,i)=>i*dt).filter((_,i)=>i%k==0),iae,ise,itae,os,tr,ts,pk}}
function mkChart(id,labels,sets,yt,type='line'){chartTheme();if(CH[id])CH[id].destroy();CH[id]=new Chart($(id),{type,data:{labels,datasets:sets.map((s,i)=>({borderColor:COL[i%6],backgroundColor:COL[i%6],pointRadius:type=='line'&&s.pts?3:0,borderWidth:1.8,tension:0,...s}))},options:{animation:false,scales:{x:{title:{display:true,text:yt[1]}},y:{title:{display:true,text:yt[0]}},...(yt[2]?{y2:{position:'right',title:{display:true,text:yt[2]},grid:{drawOnChartArea:false}}}:{})},plugins:{legend:{labels:{boxWidth:10}}}}})}
function dlCsv(name,rows){const b=new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click()}

function reactSS(T,inf){const m={tol:20,hn:40,on:226,mn:35,pn:142,dnt:12,ac:805},out=Object.values(inf).reduce((a,b)=>a+b,0),A=Math.exp(6014*(1/327.15-1/(T+273.15)));
 for(let i=0;i<2500;i++){const M=Object.values(m).reduce((a,b)=>a+b,0),f=out/M,k=A*1280/M,ro=.79*k*m.tol*m.hn,rm=.122*k*m.tol*m.hn,rp=.49*k*m.tol*m.hn,r4=.0045*k*m.on*m.hn,rt=ro+rm+rp,h=2/3600,
  d={tol:inf.tol-f*m.tol-rt,hn:inf.hn-f*m.hn-.684*rt-.4595*r4,on:inf.on-f*m.on+1.4884*ro-r4,mn:inf.mn-f*m.mn+1.4884*rm,pn:inf.pn-f*m.pn+1.4884*rp,dnt:inf.dnt-f*m.dnt+1.328*r4,ac:inf.ac-f*m.ac+.1956*rt+.1313*r4};
  for(const q in d)m[q]=Math.max(0,m[q]+d[q]*h)}
 const M=Object.values(m).reduce((a,b)=>a+b,0),o={};for(const q in m)o[q]=out*m[q]/M;return o}
function plantSS(T1,mt,mh){const i1={tol:1300*mt,hn:1078*mh,on:0,mn:0,pn:0,dnt:0,ac:22*mh+1900+1350},o1=reactSS(T1,i1),o2=reactSS(T1-2,{...o1}),nt=o2.on+o2.mn+o2.pn;
 return{X:(1-o2.tol/(1300*mt))*100,o:o2.on/nt*100,m:o2.mn/nt*100,p:o2.pn/nt*100,dnt:o2.dnt,hn:o2.hn}}
let SW=[['sweep','x','conversion_pct','oNT_pct','mNT_pct','pNT_pct','DNT_kgph','HNO3_out_kgph']];
function runSweeps(){SW=SW.slice(0,1);const one=(id,xs,fn,lab,tag)=>{const r=xs.map(x=>{const q=fn(x);SW.push([tag,x,...[q.X,q.o,q.m,q.p,q.dnt,q.hn].map(v=>+v.toFixed(3))]);return q});
  mkChart(id,xs,[{label:'Toluene conversion %',data:r.map(q=>q.X)},{label:'o-NT % of NT',data:r.map(q=>q.o)},{label:'p-NT % of NT',data:r.map(q=>q.p)},{label:'DNT kg/h (right)',data:r.map(q=>q.dnt),yAxisID:'y2',borderDash:[5,3]}],['%',lab,'kg/h'])};
 one('a1',[44,46,48,50,52,54,56,58,60,62,64],T=>plantSS(T,1,1),'R-101 temperature °C','T');
 one('a2',[.6,.7,.8,.9,1,1.1,1.2,1.3,1.4],x=>plantSS(54,x,1),'toluene feed × nominal','tol');
 one('a3',[.6,.7,.8,.9,1,1.1,1.2,1.3,1.4],x=>plantSS(54,1,x),'HNO3 feed × nominal','hno3');
 $('sw').innerHTML='<tr><th></th>'+SW[0].map((_,i)=>`<th>${'ABCDEFGH'[i]}</th>`).join('')+'</tr>'+SW.map((r,i)=>`<tr class="r"><td>${i+1}</td>${r.map(c=>`<td class="${i?'':'l'}">${c}</td>`).join('')}</tr>`).join('')}


const WB={tag:'TIC-101',tab:1,res:{},p:{},pid:false,tc:null,mi:1,dop:5};
const TABN=['1 Bump test','2 Identify (calc)','3 Tune (calc steps)','4 Compare graphs','5 Apply · Manual/Auto · Live','Process sweeps','All loops'];
const f3=(x,d=3)=>isFinite(x)?(+x).toFixed(d):'–';
const durOf=t=>t.startsWith('FIC')?150:t.startsWith('PIC')?300:t.startsWith('AIC')?400:t.startsWith('LIC')?900:1200;
const CTL=()=>ALL.filter(c=>c.kc!==undefined);
function bump(tag,dOP,dur){const c=C[tag],z=snap(),dt=.5,n=Math.round(dur/dt),t0=40;
 const run=st=>{rest(z);c.auto=false;const Y=[],U=[];for(let i=0;i<n;i++){if(st&&i==t0)c.op=cl(c.op+dOP,0,100);step(dt);if(i%2==1){Y.push(c.pv);U.push(c.op)}}return{Y,U}};
 const a=run(0),b=run(1);rest(z);
 return{tag,dOP,dur,t:a.Y.map((_,i)=>(i*2+2)*dt-20),y:b.Y.map((v,i)=>v-a.Y[i]),u:b.U}}
function ident2(r){const{t,y,dOP}=r,n=y.length,e=n-1,m=Math.floor(n*.7),drift=Math.abs(y[e]-y[m]),yss=y.slice(Math.floor(n*.9)).reduce((a,b)=>a+b,0)/(n-Math.floor(n*.9));
 const tpos=t.map((x,i)=>x>0?i:-1).filter(i=>i>=0);
 if(r.tag.startsWith('LIC')&&drift>.03*Math.abs(y[e])&&Math.abs(y[e])>0){const m2=Math.floor(n*.6),s=(y[e]-y[m2])/(t[e]-t[m2]);return{ig:true,K:s/dOP,tau:1,th:Math.max(1,t[e]-y[e]/s),slope:s}}
 const cr=fr=>{for(let i=1;i<n;i++)if(t[i]>0&&Math.abs(y[i])>=fr*Math.abs(yss)){const a=Math.abs(y[i-1]),b=Math.abs(y[i]),q=(fr*Math.abs(yss)-a)/(b-a||1);return t[i-1]+q*(t[i]-t[i-1])}return NaN};
 const t28=cr(.283),t63=cr(.632),tau=1.5*(t63-t28),th=Math.max(.5,t63-tau);
 let ms=0,im=1;for(let i=2;i<n-2;i++){const s=(y[i+2]-y[i-2])/(t[i+2]-t[i-2])*Math.sign(yss);if(s>ms){ms=s;im=i}}
 return{ig:false,K:yss/dOP,tau,th,yss,t28,t63,tauT:Math.abs(yss)/ms,thT:Math.max(.5,t[im]-y[im]/(ms*Math.sign(yss))),ms}}
function doBump(tag,dop,dur){const r=bump(tag,dop,dur);r.id=ident2(r);r.id.thRaw=r.id.th;r.id.th=Math.max(r.id.th,r.id.ig?5:Math.max(.1*r.id.tau,2));WB.res[tag]=r;WB.p[tag]={K:r.id.K,tau:r.id.tau,th:r.id.th,ig:r.id.ig};WB.tc=null;return r}
const need=()=>{if(!WB.res[WB.tag])doBump(WB.tag,WB.dop,durOf(WB.tag))};
const tcDef=p=>p.ig?Math.max(10*p.th,60):p.th;
function calcLines(m,p,tc,pid){const K=Math.abs(p.K),t=p.tau,th=Math.max(p.th,.01),r=th/t,u=p.ig?null:ult(K,t,th),f=f3;const a=pid?1.2:.9;
 const T={'ZN open-loop':[`Kc = ${a}·τ/(K·θ) = ${a}×${f(t,1)}/(${f(K)}×${f(th,1)})`,`Ti = ${pid?'2·θ':'3.33·θ'} ;  ${pid?'Td = 0.5·θ':''}`],
 'Cohen–Coon':[`r = θ/τ = ${f(r)}`,pid?`Kc = (τ/Kθ)(4/3 + r/4) = ${f(t/(K*th))}×(1.333+${f(r/4)})`:`Kc = (τ/Kθ)(0.9 + r/12) = ${f(t/(K*th))}×(0.9+${f(r/12)})`,pid?`Ti = θ(32+6r)/(13+8r) ; Td = 4θ/(11+2r)`:`Ti = θ(30+3r)/(9+20r)`],
 'IMC / Lambda':[`Kc = (τ+θ/2)/(K(τc+θ/2)) = ${f(t+th/2,1)}/(${f(K)}×${f(tc+th/2,1)})`,`Ti = τ+θ/2 = ${f(t+th/2,1)} s`+(pid?`; Td = τθ/(2τ+θ)`:'')],
 'SIMC (Skogestad)':[`Kc = τ/(K(τc+θ)) = ${f(t,1)}/(${f(K)}×(${f(tc,1)}+${f(th,1)}))`,`Ti = min(τ, 4(τc+θ)) = min(${f(t,1)}, ${f(4*(tc+th),1)})`],
 'ZN closed-loop':u?[`ωu from  ω·θ + atan(ω·τ) = π  →  Pu = ${f(u.Pu,1)} s`,`Ku = √(1+(ωτ)²)/K = ${f(u.Ku)}`,pid?`Kc = 0.6Ku ; Ti = Pu/2 ; Td = Pu/8`:`Kc = 0.45Ku ; Ti = Pu/1.2`]:[],
 'Tyreus–Luyben':u?[`Ku = ${f(u.Ku)}, Pu = ${f(u.Pu,1)} s`,pid?`Kc = 0.45Ku ; Ti = 2.2Pu ; Td = Pu/6.3`:`Kc = 0.31Ku ; Ti = 2.2Pu`]:[],
 'ZN (integrating)':[`Kc = ${a}/(K′·θ) = ${a}/(${f(K,5)}×${f(th,1)})`,`Ti = ${pid?'2θ':'3.33θ'}`],
 'SIMC (integrating)':[`Kc = 1/(K′(τc+θ)) = 1/(${f(K,5)}×(${f(tc,1)}+${f(th,1)}))`,`Ti = 4(τc+θ) = ${f(4*(tc+th),1)} s`]};return T[m]||[]}
// ---------- rendering
const tabsBar=()=>`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${TABN.map((n,i)=>`<button data-tb="${i}" class="${i==WB.tab?'on':''}">${n}</button>`).join('')}</div>`;
const lpSel=()=>`<select id="wsel">${CTL().map(c=>`<option ${c.tag==WB.tag?'selected':''}>${c.tag}</option>`).join('')}</select>`;
function rend(){const b=$('wbb'),c=C[WB.tag];$('wbt').innerHTML=`Loop workbench · ${lpSel()} <small>${c.desc} (${c.unit})</small>`;
 b.innerHTML=tabsBar()+'<div id="wbc"></div>';
 b.querySelectorAll('[data-tb]').forEach(x=>x.onclick=()=>{WB.tab=+x.dataset.tb;rend()});$('wsel').onchange=e=>{WB.tag=e.target.value;WB.tc=null;location.hash=WB.tag;rend()};
 [tab0,tab1,tab2,tab3,tab4,tab5,tab6,tab7,tab8][WB.tab]()}
const X=h=>$('wbc').innerHTML=h;
function tab0(){const c=C[WB.tag],r=WB.res[WB.tag];
 X(`<div class="card"><b>Step 1 – Preparation &amp; bump test</b><ol><li>Take a snapshot of the live plant (so your live run is untouched).</li><li>Put <b>${WB.tag}</b> in MANUAL at its present output (${c.op.toFixed(1)} %); all other loops stay in AUTO.</li><li>Run A: no change (baseline drift). Run B: step OP by ΔOP after 20 s.</li><li>ΔPV = B − A removes background drift. Restore the snapshot.</li></ol>
 <label>ΔOP % <input id="dop" type="number" value="${WB.dop}" step="1"></label> <label>Test length s <input id="dur" type="number" value="${r?r.dur:durOf(WB.tag)}"></label> <button id="go">Run bump test</button></div><div class="card"><canvas id="b1"></canvas></div>`);
 $('go').onclick=()=>{WB.dop=+$('dop').value;doBump(WB.tag,WB.dop,+$('dur').value);tab0()};
 if(r)mkChart('b1',r.t.map(x=>x.toFixed(0)),[{label:'ΔPV ('+c.unit+')',data:r.y},{label:'OP %',data:r.u,yAxisID:'y2',borderColor:'#d98a00',borderDash:[5,3]}],['ΔPV','time (s)','OP %'])}
function tab1(){need();const r=WB.res[WB.tag],i=r.id,c=C[WB.tag],d=r.dOP;let L;
 if(i.ig)L=[`Test: ΔOP = ${d} %. Response keeps ramping → integrating process.`,`Late slope = ΔPV/Δt = ${f3(i.slope,5)} ${c.unit}/s`,`K′ = slope/ΔOP = ${f3(i.slope,5)}/${d} = ${f3(i.K,5)} per s per %`,`Dead time θ = time where the ramp line crosses zero = ${f3(i.thRaw,1)} s`,`θ_eff = max(θ, 5 s) = ${f3(i.th,1)} s`];
 else L=[`ΔOP = ${d} %,  ΔPV(final) = ${f3(i.yss,3)} ${c.unit}`,`K = ΔPV/ΔOP = ${f3(i.yss,3)}/${d} = ${f3(i.K,4)} ${c.unit}/%`,`Smith: t28.3 % = ${f3(i.t28,1)} s,  t63.2 % = ${f3(i.t63,1)} s`,`τ = 1.5(t63.2 − t28.3) = 1.5×(${f3(i.t63,1)} − ${f3(i.t28,1)}) = ${f3(i.tau,1)} s`,`θ = t63.2 − τ = ${f3(i.t63,1)} − ${f3(i.tau,1)} = ${f3(i.thRaw,1)} s`,`θ_eff = max(θ, 0.1τ, 2 s) = ${f3(i.th,1)} s   (adds valve + sensor + sampling delay; prevents unrealistically high gains)`,`Tangent method (cross-check): τ = ${f3(i.tauT,1)} s, θ = ${f3(i.thT,1)} s`,`θ/τ = ${f3(i.th/i.tau)}  ${i.th/i.tau>1?'→ dead-time dominant (use IMC/SIMC, be careful with derivative)':i.th/i.tau>.3?'→ moderate dead time':'→ lag dominant, easy to control'}`];
 X(`<div class="card"><b>Step 2 – Identify model (FOPDT)</b><pre class="calc">${L.join('\n')}</pre><small>Model: y(s)/u(s) = K·e^(−θs)/(τs+1) ${i.ig?'(integrating: K′·e^(−θs)/s)':''}</small></div><div class="card"><canvas id="i1"></canvas></div>`);
 const T=r.t,fit=(k,ta,th)=>T.map(x=>x<th?0:i.ig?k*d*(x-th):k*d*(1-Math.exp(-(x-th)/ta)));
 mkChart('i1',T.map(x=>x.toFixed(0)),[{label:'Bump-test ΔPV',data:r.y,borderColor:'#888'},{label:'FOPDT fit',data:fit(i.K,i.tau,i.thRaw)},...(i.ig?[]:[{label:'Tangent fit',data:fit(i.K,i.tauT,i.thT)}])],['ΔPV','time (s)'])}
function tab2(){need();const c=C[WB.tag],p=WB.p[WB.tag];if(WB.tc==null)WB.tc=tcDef(p);const L=tune(p,WB.pid,WB.tc),f=f3;
 X(`<div class="card"><b>Step 3 – Calculate tuning</b> (yellow cells are editable) &nbsp; <label>K <input class="i" id="pK" type="number" step="any" value="${p.K}"></label><label>τ s <input id="pT" type="number" step="any" value="${p.tau}" ${p.ig?'disabled':''}></label><label>θ s <input id="pH" type="number" step="any" value="${p.th}"></label><label>τc s <input id="pC" type="number" step="any" value="${WB.tc}"></label>
 <select id="pm"><option ${WB.pid?'':'selected'}>PI</option><option ${WB.pid?'selected':''}>PID</option></select> <button id="ex3">Export CSV</button><br><small>τc = desired closed-loop time constant (smaller = faster, less robust). Kc here is in OP% per ${c.unit}.</small></div>
 <div class="card sc"><table class="xl"><tr><th></th><th>A Method</th><th>B Kc</th><th>C Ti (s)</th><th>D Td (s)</th><th>E Calculation steps</th></tr>${L.map((m,i)=>`<tr class="r"><td>${i+1}</td><td class="l">${m.m}</td><td>${f(m.Kc)}</td><td>${f(m.Ti,1)}</td><td>${f(m.Td,1)}</td><td class="l"><pre class="calc" style="margin:0">${calcLines(m.m,p,WB.tc,WB.pid).join('\n')}</pre></td></tr>`).join('')}</table></div>`);
 const ch=()=>{WB.p[WB.tag]={K:+$('pK').value,tau:+$('pT').value,th:+$('pH').value,ig:p.ig};WB.tc=+$('pC').value;WB.pid=$('pm').value=='PID';tab2()};['pK','pT','pH','pC','pm'].forEach(i=>$(i).onchange=ch);
 $('ex3').onclick=()=>dlCsv(WB.tag+'_tuning.csv',[['Method','Kc','Ti','Td'],...L.map(m=>[m.m,m.Kc,m.Ti,m.Td])])}
function compare(){need();const c=C[WB.tag],p=WB.p[WB.tag];if(WB.tc==null)WB.tc=tcDef(p);const L=tune(p,WB.pid,WB.tc),st=WB.st||+(c.span*.03).toPrecision(2),ds=5;
 const Tend=p.ig?Math.max(60*p.th,12*(WB.tc+p.th)*4):8*(p.tau+p.th)+10*p.th;return{L,p,st,ds,R:L.map(m=>({m,a:simCL(p,m,'sp',Tend,st,ds),b:simCL(p,m,'dist',Tend,st,ds)}))}}
function tab3(){const{R,st}=compare(),f=f3;
 X(`<div class="card"><b>Step 4 – Closed-loop simulation of every method</b> · setpoint step = ${st} ${C[WB.tag].unit}, load disturbance = 5 % OP<br><small>Excel-style performance table (smaller IAE/ITAE = better; overshoot &lt; 10–15 % and no cycling preferred).</small></div>
 <div class="card sc"><table class="xl"><tr><th></th><th>A Method</th><th>B Kc</th><th>C Ti</th><th>D IAE sp</th><th>E ISE sp</th><th>F ITAE sp</th><th>G OS %</th><th>H Rise s</th><th>I Settle s</th><th>J IAE dist</th><th>K Peak dist</th></tr>${R.map((r,i)=>`<tr class="r"><td>${i+1}</td><td class="l">${r.m.m}</td><td>${f(r.m.Kc)}</td><td>${f(r.m.Ti,1)}</td><td>${f(r.a.iae,2)}</td><td>${f(r.a.ise,2)}</td><td>${f(r.a.itae,0)}</td><td>${f(r.a.os,1)}</td><td>${f(r.a.tr,1)}</td><td>${f(r.a.ts,1)}</td><td>${f(r.b.iae,2)}</td><td>${f(r.b.pk,3)}</td></tr>`).join('')}</table></div>
 <div class="g2"><div class="card"><b>Setpoint response</b><canvas id="g1"></canvas></div><div class="card"><b>Disturbance response</b><canvas id="g2"></canvas></div><div class="card"><b>Controller output</b><canvas id="g3"></canvas></div></div>`);
 const T=R[0].a.T.map(x=>x.toFixed(0));
 mkChart('g1',T,[{label:'SP',data:T.map(()=>st),borderDash:[5,4],borderColor:'#777'},...R.map(r=>({label:r.m.m,data:r.a.Y}))],['PV change','time (s)']);
 mkChart('g2',T,R.map(r=>({label:r.m.m,data:r.b.Y})),['PV deviation','time (s)']);mkChart('g3',T,R.map(r=>({label:r.m.m,data:r.a.U})),['OP deviation %','time (s)'])}
function tab4(){const c=C[WB.tag],{L,p}=compare(),cur={m:'Live now',Kc:c.kc*100/c.span,Ti:c.ti,Td:0};if(WB.mi>=L.length)WB.mi=0;const ch=WB.ch||L[WB.mi];
 X(`<div class="card"><b>Step 5 – Choose, tune manually, apply, and watch live</b><br>
 <label>Method <select id="am">${L.map((m,i)=>`<option value="${i}" ${i==WB.mi?'selected':''}>${m.m}</option>`).join('')}</select></label>
 <label>Kc (OP%/${c.unit}) <input id="ak" class="i" type="number" step="any" value="${f3(ch.Kc,4)}"></label><label>Ti (s) <input id="ai" class="i" type="number" step="any" value="${f3(ch.Ti,1)}"></label>
 <button id="pv">Preview on model</button> <button id="ap" class="on">Apply (PI) to live P&amp;ID</button></div>
 <div class="card">Live loop now: Kc = <b>${f3(cur.Kc,4)}</b> · Ti = <b>${f3(cur.Ti,1)} s</b> · SP = <b>${f3(c.sp,2)}</b> · mode <b>${modeOf(c)}</b> · OP ${c.op.toFixed(1)} %<br><br>
 <button id="mA">AUTO</button> <button id="mM">MANUAL</button> <label>OP % <input id="mo" type="number" value="${c.op.toFixed(1)}"></label> <label>SP step <input id="sps" type="number" value="${+(c.span*.03).toPrecision(2)}" step="any"></label> <button id="sp+">SP +</button> <button id="sp-">SP −</button> <button id="spr">SP reset</button></div>
 <div class="g2"><div class="card"><b>Model preview (proposed vs live)</b><canvas id="pv1"></canvas></div><div class="card"><b>Live plant – PV and SP</b><canvas id="lv"></canvas></div></div>`);
 const getC=()=>({m:'Proposed',Kc:+$('ak').value,Ti:Math.max(1,+$('ai').value),Td:0});
 const prev=()=>{const Tend=p.ig?Math.max(60*p.th,12*(WB.tc+p.th)*4):8*(p.tau+p.th)+10*p.th,st=+(c.span*.03).toPrecision(2),A=simCL(p,getC(),'sp',Tend,st,5),B=simCL(p,cur,'sp',Tend,st,5);mkChart('pv1',A.T.map(x=>x.toFixed(0)),[{label:'SP',data:A.T.map(()=>st),borderDash:[5,4],borderColor:'#777'},{label:'Proposed',data:A.Y},{label:'Live now',data:B.Y}],['PV change','time (s)'])};
 $('am').onchange=e=>{WB.mi=+e.target.value;WB.ch=null;tab4()};$('pv').onclick=prev;prev();
 $('ap').onclick=()=>{const g=getC();c.kc=g.Kc*c.span/100;c.ti=g.Ti;c.dir=Math.sign(p.K)||1;c.ep=0;c.auto=true;persist();tab4()};
 $('mA').onclick=()=>{c.auto=true;tab4()};$('mM').onclick=()=>{c.auto=false;tab4()};$('mo').onchange=e=>{c.auto=false;c.op=cl(+e.target.value,0,100)};
 $('sp+').onclick=()=>{c.sp+=+$('sps').value};$('sp-').onclick=()=>{c.sp-=+$('sps').value};$('spr').onclick=()=>{c.sp=c.sp0};liveUpd(true)}
function liveUpd(mk){if(WB.tab!=4||!$('lv'))return;const c=C[WB.tag],h=c.hist||[];const lab=h.map((_,i)=>i*2-h.length*2);
 if(mk||!CH.lv||!CH.lv.canvas||CH.lv.canvas!==$('lv')){mkChart('lv',lab,[{label:'PV',data:h.map(p=>p[0])},{label:'SP',data:h.map(p=>p[1]),borderDash:[5,4],borderColor:'#777'}],['PV ('+c.unit+')','sim time (s)'])}
 else{CH.lv.data.labels=lab;CH.lv.data.datasets[0].data=h.map(p=>p[0]);CH.lv.data.datasets[1].data=h.map(p=>p[1]);CH.lv.update('none')}}
setInterval(liveUpd,1000);
function tab5(){X(`<div class="card"><b>Process analysis – setpoint &amp; disturbance sweeps</b><br><small>Steady-state sweeps of R-101/R-102 (simplified kinetics, Aspen feeds). Not calibrated to Aspen results.</small> <button id="rn">Run sweeps</button> <button id="ex2">Export CSV</button></div>
 <div class="g2"><div class="card"><b>A · Reactor temperature (R-102 = R-101 − 2 °C)</b><canvas id="a1"></canvas></div><div class="card"><b>B · Toluene feed ×</b><canvas id="a2"></canvas></div><div class="card"><b>C · HNO₃ feed ×</b><canvas id="a3"></canvas></div></div><div class="card sc"><table class="xl" id="sw"></table></div>`);
 $('rn').onclick=runSweeps;$('ex2').onclick=()=>dlCsv('sweeps.csv',SW);runSweeps()}
function tab6(){const rows=CTL();
 X(`<div class="card"><b>All loops</b> <button id="ia">Identify all loops (bump tests)</button> <button id="aa">Apply SIMC to all identified</button> <button id="ex6">Export CSV</button><br><small>Runs a bump test on every controller, fits K/τ/θ, and tunes with SIMC (τc = θ; levels: τc = 10θ). Click a tag to open its workbench.</small></div>
 <div class="card sc"><table class="xl"><tr><th></th><th>A Tag</th><th>B Loop</th><th>C K</th><th>D τ s</th><th>E θ s</th><th>F SIMC Kc</th><th>G SIMC Ti</th><th>H Live Kc</th><th>I Live Ti</th></tr>${rows.map((c,i)=>{const p=WB.p[c.tag],s=p&&tune(p,false,tcDef(p)).find(m=>m.m.startsWith('SIMC'));return`<tr class="r"><td>${i+1}</td><td class="l"><a href="#" data-o="${c.tag}">${c.tag}</a></td><td class="l">${c.desc}</td><td>${p?f3(p.K,p.ig?5:3):'–'}</td><td>${p?(p.ig?'int.':f3(p.tau,1)):'–'}</td><td>${p?f3(p.th,1):'–'}</td><td>${s?f3(s.Kc):'–'}</td><td>${s?f3(s.Ti,1):'–'}</td><td>${f3(c.kc*100/c.span)}</td><td>${f3(c.ti,1)}</td></tr>`}).join('')}</table></div>`);
 document.querySelectorAll('[data-o]').forEach(a=>a.onclick=e=>{e.preventDefault();WB.tag=a.dataset.o;WB.tc=null;WB.tab=1;rend()});
 $('ia').onclick=()=>{rows.forEach(c=>doBump(c.tag,5,durOf(c.tag)));tab6()};
 $('aa').onclick=()=>{rows.forEach(c=>{const p=WB.p[c.tag];if(!p)return;const s=tune(p,false,tcDef(p)).find(m=>m.m.startsWith('SIMC'));if(!s||!isFinite(s.Kc))return;c.kc=s.Kc*c.span/100;c.ti=s.Ti;c.dir=Math.sign(p.K)||1;c.ep=0});persist();tab6()};
 $('ex6').onclick=()=>dlCsv('all_loops.csv',[['Tag','K','tau','theta','LiveKc','LiveTi'],...rows.map(c=>{const p=WB.p[c.tag]||{};return[c.tag,p.K,p.tau,p.th,c.kc*100/c.span,c.ti]})])}

TABN.push('Parameter register');
function tab7(){const R=[
['Feeds','03-TOL 1300 · 01-HNO3 1100 · 04-H2SO4 1900 · 02-SPENT 1350 kg/h, 25 °C, compositions','ASPEN','Stream input sheets'],
['Feeds','NA2CO3 120 · WATER1 450 · WATER2 500 kg/h, 55–56 °C','ASPEN','Stream input sheets'],
['Feeds','09-WATER wash flow = 600 kg/h','ESTIMATED','Not set in the file → read from solved stream'],
['Product cooler HE-101','018-K6B cooled 168.9 → 30.1 °C; duty 82.1 kW (70 585 kcal/h); cooling water 30 → 44.2 °C (≈ 5.0 t/h); area 33.9 m²; U 111 W/m²K','ASPEN','Exchanger file HE-101.edr → used for TIC-301, TT-301, QI-301, FT-302 and the K-601 sump 168.9 °C'],
['Jacket','Effective UA 50 kW/K per nitrator, jacket holdup 300 kg, CW 30 °C, valve max 21 kg/s','ESTIMATED','Needs solved duty. NOTE: a jacket on 0.8 m³ (≈ 5 m² × 0.111 kW/m²K ≈ 0.6 kW/K) cannot remove ≈ 480 kW → add internal coil or external cooling loop'],
['Reactors','R-101 54 °C · R-102 52 °C · 0.8 m³ · 1 bar; R-103/104/105 680 L','ASPEN','Block input'],
['Separators','D-101…D-104 split fractions (organic 99.99 %…)','ASPEN','SEP block input'],
['Flash / columns','V-101 125 °C 0.1 bar · K-201 DSTWU 0.1 bar · K-601 51 stages, feed 26, 0.16 bar, D 980 kg/h, RR 8','ASPEN','Block input'],
['Property method','NRTL, components, reaction stoichiometry','ASPEN','Setup'],
['Kinetics','k(o) 0.79 · k(m) 0.12 · k(p) 0.49 · k(DNT) 0.0045 per kg·h at 54 °C; Ea/R 6014 K','ESTIMATED','Tuned to R-1D flow estimate → convert Aspen power-law (A, Ea, orders) to this basis'],
['Heat','Heat of nitration 130 kJ/mol toluene','ESTIMATED','Aspen duty of R-1D / R-2D at 54 / 52 °C'],
['Heat','Cooling UA 50 kW/K, cooling water 30 °C, cp 1.9 kJ/kg·K, density 1600 kg/m³','ESTIMATED','Aspen duty, LMTD, stream properties'],
['Vessels','Holdup of D-101…D-104, V-101, K-201/601 sumps (5 min at 50 %)','ESTIMATED','Aspen Dynamics sizing or vendor data'],
['Valves','Capacity = 2 × design flow (50 % open at design); first-order lag 3 s','ESTIMATED','Valve Cv from Aspen pressure drops'],
['Instruments','Minimum effective dead time max(θ, 0.1τ, 2 s)','ESTIMATED','Sensor and valve specification'],
['Utilities','Heater inlet temperatures, steam, vacuum dynamics (τ 8 s)','ESTIMATED','Utility specification'],
['Setpoints','K-201 base 125 °C','ESTIMATED','Aspen column temperature profile'],
['Alarms / trip','All alarm limits; TAHH-101 trip 70 °C; PSV 3 bar g','ESTIMATED','HAZOP and safety study'],
['Control structure','Which valve controls which variable (cascade jackets, 36 loops)','ESTIMATED','Design decision, review with guide'],
['Process models','K, τ, θ of every loop','FITTED','Bump tests here → re-fit from Aspen Dynamics via MATLAB'],
['Aspen results','Solved T, P, flows, compositions, duties','TO GET','Export .rep / Excel, or read through MATLAB COM later']];
 const cc={ASPEN:'var(--ok)',ESTIMATED:'var(--warn)',FITTED:'var(--sv)','TO GET':'var(--bad)'};
 X(`<div class="card"><b>Parameter register</b><br><small>What comes from your Aspen file, what we estimated, and what must still be taken from Aspen or MATLAB.</small></div><div class="card sc"><table class="xl"><tr><th></th><th>A Group</th><th>B Parameter / value used</th><th>C Status</th><th>D How to confirm</th></tr>${R.map((r,i)=>`<tr class="r"><td>${i+1}</td><td class="l">${r[0]}</td><td class="l">${r[1]}</td><td class="l" style="color:${cc[r[2]]};font-weight:700">${r[2]}</td><td class="l">${r[3]}</td></tr>`).join('')}</table></div>`)}


addEventListener('themechange',()=>{try{rend()}catch(e){}});

TABN.push('Glossary');
function tab8(){const G=[
['Instrument letters (ISA)',[['F','Flow'],['T','Temperature'],['L','Level'],['P','Pressure'],['A','Analysis (composition, pH)'],['Q','Quantity / duty'],['I','Indicator (display only)'],['T (2nd letter)','Transmitter (sensor)'],['C','Controller'],['AH / AL','Alarm high / low'],['AHH','Alarm high-high → trip'],['SV','Safety valve (PSV = pressure safety valve)']]],
['Examples of tags',[['FIC-101','Flow Indicating Controller, loop 101'],['TIC-111','Temperature Indicating Controller (jacket, slave)'],['LIC-103','Level Indicating Controller'],['PIC-201','Pressure Indicating Controller'],['AIC-101','Analysis Indicating Controller (pH)'],['FT-111','Flow Transmitter (indicator only)'],['TAHH-101','Temperature Alarm High-High (trip)'],['QI-301','Quantity (duty) Indicator']]],
['Controller panel (faceplate)',[['PV','Process Variable – the measured value'],['SV','Set Value – the setpoint (also written SP)'],['MV / OP','Manipulated Variable / controller output, % valve opening'],['AUT','Automatic – controller calculates MV'],['MAN','Manual – operator sets MV'],['CAS','Cascade – setpoint comes from a master controller'],['PB','Proportional Band % = 100 / Kc (Yokogawa style)'],['TI / TD','Integral time / derivative time (seconds)'],['NR','Normal (no alarm)'],['HI / LO / HH','High / low / high-high alarm state']]],
['Tuning and identification',[['PID / PI','Proportional-Integral-Derivative / without derivative'],['Kc','Controller gain (OP % per PV unit)'],['Ti, Td','Integral time, derivative time'],['Bump test','Small step in the controller output in manual to record the response'],['FOPDT','First-Order-Plus-Dead-Time model K·e^(−θs)/(τs+1)'],['K','Process gain = ΔPV / ΔOP'],['τ (tau)','Process time constant (how slow)'],['θ (theta)','Dead time (delay before the response starts)'],['θ_eff','Effective dead time max(θ, 0.1τ, 2 s) used for tuning'],['τc','Desired closed-loop time constant (tuning knob)'],['K′','Integrating-process gain (level loops), PV per second per %'],['Ku, Pu','Ultimate gain and ultimate period (oscillation limit)'],['Z–N','Ziegler–Nichols rules'],['Cohen–Coon','Rules corrected for large dead time'],['IMC / Lambda','Internal Model Control tuning'],['SIMC','Skogestad IMC – simple, robust rules (recommended)'],['Tyreus–Luyben','Gentler version of Z–N, very low overshoot'],['Cascade','Master controller sets the setpoint of a faster slave controller'],['Anti-windup','Stops the integral term growing while the output is saturated']]],
['Performance measures',[['IAE','Integral of absolute error'],['ISE','Integral of squared error'],['ITAE','Integral of time-weighted absolute error'],['Overshoot %','How far PV passes the setpoint'],['Rise time','Time from 10 % to 90 % of the step'],['Settling time','Time to stay within ±5 % of the setpoint']]],
['Process and plant terms',[['NT / o-NT / m-NT / p-NT','Nitrotoluene and its ortho / meta / para isomers'],['DNT','Dinitrotoluene (unwanted by-product)'],['Mixed acid','HNO₃ + H₂SO₄ nitrating mixture'],['Spent acid','Used H₂SO₄ recycled to the nitrators'],['CW / CWS / CWR','Cooling water / supply / return'],['Jacket','Cooling shell around the reactor wall'],['Exothermic','Releases heat (nitration ≈ 130 kJ/mol)'],['Runaway','Heat generation exceeds cooling → temperature spiral'],['Trip / ESD','Automatic emergency shutdown action'],['PFD / P&ID','Process flow diagram / piping and instrumentation diagram'],['DCS / HMI','Distributed control system / operator screen'],['HAZOP','Hazard and operability study'],['PSV','Pressure safety valve'],['SIM','Simulation time shown in the top bar']]],
['Aspen and MATLAB',[['Aspen Plus','Steady-state process simulator'],['Aspen Dynamics','Dynamic simulator (needed for real step tests)'],['.bkp / .apwz','Aspen backup (text) / compressed project'],['RCSTR','Aspen block: kinetic stirred-tank reactor'],['SEP','Aspen block: component splitter (used for the phase separators)'],['FLASH2','Aspen block: two-outlet flash'],['DSTWU','Aspen block: shortcut distillation'],['RADFRAC','Aspen block: rigorous distillation column'],['NRTL','Liquid activity-coefficient property model'],['COM / actxserver','Windows automation interface MATLAB uses to drive Aspen'],['tfest / pidtune','MATLAB toolbox functions for model fitting / tuning']]],
['Equipment tags (Aspen block → plant tag)',[['M-101 (B16D)','Mixer for HNO₃ and spent acid'],['R-101 (R-1D)','Nitrator 1, 54 °C, 0.8 m³, jacket'],['R-102 (R-2D)','Nitrator 2, 52 °C, jacket'],['D-101 (F-1D)','Acid / organic separator'],['V-101 (FLASH1)','Acid flash, 125 °C, 0.1 bar'],['R-103 (R-3D)','Water wash'],['D-102 (F-2D)','Separator after water wash'],['R-104 (R-5D)','Na₂CO₃ neutralisation'],['D-103 (F-3D)','Separator after neutralisation'],['R-105 (R-6D)','Final water wash'],['D-104 (F-4D)','Separator after final wash'],['K-201 (K-2)','Toluene recovery column (DSTWU)'],['P-101','Feed pump to K-601'],['K-601','o-Nitrotoluene column (RADFRAC, 51 stages)'],['V-601','Reflux drum of K-601'],['E-201 / E-601','Condensers'],['E-202 / E-602','Reboilers'],['HE-101','K-601 bottoms product cooler']]],
['Stream names',[['01-HNO3','98 % nitric acid feed'],['02-SPENT','Spent sulphuric acid (80 %)'],['03-TOL','Toluene feed'],['04-H2SO4','98 % sulphuric acid feed'],['B16S','Mixed acid from M-101'],['05-R1 / 06-R2','Outlets of R-101 / R-102'],['07-SEP1','Organic phase from D-101 to washing'],['WAT-ACID','Acid phase to the flash V-101'],['REC-ACID / WATER-VA','Recovered acid / water vapour from V-101'],['09-WATER','Wash water to R-103'],['08-R3','R-103 outlet'],['010-SEP2','Organic from D-102'],['NA2CO3','Sodium carbonate solution'],['WATER1 / WATER2','Wash waters to R-104 / R-105'],['011-R4 / 012-R5','Outlets of R-104 / R-105'],['012-SEP3 / 013-SEP4','Organic from D-103 / D-104'],['WAT-02 / WASTE2 / WASTE3','Aqueous waste from D-102 / D-103 / D-104'],['014-K2T','Recovered toluene recycle to R-102'],['015-K2B','K-201 bottoms (nitrotoluenes)'],['016-P1','Feed to K-601'],['017-K6T','o-Nitrotoluene distillate'],['018-K6B','m/p-NT and DNT bottoms product']]]];
 const tags=ALL.map(c=>`<tr class="r"><td>${c.tag}</td><td class="l">${c.desc}</td><td>${c.unit||''}</td><td>${c.kc!==undefined?(+c.sp0).toFixed(c.dec):'–'}</td><td>${c.lo} … ${c.hi}${c.hh?' (HH '+c.hh+')':''}</td></tr>`).join('');
 X(`<div class="card"><b>Glossary – vocabulary of this plant</b><br><small>Every short form used on the graphics, in the tuning workbench and in the report.</small></div>`+
  G.map(g=>`<div class="card sc"><b>${g[0]}</b><table class="xl" style="margin-top:6px"><tr><th style="width:230px">Short form</th><th>Meaning</th></tr>${g[1].map(r=>`<tr class="r"><td class="l mono">${r[0]}</td><td class="l">${r[1]}</td></tr>`).join('')}</table></div>`).join('')+
  `<div class="card sc"><b>All instrument and controller tags (${ALL.length})</b><table class="xl" style="margin-top:6px"><tr><th>Tag</th><th>Description</th><th>Unit</th><th>Setpoint</th><th>Alarm range</th></tr>${tags}</table></div>`)}
