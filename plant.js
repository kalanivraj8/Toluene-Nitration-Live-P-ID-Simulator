
const $=i=>document.getElementById(i),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),NS='http://www.w3.org/2000/svg';
const C={},I={},ALL=[];
// controller: tag,desc,unit,sp,kc,ti,dir,span,lo,hi,bx,by,vx,vy,dec
function K(tag,desc,unit,sp,kc,ti,dir,span,lo,hi,bx,by,vx,vy,dec=1,o={}){const c={tag,desc,unit,sp,sp0:sp,kc,ti,dir,span,lo,hi,bx,by,vx,vy,dec,op:50,auto:true,pv:sp,ep:0,...o};C[tag]=c;ALL.push(c)}
function N(tag,desc,unit,lo,hi,bx,by,dec=1,o={}){const c={tag,desc,unit,lo,hi,bx,by,dec,pv:0,...o};I[tag]=c;ALL.push(c)}
// ---- feed & reactor loops
K('FIC-101','03-TOL toluene feed','kg/h',1300,.5,10,1,2600,1000,1600,235,150,280,150,0);
K('FIC-103','04-H2SO4 (98%) feed','kg/h',1900,.5,10,1,3800,1500,2300,365,150,320,150,0);
K('FIC-102','01-HNO3 (98%) feed','kg/h',1100,.5,10,1,2200,850,1350,55,255,55,285,0);
K('FIC-104','02-SPENT acid feed (80% H2SO4)','kg/h',1350,.5,10,1,2700,1050,1650,55,350,55,320,0);
K('TIC-101','R-101 temperature (master → jacket SP)','°C',54,3,150,-1,100,48,60,255,400,undefined,undefined,1,{hh:65});
K('TIC-111','R-101 jacket temperature (slave → CW valve)','°C',42.5,4,20,-1,100,30,56,350,428,300,400,1,{cas:true});
K('TIC-102','R-102 temperature (master → jacket SP)','°C',52,3,150,-1,100,46,58,405,385,undefined,undefined,1);
K('TIC-112','R-102 jacket temperature (slave → CW valve)','°C',50,4,20,-1,100,30,58,415,432,465,400,1,{cas:true});
K('LIC-101','R-101 level','%',50,2,300,-1,100,25,75,390,355,390,310,1);
K('LIC-102','R-102 level','%',50,2,300,-1,100,25,75,557,258,557,300,1);
// ---- generic temperature loops: tag,desc,sp,Tin,tau,bx,by,vx,vy
const TH=[['TIC-103','V-101 flash temp (steam, 125 °C)',125,70,60,590,498,590,540],['TIC-104','R-103 wash temp',52,40,60,800,400,840,400],['TIC-105','R-104 neutraliser temp',56,45,60,1050,800,1085,800],['TIC-106','R-105 wash temp',52,45,60,690,800,725,800],['TIC-201','K-201 base temp (assumed SP)',125,60,90,545,850,500,850],['TIC-601','K-601 sump temperature (Aspen HE-101 inlet 168.9 °C)',168.9,70,90,20,845,60,845]];
TH.forEach(t=>K(t[0],t[1],'°C',t[2],1.2,90,1,t[2]*1.3,t[2]-8,t[2]+8,t[5],t[6],t[7],t[8],1,{Tin:t[3],tau:t[4],T:t[2]}));
// ---- generic level loops: tag,desc,nom,tau,bx,by,vx,vy
const LV=[['LIC-103','D-101 acid/organic interface',4300,300,620,400,660,400],['LIC-104','V-101 sump (REC-ACID)',3900,300,700,590,660,590],['LIC-105','R-103 level',2400,300,905,258,905,300],['LIC-106','D-102 interface',2400,300,1030,365,990,365],['LIC-107','R-104 level',2370,300,1025,678,1025,720],['LIC-108','D-103 interface',2370,300,970,790,930,790],['LIC-109','R-105 level',2300,300,672,678,672,720],['LIC-110','D-104 interface',2300,300,630,790,590,790],['LIC-201','K-201 base level',1780,300,390,905,390,870],['LIC-601','K-601 sump level',800,300,170,880,130,880]];
LV.forEach(t=>K(t[0],t[1],'%',50,2,300,-1,100,20,80,t[4],t[5],t[6],t[7],1,{nom:t[2],tau:t[3],L:50}));
K('LIC-602','V-601 reflux drum (manip. distillate)','%',50,2,300,-1,100,20,80,20,480,60,480,1,{nom:8820,tau:200,L:50});
// ---- pressure
K('PIC-101','V-101 flash pressure (vac)','bar',.1,1.5,20,-1,.2,.06,.14,745,440,745,480,3,{P0:.1,P:.1});
K('PIC-201','K-201 top pressure (vac)','bar',.1,1.5,20,-1,.2,.06,.14,485,550,485,590,3,{P0:.1,P:.1});
K('PIC-601','K-601 top pressure (vac)','bar',.16,1.5,20,-1,.32,.1,.22,165,470,125,470,3,{P0:.16,P:.16});
// ---- wash water / chemicals / reflux
K('FIC-105','09-WATER wash (assumed 600)','kg/h',600,.5,10,1,1200,450,750,880,150,840,150,0);
K('FIC-107','WATER1 to R-104','kg/h',450,.5,10,1,900,330,570,1170,780,1170,740,0);
K('FIC-108','WATER2 to R-105','kg/h',500,.5,10,1,1000,380,620,780,640,740,640,0);
K('FIC-602','K-601 reflux (RR=8 × D)','kg/h',7840,.5,10,1,15680,6500,9000,240,580,200,580,0);
K('AIC-101','R-104 pH → Na2CO3 valve','pH',8,1.5,60,1,14,6.5,9.5,1170,660,1170,700,2);
// ---- indicators
N('FT-106','NA2CO3 soln flow','kg/h',60,180,1210,672,0);
N('PT-101','R-101 pressure','bar',.9,1.3,235,215,3);N('TT-103','Cooling-water supply temperature','°C',25,35,205,440,1);N('FT-111','R-101 jacket CW flow','t/h',15,60,255,455,1);N('FT-112','R-102 jacket CW flow','t/h',0,60,520,405,1);
K('TIC-301','HE-101 cooling-water outlet temperature (Aspen 44.2 °C)','°C',44.2,2,40,-1,100,38,50,115,950,160,945,1,{T:44.2});N('FT-302','HE-101 cooling-water flow (Aspen 5.0 t/h)','t/h',2,8,240,945,1);N('TT-301','018-K6B outlet of HE-101 (Aspen 30.1 °C)','°C',20,45,270,880,1);N('QI-301','HE-101 duty (Aspen 82.1 kW)','kW',50,110,205,962,1);
N('AIT-102','R-102 toluene (wt%)','%',0,6,557,345,2);N('AIT-201','K-201 bottoms toluene','ppm',0,100,350,780,1);
N('FT-201','014-K2T toluene recycle','kg/h',0,300,400,500,0);N('FT-301','016-P1 to K-601 feed','kg/h',1200,2400,270,830,0);
N('FT-601','017-K6T distillate','kg/h',700,1300,95,455,0);N('AIT-601','017-K6T o-NT purity','wt%',90,100,20,410,2);
N('TAHH-101','R-101 high-high temp trip','°C',0,65,365,262,1);N('LT-101','V-101 vapour rate','kg/h',0,600,730,430,0);
N('PSV-101','R-101 relief (set 3 bar g)','—',0,1,300,222,0,{txt:'PSV'});
// ---------- PLANT STATE
const NOM={tol:1300,hn:1100,sa:1900,sp:1350};let S,R1,R2;
function mkR(T,Tj){return{T,Tj,fcw:10,m:{tol:20,hn:40,on:226,mn:35,pn:142,dnt:12,ac:805}}}
function init(){S={t:0,q:{tol:1300,hn:1100,sa:1900,sp:1350,w:600,h1:450,h2:500,r:7840},rec:0,org:{on:1000,mn:160,pn:630,dnt:54},he:{Tc:44.2,Th:30.1,Q:82,fc:1.385},cw:false,tolMul:1,feedDT:0,trip:false,ph:8,hist:{},na:120,V:8820};
R1=mkR(54,42.5);R2=mkR(52,50);S.rec=20;
ALL.forEach(c=>{if(c.sp0!==undefined){c.sp=c.sp0;c.op=50;c.auto=true;c.ep=0}c.hist=[]})}
const sum=m=>Object.values(m).reduce((a,b)=>a+b,0);
function rstep(r,inf,Tin,out,op,dt,Tcw){
 const M=sum(r.m),m=r.m,h=dt/3600,A=Math.exp(6014*(1/327.15-1/(r.T+273.15)))*1280/Math.max(M,300);
 const ro=.79*A*m.tol*m.hn,rm=.122*A*m.tol*m.hn,rp=.49*A*m.tol*m.hn,r4=.0045*A*m.on*m.hn,rt=ro+rm+rp,f=out/M;
 const d={tol:inf.tol-f*m.tol-rt,hn:inf.hn-f*m.hn-.684*rt-.4595*r4,on:inf.on-f*m.on+1.4884*ro-r4,mn:inf.mn-f*m.mn+1.4884*rm,pn:inf.pn-f*m.pn+1.4884*rp,dnt:inf.dnt-f*m.dnt+1.328*r4,ac:inf.ac-f*m.ac+.1956*rt+.1313*r4};
 for(const k in d)m[k]=Math.max(0,m[k]+d[k]*h);
 const Q=(rt/92.14+r4/137.14)*130000/3600,Qf=sum(inf)/3600*1.9*(Tin-r.T),Qc=50*(r.T-r.Tj);
 r.fcw=(S.cw&&r===R1)?0:op/100*21;r.Tj+=dt*(r.fcw*4.18*(Tcw-r.Tj)+Qc)/(300*4.18);
 r.T+= (Q+Qf-Qc)/(M*1.9)*dt;r.T=cl(r.T,5,140);
 const o={};for(const k in m)o[k]=f*m[k];return o}
