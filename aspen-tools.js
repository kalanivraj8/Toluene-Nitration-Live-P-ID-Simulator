/* Aspen backup (.bkp) reader + rule-based controller proposal. Pure functions (no DOM). */
function parseAspen(text){
 let t=text.replace(/\r/g,'').replace(/\\/g,' ').replace(/\n/g,' ').replace(/\s+/g,' ');
 t=t.replace(/"SS-FLOWEMBED" SSXML = \(.*?<\/tffString>" \)/g,'');
 const num=v=>v===undefined?undefined:parseFloat(v);
 const m={method:(t.match(/Property Method: ([A-Z0-9\-]+)/)||[])[1]||'',comps:[],blocks:[],streams:{}};
 const cs=t.match(/COMPONENTS CID = .*?(?= \? )/);if(cs)for(const x of cs[0].matchAll(/CID = "?([^"\s]+)"? ANAME/g))if(!m.comps.includes(x[1]))m.comps.push(x[1]);
 const ids=s=>{const o=[];for(const x of s.matchAll(/"([^"]+)"|(\S+)/g)){const v=x[1]||x[2];if(!/^[A-Z]\d*-\d+$/.test(v))o.push(v)}return o};
 for(const x of t.matchAll(/BLOCK BLKID = "?([^"\s]+)"? BLKTYPE = "?([^"\s]+)"?(?: MDLTYPE = "?[^"\s]*"?)? IN = \(([^)]*)\)(?: OUT = \(([^)]*)\))?/g))
  m.blocks.push({id:x[1],type:x[2],in:ids(x[3]||''),out:ids(x[4]||''),spec:{}});
 // block specifications
 const secs=t.split(/(?=\? BLOCK )/);const KEYS={RCSTR:['VOL','TEMP','PRES'],FLASH2:['TEMP','PRES'],RADFRAC:['NSTAGE','FEED-STAGE','RR','PRES1','MASS-D','MOLE-D','D:F'],DSTWU:['RR','PTOP','PBOT'],PUMP:['PRES'],MIXER:['PRES'],HEATER:['TEMP','PRES','DUTY'],COOLER:['TEMP','PRES','DUTY'],HEATX:['AREA','U','TEMP'],COMPR:['PRES','PRATIO'],SEP:[],DECANTER:['TEMP','PRES']};
 for(const s of secs){const h=s.match(/^\? BLOCK (\S+) "?([^"\s?]+)"? \?/);if(!h)continue;const b=m.blocks.find(q=>q.id==h[2]);if(!b)continue;
  for(const k of (KEYS[b.type]||[])){const r=s.slice(0,4000).match(new RegExp('\\b'+k.replace(':',':')+' = (-?[\\d.]+)'));if(r)b.spec[k]=num(r[1])}}
 // feed stream specifications
 for(const s of t.split(/(?=\? STREAM MATERIAL )/)){const h=s.match(/^\? STREAM MATERIAL "?([^"\s?]+)"? \?/);if(!h)continue;
  const g=k=>{const r=s.slice(0,900).match(new RegExp('\\b'+k+' = (-?[\\d.]+)'));return r?num(r[1]):undefined};
  m.streams[h[1]]={T:g('TEMP'),P:g('PRES'),flow:g('TOTFLOW')}}
 const outs=new Set(m.blocks.flatMap(b=>b.out)),ins=new Set(m.blocks.flatMap(b=>b.in));
 m.feeds=[...ins].filter(s=>!outs.has(s));m.products=[...outs].filter(s=>!ins.has(s));
 return m}
function proposeControl(m){const L=[],I=[],cnt={F:100,T:100,L:100,P:100,A:100};
 const tag=(p)=>p+'-'+(++cnt[p[0]]);const S=s=>'\\Data\\Streams\\'+s,B=b=>'\\Data\\Blocks\\'+b;
 const add=(p,block,service,pv,unit,sp,mv,action,lo,hi,desc,pvp,mvp)=>L.push({tag:tag(p),block,service,pv,unit,sp,mv,action,lo,hi,desc,pvPath:pvp||'',mvPath:mvp||''});
 const ind=(p,block,service,unit,lo,hi,desc)=>I.push({tag:tag(p),block,service,unit,lo,hi,desc});
 const fl=(v,k)=>v===undefined?'':+(v*k).toPrecision(4);
 m.feeds.forEach(f=>{const sp=(m.streams[f]||{}).flow;const dn=m.blocks.find(b=>b.in.includes(f));
  add('FIC',f,'Feed '+f,'Mass flow','kg/h',sp===undefined?'':sp,'Feed control valve','Reverse (PV↑ → OP↓)',fl(sp,.8),fl(sp,1.2),
   `Holds feed ${f} at its design flow${sp!==undefined?' ('+sp+' kg/h)':''} so every downstream unit${dn?' ('+dn.id+')':''} sees a steady load. Setpoint can later be ratioed to other feeds.`,S(f)+'\\Input\\TOTFLOW\\MIXED',S(f)+'\\Input\\TOTFLOW\\MIXED')});
 m.blocks.forEach(b=>{const o=b.out[0]||'outlet',sp=b.spec,T=sp.TEMP,P=sp.PRES;
  const level=(what,lo,hi)=>add('LIC',b.id,b.id+' '+what,'Level','%',50,'Outlet / drain valve','Direct (PV↑ → OP↑)',lo||20,hi||80,`Keeps ${what} of ${b.id} at 50 % by manipulating the outflow (${o}); prevents flooding and dry-out and smooths flow to the next unit.`,B(b.id)+'\\Output\\B_VOL','');
  if(b.type=='RCSTR'){
   add('TIC',b.id,b.id+' temperature (master)','Reactor temperature','°C',T===undefined?'':T,'Setpoint of the jacket controller (cascade)','Direct (PV↑ → OP↑ = colder jacket)',T===undefined?'':T-5,T===undefined?'':T+5,`Keeps the reactor of ${b.id} at ${T!==undefined?T+' °C':'its design temperature'}. The reaction heat is removed through a cooling jacket; the master moves the jacket setpoint so heat removal follows the heat of reaction.`,B(b.id)+'\\Output\\B_TEMP',B(b.id)+'\\Input\\TEMP');
   add('TIC',b.id,b.id+' jacket temperature (slave, CAS)','Jacket coolant temperature','°C',T===undefined?'':Math.round(T-10),'Cooling-water valve','Direct (PV↑ → OP↑)','', '',`Fast inner loop that holds the jacket temperature set by the master and rejects cooling-water disturbances before they reach the reactor. Tune it first, then the master.`,'',B(b.id)+'\\Output\\QCALC');
   level('liquid level');ind('PT',b.id,b.id+' pressure','bar',P===undefined?'':P*.9,P===undefined?'':P*1.3,'Indicator with high alarm; connect to a relief valve (PSV) if the unit can over-pressurise.');
   ind('TAHH',b.id,b.id+' high-high temperature trip','°C','',T===undefined?'':T+15,'Independent safety trip. Closes the reactive feeds if the temperature exceeds the limit (important for exothermic reactions such as nitration).')}
  else if(b.type=='FLASH2'||b.type=='DECANTER'||b.type=='SEP'||b.type=='FSPLIT'){
   if(T!==undefined)add('TIC',b.id,b.id+' temperature','Vessel temperature','°C',T,'Heating / cooling utility valve','Reverse (PV↑ → OP↓)',T-8,T+8,`Holds ${b.id} at its separation temperature (${T} °C) with the heating or cooling utility.`,B(b.id)+'\\Output\\B_TEMP',B(b.id)+'\\Input\\TEMP');
   if(P!==undefined)add('PIC',b.id,b.id+' pressure','Vessel pressure','bar',P,'Vent / vacuum valve','Direct (PV↑ → OP↑)',+(P*.7).toPrecision(3),+(P*1.3).toPrecision(3),`Holds ${b.id} at ${P} bar. Pressure sets the vapour–liquid split, so it is controlled before temperature.`,B(b.id)+'\\Output\\B_PRES',B(b.id)+'\\Input\\PRES');
   level(b.type=='SEP'||b.type=='DECANTER'?'interface / level':'liquid level')}
  else if(b.type=='RADFRAC'||b.type=='DSTWU'||b.type=='DISTL'){
   add('PIC',b.id,b.id+' top pressure','Column top pressure','bar',sp.PRES1??sp.PTOP??'','Condenser vent / vacuum valve','Direct (PV↑ → OP↑)','','',`Holds the column pressure so the temperature profile and separation stay fixed.`,B(b.id)+'\\Output\\TOP_PRES',B(b.id)+'\\Input\\PRES1');
   add('FIC',b.id,b.id+' reflux','Reflux mass flow','kg/h','','Reflux valve','Reverse (PV↑ → OP↓)','','',`Sets the reflux ratio${sp.RR!==undefined?' ('+sp.RR+')':''}; reflux flow is the main handle for top-product purity.`,B(b.id)+'\\Output\\RR',B(b.id)+'\\Input\\BASIS_RR');
   add('TIC',b.id,b.id+' sump / stage temperature','Temperature (composition inference)','°C','','Reboiler steam valve','Reverse (PV↑ → OP↓)','','',`Reboiler duty is controlled from a temperature that tracks composition; cheaper and faster than an analyser.`,B(b.id)+'\\Output\\BOTTOM_TEMP',B(b.id)+'\\Output\\REB_DUTY');
   level('sump level');level('reflux-drum level');
   add('AIC',b.id,b.id+' distillate purity','Composition','wt %','','Setpoint of reflux or temperature loop (cascade)','Reverse (PV↑ → OP↓)','','',`Optional slow analyser loop (gas chromatograph) that trims the temperature setpoint to hold product quality.`,'','')}
  else if(b.type=='PUMP'){ind('PT',b.id,b.id+' discharge pressure','bar',P===undefined?'':P*.8,P===undefined?'':P*1.2,'Indicator with low-pressure alarm; add a minimum-flow line if the downstream flow can go to zero.')}
  else if(['HEATER','COOLER','HEATX'].includes(b.type)){
   add('TIC',b.id,b.id+' outlet temperature','Process outlet temperature','°C',T===undefined?'':T,'Utility (steam / cooling-water) valve',b.type=='HEATER'?'Reverse (PV↑ → OP↓)':'Direct (PV↑ → OP↑)',T===undefined?'':T-5,T===undefined?'':T+5,`Holds the outlet temperature of ${b.id} by changing the utility flow.`,B(b.id)+'\\Output\\B_TEMP',B(b.id)+'\\Input\\TEMP')}
  else if(b.type=='MIXER'&&b.in.length>1){ind('FT',b.id,b.id+' mixed outlet flow','kg/h','','','Indicator. Add a ratio controller (FFC) on the inlet streams if their ratio matters (acid : organic).')}
  else if(b.type=='COMPR'){add('PIC',b.id,b.id+' discharge pressure','Discharge pressure','bar',P===undefined?'':P,'Speed / recycle valve','Direct (PV↑ → OP↑)','','',`Holds the delivery pressure; add an anti-surge loop on the recycle.`,'','')}
  else ind('FT',b.id,b.id+' ('+b.type+')','','','','No rule for this block type: review manually.')});
 return{loops:L,indicators:I}}
function toCSV(rows){return rows.map(r=>r.map(v=>{v=String(v??'');return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')).join('\n')}
function loopsMarkdown(c){return '| Tag | Service | PV | SV | Manipulated variable | Action | Description |\n|---|---|---|---|---|---|---|\n'+c.loops.map(l=>`| ${l.tag} | ${l.service} | ${l.pv} (${l.unit}) | ${l.sp} | ${l.mv} | ${l.action} | ${l.desc} |`).join('\n')}
function matlabConfig(m,c){const q=s=>"'"+String(s).replace(/'/g,"''")+"'";
 return `function loops = config_loops()\n% Generated by the Aspen Import page. VERIFY every Aspen path in Variable Explorer before use.\n% Fields: tag, desc, unit, mv (variable to step), pv (variable to read), step (size of the bump)\nloops = struct('tag',{},'desc',{},'unit',{},'mv',{},'pv',{},'step',{});\n`+
 c.loops.map(l=>`loops(end+1) = struct('tag',${q(l.tag)},'desc',${q(l.service)},'unit',${q(l.unit)},'mv',${q(l.mvPath)},'pv',${q(l.pvPath)},'step',${l.sp!==''&&!isNaN(l.sp)?+(Math.abs(l.sp)*0.05||1).toPrecision(3):1});`).join('\n')+'\nend\n'}
if(typeof module!=='undefined')module.exports={parseAspen,proposeControl,toCSV,loopsMarkdown,matlabConfig};