function pid(c,dt){if(!c.auto)return;const e=c.dir*(c.sp-c.pv)/c.span*100;c.op=cl(c.op+c.kc*((e-c.ep)+e*dt/c.ti),0,100);c.ep=e}
function step(dt){
 const q=S.q,lag=(x,t,u)=>x+(t-x)*Math.min(1,dt/u);
 if(R1.T>70)S.trip=true;
 const z=S.trip?0:1;
 q.tol=lag(q.tol,(z*C['FIC-101'].op)/100*2*NOM.tol*S.tolMul,3);q.hn=lag(q.hn,z*C['FIC-102'].op/100*2*NOM.hn,3);
 q.sa=lag(q.sa,C['FIC-103'].op/100*2*NOM.sa,3);q.sp=lag(q.sp,C['FIC-104'].op/100*2*NOM.sp,3);
 q.w=lag(q.w,C['FIC-105'].op/100*1200,3);q.h1=lag(q.h1,C['FIC-107'].op/100*900,3);q.h2=lag(q.h2,C['FIC-108'].op/100*1000,3);q.r=lag(q.r,C['FIC-602'].op/100*15680,3);
 const na=C['AIC-101'].op/100*240;S.na=lag(S.na,na,3);
 const Tin=25+S.feedDT;
 const in1={tol:q.tol,hn:q.hn*.98,on:0,mn:0,pn:0,dnt:0,ac:q.hn*.02+q.sa+q.sp};
 const o1=rstep(R1,in1,Tin,C['LIC-101'].op*113,C['TIC-111'].op,dt,30);
 const in2={...o1};in2.tol+=S.rec;
 const o2=rstep(R2,in2,R1.T,C['LIC-102'].op*113,C['TIC-112'].op,dt,30);
 const out2=sum(o2),pf=Math.max(.05,out2/5650);
 S.rec=lag(S.rec,o2.tol*.9999,300);
 for(const k of['on','mn','pn','dnt'])S.org[k]=lag(S.org[k],o2[k],300);
 const nt=sum(S.org),aq=(o2.ac+o2.hn);
 // controllers: PV update
 const pv=(t,v)=>{C[t].pv=v};
 pv('FIC-101',q.tol);pv('FIC-102',q.hn);pv('FIC-103',q.sa);pv('FIC-104',q.sp);pv('FIC-105',q.w);pv('FIC-107',q.h1);pv('FIC-108',q.h2);pv('FIC-602',q.r);
 pv('TIC-101',R1.T);pv('TIC-102',R2.T);pv('TIC-111',R1.Tj);pv('TIC-112',R2.Tj);
 pv('LIC-101',sum(R1.m)/2560*100);pv('LIC-102',sum(R2.m)/2560*100);
 TH.forEach(t=>{const c=C[t[0]],G=2*(c.sp0-c.Tin);c.T=lag(c.T,c.Tin+(S.feedDT*.3)+G*c.op/100,c.tau);c.pv=c.T});
 LV.forEach(t=>{const c=C[t[0]];c.L=cl(c.L+50*(c.nom*pf-c.op/100*2*c.nom)/(c.nom*c.tau)*dt,0,100);c.pv=c.L});
 {const c=C['LIC-602'],V=8820*C['TIC-601'].op/50,D=c.op/100*1960;S.D=D;c.L=cl(c.L+50*(V-q.r-D)/(8820*c.tau)*dt,0,100);c.pv=c.L}
 [['PIC-101',.1],['PIC-201',.1],['PIC-601',.16]].forEach(([t,p0])=>{const c=C[t];c.P=lag(c.P,p0*(1+(50-c.op)/50*.8)*(1+.5*(pf-1)),8);c.pv=c.P});
 S.ph=lag(S.ph,8+4*(S.na/(120*Math.max(.3,pf))-1),20);C['AIC-101'].pv=cl(S.ph,0,14);
 {const fc=C['TIC-301'].op/100*2.77,Cc=Math.max(fc*4.18,.05),Ch=Math.max(.05,.591*C['LIC-601'].op/50),Th=C['TIC-601'].pv,Cm=Math.min(Cc,Ch),Cx=Math.max(Cc,Ch),NTU=3.76/Cm,Cr=Cm/Cx,e=Cr>.999?NTU/(1+NTU):(1-Math.exp(-NTU*(1-Cr)))/(1-Cr*Math.exp(-NTU*(1-Cr))),Q=e*Cm*(Th-30),h=S.he;h.Tc=lag(h.Tc,30+Q/Cc,15);h.Th=lag(h.Th,Th-Q/Ch,15);h.Q=Q;h.fc=fc;C['TIC-301'].pv=h.Tc;C['TIC-301'].T=h.Tc}
 [['TIC-111','TIC-101'],['TIC-112','TIC-102']].forEach(([s,m])=>{if(C[s].cas&&C[s].auto)C[s].sp=60-.35*C[m].op});
 ALL.forEach(c=>{if(c.kc)pid(c,dt)});
 // indicators
 const D=S.D||980,RR=q.r/Math.max(D,50),ont=S.org.on,pur=(Math.min(D,ont)*.9999)/Math.max(D,50)*(1-Math.exp(-.5*RR))*100;
 I['FT-106'].pv=S.na;I['PT-101'].pv=1+.02*(R1.T-54)/6+.01*(sum(R1.m)/1280);I['TT-103'].pv=30;I['FT-111'].pv=R1.fcw*3.6;I['FT-112'].pv=R2.fcw*3.6;I['FT-302'].pv=S.he.fc*3.6;I['TT-301'].pv=S.he.Th;I['QI-301'].pv=S.he.Q;
 I['AIT-102'].pv=o2.tol/out2*100;I['AIT-201'].pv=40+(C['PIC-201'].pv-.1)*2000+(C['TIC-201'].pv-125)*3;
 I['FT-201'].pv=S.rec;I['FT-301'].pv=nt;I['FT-601'].pv=D;I['AIT-601'].pv=cl(pur,0,99.99);I['TAHH-101'].pv=R1.T;I['LT-101'].pv=aq*.11*(1+(C['TIC-103'].pv-125)*.04);I['PSV-101'].pv=R1.T>85?1:0;
 S.t+=dt}

const alarm=c=>{if(c.hh&&c.pv>c.hh)return'HH';if(c.pv>c.hi)return'HI';if(c.pv<c.lo)return'LO';return''};
const modeOf=c=>!c.auto?'MAN':c.cas?'CAS':'AUT';
const SNAPF=['op','auto','ep','sp','kc','ti','dir','pv','T','L','P','cas'];
function snap(){return{S:structuredClone(S),R1:structuredClone(R1),R2:structuredClone(R2),c:ALL.map(c=>{const o={};for(const k of SNAPF)if(c[k]!==undefined)o[k]=c[k];return o})}}
function rest(z){S=structuredClone(z.S);R1=structuredClone(z.R1);R2=structuredClone(z.R2);ALL.forEach((c,i)=>Object.assign(c,z.c[i]))}
const SIM={run:true,spd:10};
function persist(){try{const z=snap();sessionStorage.setItem('u100',JSON.stringify(z));sessionStorage.setItem('u100s',JSON.stringify(SIM))}catch(e){}}
function restore(){try{const z=JSON.parse(sessionStorage.getItem('u100'));if(z&&z.c&&z.c.length==ALL.length&&z.R1&&z.R1.Tj!==undefined){rest(z);Object.assign(SIM,JSON.parse(sessionStorage.getItem('u100s')||'{}'));return true}}catch(e){}return false}
function startSim(onTick){init();restore();
 setInterval(()=>{if(SIM.run){const adv=SIM.spd*.1,n=Math.ceil(adv/.5);for(let i=0;i<n;i++)step(adv/n);
   if(Math.floor(S.t/2)!=S.hk){S.hk=Math.floor(S.t/2);ALL.forEach(c=>{c.hist.push([c.pv,c.sp!==undefined?c.sp:c.pv]);if(c.hist.length>240)c.hist.shift()})}}
  banner();if(onTick)onTick()},100);
 setInterval(persist,1000);addEventListener('pagehide',persist);bindSim()}
function banner(){const b=document.getElementById('abn');if(!b)return;let n=0,hh=0;ALL.forEach(c=>{const a=alarm(c);if(a)n++;if(a=='HH')hh++});b.textContent='ALM '+n+(S.trip?' · TRIP':'');b.className=n||S.trip?(hh||S.trip?'bl':'am'):'';const k=document.getElementById('clk');if(k)k.textContent='SIM '+Math.floor(S.t/3600)+'h '+String(Math.floor(S.t/60)%60).padStart(2,'0')+'m'}
function bindSim(){const g=i=>document.getElementById(i);if(!g('bRun'))return;
 g('bRun').onclick=e=>{SIM.run=!SIM.run;e.target.textContent=SIM.run?'Pause':'Run';e.target.classList.toggle('on',SIM.run)};
 g('bSpd').value=SIM.spd;g('bSpd').onchange=e=>SIM.spd=+e.target.value;g('bRun').textContent=SIM.run?'Pause':'Run';
 const tg=(id,get,set)=>{g(id).classList.toggle('on',!!get());g(id).onclick=e=>{set(!get());e.target.classList.toggle('on',!!get())}};
 tg('d1',()=>S.cw,v=>S.cw=v);tg('d2',()=>S.tolMul>1,v=>S.tolMul=v?1.25:1);tg('d3',()=>S.feedDT>0,v=>S.feedDT=v?15:0);
 g('bTr').onclick=()=>{if(R1.T<65)S.trip=false};
 g('bRs').onclick=()=>{try{sessionStorage.removeItem('u100')}catch(e){};init();['d1','d2','d3'].forEach(i=>g(i).classList.remove('on'))}}
