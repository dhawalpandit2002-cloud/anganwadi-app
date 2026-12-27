'use strict';
/* ---------- rules (HCM circular dt. 23/11/2026, effective 1/12/2026) ---------- */
const ITEMS = [['wheat','ઘઉં'],['rice','ચોખા'],['mug','મગ'],['chana','ચણા'],['tuver','તુવેર'],['chanalot','ચણાલોટ'],['oil','તેલ'],['shak','શાક'],['tal','તલ'],['gol','ગોળ']];
const P4 = [['tuver','દાળ (તુવેર દાળ)'],['rice','ચોખા'],['wheat','ઘઉં'],['oil','તેલ'],['chana','ચણા'],['mug','મગ'],['chanalot','ચણા દાળનો લોટ']];
const SLABS = [['rice','ચોખા',[30,50]],['oil','તેલ',[5,7,8]],['tuver','તુવેર દાળ',[15,20]],['chana','ચણા',[10,15,20]],['chanalot','ચણાલોટ',[10,30]],['wheat','ઘઉં',[30,50]],['mug','મગ',[10,15]]];
const MENU = { // grams per child: m = morning, n = noon
  1:{m:{wheat:30,oil:5,shak:10,tal:6},n:{rice:50,mug:10,tuver:15,shak:20,oil:7},mt:'વેજીટેબલ મુઠીયા અને ફળ',nt:'મિક્સ દાળ, ભાત, શાક'},
  2:{m:{chanalot:30,oil:5,tal:7},n:{wheat:50,tuver:20,shak:10,oil:5,gol:5},mt:'બેસનના ચિલ્લા',nt:'વેજીટેબલ દાળ ઢોકળી'},
  3:{m:{wheat:30,mug:10,oil:5,tal:5,gol:10},n:{rice:50,chana:20,shak:10,oil:7},mt:'મીઠા પુડલા / કંસાર / મગ મસાલા',nt:'વેજીટેબલ ચણા પુલાવ'},
  4:{m:{rice:30,chanalot:10,oil:5,tal:7},n:{wheat:50,mug:15,shak:20,oil:7},mt:'વેજીટેબલ ઢોકળા / હાંડવો અને ફળ',nt:'લચકા મગ અને આલુ-પરાઠા'},
  5:{m:{wheat:30,chana:10,oil:5,shak:5,tal:5},n:{rice:50,tuver:20,shak:10,oil:7},mt:'પરાઠા અને ગ્રેવીવાળા ચણા',nt:'વેજીટેબલ ખીચડી'},
  6:{m:{wheat:30,mug:10,oil:5,tal:7,gol:10},n:{wheat:50,chana:15,shak:15,oil:8},mt:'મગ મસાલા અને સુખડી',nt:'દૂધી-ભાજીના થેપલા અને ગ્રેવીવાળા ચણા'}
};
const RATE = {fruit:6.25,spiceM:.88,spiceN:1.31,tal:.91,pulseM:1.17,pulseN:2.23};
const MONTHS = ['જાન્યુઆરી','ફેબ્રુઆરી','માર્ચ','એપ્રિલ','મે','જૂન','જુલાઈ','ઓગસ્ટ','સપ્ટેમ્બર','ઓક્ટોબર','નવેમ્બર','ડિસેમ્બર'];
const DAYS = ['રવિ','સોમ','મંગળ','બુધ','ગુરુ','શુક્ર','શનિ'];
const NUM = ',એક,બે,ત્રણ,ચાર,પાંચ,છ,સાત,આઠ,નવ,દસ,અગિયાર,બાર,તેર,ચૌદ,પંદર,સોળ,સત્તર,અઢાર,ઓગણીસ,વીસ,એકવીસ,બાવીસ,તેવીસ,ચોવીસ,પચ્ચીસ,છવ્વીસ,સત્તાવીસ,અઠ્ઠાવીસ,ઓગણત્રીસ,ત્રીસ,એકત્રીસ,બત્રીસ,તેત્રીસ,ચોત્રીસ,પાંત્રીસ,છત્રીસ,સાડત્રીસ,આડત્રીસ,ઓગણચાલીસ,ચાલીસ,એકતાલીસ,બેતાલીસ,તેતાલીસ,ચુંમાલીસ,પિસ્તાલીસ,છેતાલીસ,સુડતાલીસ,અડતાલીસ,ઓગણપચાસ,પચાસ,એકાવન,બાવન,ત્રેપન,ચોપન,પંચાવન,છપ્પન,સત્તાવન,અઠ્ઠાવન,ઓગણસાઠ,સાઠ,એકસઠ,બાસઠ,ત્રેસઠ,ચોસઠ,પાંસઠ,છાસઠ,સડસઠ,અડસઠ,ઓગણસિત્તેર,સિત્તેર,એકોતેર,બોતેર,તોતેર,ચુંમોતેર,પંચોતેર,છોતેર,સિત્યોતેર,અઠ્યોતેર,ઓગણાએંસી,એંસી,એક્યાસી,બ્યાસી,ત્યાસી,ચોર્યાસી,પંચાસી,છ્યાસી,સિત્યાસી,અઠ્યાસી,નેવ્યાસી,નેવું,એકાણું,બાણું,ત્રાણું,ચોરાણું,પંચાણું,છન્નું,સત્તાણું,અઠ્ઠાણું,નવ્વાણું'.split(',');
const DEF = {
  shak:[['બટાકા',25,30],['ટામેટા',20,40],['દૂધી / રીંગણ',25,30],['લીલા શાકભાજી / ભાજી',20,40],['સરગવાના પાન / કોથમીર',10,40]].map(([name,pct,rate])=>({name,pct,rate})),
  masala:[['મરચું',.4,.7,400],['હળદર',.4,.7,350],['તલ (પરિપત્ર મુજબ)',0,0,200,'tal'],['અજમો',.15,.15,220],['રાઈ',.4,.7,120],['મેથી',.15,.15,120],['ગોળ (પરિપત્ર મુજબ)',0,0,70,'gol'],['ધાણાજીરું પાવડર',.3,.4,180]].map(([name,m,n,rate,auto])=>({name,m,n,rate,auto})),
  fruit:{name:'',rate:0,days:{}}, pulse:{mug:0,tuver:0,chana:0,chanalot:0}, head:{seja:'',vShak:'',vFruit:'',vMasala:'',vPulse:'',ms:'',gam:'',sector:'',group:''}
};
const PULSES = [['mug','મગ'],['tuver','તુવેર દાળ'],['chana','ચણા'],['chanalot','ચણાની દાળનો લોટ']];

/* ---------- storage: everything stays on this phone ---------- */
const PRE='awc_';
const get=(k,d)=>{const v=localStorage.getItem(PRE+k);return v===null?structuredClone(d):JSON.parse(v)};
const put=(k,v)=>{try{localStorage.setItem(PRE+k,JSON.stringify(v))}catch(e){alert('ડેટા સેવ થયો નથી! ફોનની સ્ટોરેજ તપાસો.')}};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const prevM=ym=>{const[y,m]=ym.split('-').map(Number);return ymd(new Date(y,m-2,1)).slice(0,7)};
const dow=dt=>{const[y,m,d]=dt.split('-').map(Number);return new Date(y,m-1,d).getDay()};
const daysIn=ym=>{const[y,m]=ym.split('-').map(Number);return new Date(y,m,0).getDate()};
const dmy=dt=>dt.split('-').reverse().join('-');
const mName=ym=>`${MONTHS[+ym.slice(5)-1]} - ${ym.slice(0,4)}`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>Math.max(0,+v||0), f2=n=>n.toFixed(2), f3=n=>n.toFixed(3), r3=n=>+n.toFixed(3);
/* a month's list, or the latest earlier month's list so rates need typing only once */
function carry(key,ym){let m=ym;for(let i=0;i<24;i++){const v=get(key+'_'+m,null);if(v)return v;m=prevM(m)}return structuredClone(DEF[key])}
function words(n){n=Math.round(n);if(!n)return'શૂન્ય';let s='';for(const[d,w]of[[100000,'લાખ'],[1000,'હજાર'],[100,'સો']])if(n>=d){s+=NUM[Math.floor(n/d)]+' '+w+' ';n%=d}return(s+NUM[n]).trim()}

/* ---------- calculations ---------- */
function usage(ym,man=false){
  const ov=man?get('man_'+ym,{}):{},isP4=i=>P4.some(x=>x[0]===i);
  const h=get('hajri_'+ym,{}),z=()=>Object.fromEntries(ITEMS.map(([i])=>[i,0])),zb=()=>Object.fromEntries(ITEMS.map(([i])=>[i,{b:0,g:0}]));
  const u={h,m:z(),n:z(),mBen:zb(),nBen:zb(),mb:0,mg:0,nb:0,ng:0,days:0,fb:0,fg:0,rows:{}};
  for(const dt of Object.keys(h).sort()){
    const r=h[dt],w=dow(dt);if(r.hol||w===0)continue;
    const mt=r.mb+r.mg,nt=r.nb+r.ng,row={m:{},n:{}};
    if(mt||nt)u.days++;
    u.mb+=r.mb;u.mg+=r.mg;u.nb+=r.nb;u.ng+=r.ng;
    if(w===1||w===4){u.fb+=r.mb;u.fg+=r.mg}
    for(const[i]of ITEMS){
      const o=isP4(i)?+dt.slice(8)+'_'+i:null,a=row.m[i]=ov[o+'_m']??Math.round((MENU[w].m[i]||0)*mt),b=row.n[i]=ov[o+'_n']??Math.round((MENU[w].n[i]||0)*nt);
      u.m[i]+=a;u.n[i]+=b;
      if(a){u.mBen[i].b+=r.mb;u.mBen[i].g+=r.mg} if(b){u.nBen[i].b+=r.nb;u.nBen[i].g+=r.ng}
    }
    u.rows[dt]=row;
  }
  u.mt=u.mb+u.mg;u.nt=u.nb+u.ng;return u;
}
function stock(ym,depth=0,u=usage(ym,useMan(ym))){
  const open=get('open_'+ym,{}),inw=get('inward_'+ym,[]),out={};
  const prev=depth<24&&ITEMS.some(([i])=>open[i]===undefined)&&hasBefore(ym)?stock(prevM(ym),depth+1):null;
  for(const[i]of ITEMS){
    const o=open[i]!==undefined?open[i]:prev?prev[i].close:0,a=inw.filter(x=>x.id===i).reduce((s,x)=>s+x.qty,0),used=u.m[i]+u.n[i];
    out[i]={open:o,added:a,total:o+a,used,close:o+a-used};
  }
  return out;
}
function hasBefore(ym){for(let i=0;i<localStorage.length;i++){const m=/^awc_(?:open|inward|hajri)_(\d{4}-\d\d)$/.exec(localStorage.key(i));if(m&&m[1]<ym)return true}return false}
function calcShak(ym,u=usage(ym)){
  const kg=r3((u.m.shak+u.n.shak)/1000),items=carry('shak',ym),tp=items.reduce((s,i)=>s+i.pct,0)||100;
  let left=kg; // last item takes the rounding remainder so the rows add up to the total
  const rows=items.map((i,k)=>{const q=k===items.length-1?r3(left):r3(kg*i.pct/tp);left-=q;return{...i,q,amt:Math.round(q*i.rate)}});
  return{kg,rows,totKg:rows.reduce((s,r)=>s+r.q,0),total:rows.reduce((s,r)=>s+r.amt,0),mBen:u.mBen.shak.b+u.mBen.shak.g,nBen:u.nBen.shak.b+u.nBen.shak.g};
}
function calcFruit(ym,u=usage(ym)){
  const f=carry('fruit',ym),own=get('fruit_'+ym,null),days=own?own.days:{},rows=[];
  for(const dt of Object.keys(u.rows)){
    const w=dow(dt),r=u.h[dt],ben=r.mb+r.mg;if((w!==1&&w!==4)||!ben)continue;
    const d=days[dt]||{},rate=d.rate||f.rate,ex=ben*RATE.fruit;
    rows.push({dt,b:r.mb,g:r.mg,ben,name:d.name||f.name,rate,qty:rate?+(ex/rate).toFixed(2):0,amt:Math.round(ex)});
  }
  return{f,rows,b:u.fb,g:u.fg,ben:u.fb+u.fg,budget:(u.fb+u.fg)*RATE.fruit,qty:rows.reduce((s,r)=>s+r.qty,0),total:rows.reduce((s,r)=>s+r.amt,0)};
}
function calcMasala(ym,u=usage(ym)){
  const rows=carry('masala',ym).map(i=>{
    const mk=r3((i.auto?u.m[i.auto]:u.mt*i.m)/1000),nk=r3((i.auto?u.n[i.auto]:u.nt*i.n)/1000),ma=Math.round(mk*i.rate),na=Math.round(nk*i.rate);
    return{...i,mk,nk,ma,na,k:r3(mk+nk),amt:ma+na}});
  const S=(k,fl=()=>true)=>rows.filter(fl).reduce((s,r)=>s+r[k],0);
  return{rows,mk:S('mk'),nk:S('nk'),ma:S('ma'),na:S('na'),k:S('k'),total:S('amt'),spice:S('amt',r=>!r.auto),spiceK:S('k',r=>!r.auto),talA:S('amt',r=>r.auto==='tal'),golA:S('amt',r=>r.auto==='gol'),
    budS:u.mt*RATE.spiceM+u.nt*RATE.spiceN,budT:u.mt*RATE.tal};
}
function calcPulse(ym,u=usage(ym)){
  const rt=carry('pulse',ym),rows=PULSES.map(([id,name])=>{const kg=r3((u.m[id]+u.n[id])/1000);return{id,name,kg,rate:rt[id],amt:+(kg*rt[id]).toFixed(2)}});
  const am=+(u.mt*RATE.pulseM).toFixed(2),an=+(u.nt*RATE.pulseN).toFixed(2);
  return{rows,am,an,allowed:am+an,total:rows.reduce((s,r)=>s+r.amt,0)};
}

/* ---------- printed pages ---------- */
const prof=()=>({awc:'',code:'',name:'',dist:'',tal:'',mob:'',...get('profile',{})});
const bl=(v,l='______________')=>v?esc(v):l;
const U=v=>`<b><u>&nbsp;${v}&nbsp;</u></b>`;
const billMeta=ym=>get('meta_'+ym,{pShak:'',pFruit:'',pMasala:'',noPulse:'',meet:''});
const heads=()=>({...DEF.head,...get('head',{})});
const headRow=(v,ym)=>{const p=prof(),h=heads();return`<div class="hd"><div><b>વેપારીનું નામ :</b> ${bl(v)}</div><div><b>સેજાનું નામ :</b> ${bl(h.seja)}<br><b>આ.વા.કેન્દ્ર :</b> ${bl(p.awc)}<br><b>માસ :</b> ${mName(ym)}</div></div>`};
const SIGN='<div class="sg"><div>વેપારીની સહી : ______________</div><div>આં.વા. કાર્યકરની સહી : ______________</div></div>';
const amtWords=t=>`કુલ રકમ રૂ. ${U(t)} અંકે રૂપિયા ${U(words(t)+' પુરા.')}`;

function pgShak(ym){const c=calcShak(ym),p=prof();return`<div class="pg"><h2>માસિક શાકભાજી ખરીદીનું બિલ (પરિપત્ર મુજબ)</h2>${headRow(heads().vShak,ym)}
<table><tr><th>ક્રમ</th><th>શાકભાજીનું નામ</th><th>ખરીદેલ જથ્થો (Kg)</th><th>ભાવ (₹/Kg)</th><th>કિંમત (₹)</th></tr>
${c.rows.map((r,i)=>`<tr><td>${i+1}</td><td class="l"><b>${esc(r.name)}</b></td><td>${f3(r.q)}</td><td>${f2(r.rate)}</td><td><b>${r.amt}</b></td></tr>`).join('')}
<tr><td colspan="2" class="rt"><b>પરિપત્ર મુજબ કુલ જથ્થો અને રકમ</b></td><td><b>${f3(c.totKg)} Kg</b></td><td>-</td><td><b>${c.total}</b></td></tr></table>
<div class="cert">આથી પ્રમાણપત્ર આપવામાં આવે છે કે, ઉપરોક્ત શાકભાજી આંગણવાડી કેન્દ્ર ${U(bl(p.awc))} ના લાભાર્થીઓના સવારના નાસ્તા (લાભાર્થી: <u>${c.mBen}</u>) અને બપોરના ભોજન (લાભાર્થી: <u>${c.nBen}</u>) માટે પરિપત્ર મુજબ કુલ ${U(f3(c.kg)+' Kg')} ખરીદવામાં આવેલ છે. જેની નોંધ રજિસ્ટર પાના નં. ${U(bl(billMeta(ym).pShak,'......'))} ઉપર કરેલ છે.<br>${amtWords(c.total)}</div>${SIGN}</div>`}

function pgFruit(ym){const c=calcFruit(ym),p=prof();return`<div class="pg"><h2>માસિક ફ્રુટ ખરીદીનું બિલ (પરિપત્ર મુજબ)</h2>${headRow(heads().vFruit,ym)}
<table><tr><th>ક્રમ</th><th>તારીખ</th><th>લાભાર્થી<br>(કુમાર+કન્યા)</th><th>ફ્રુટનું નામ</th><th>જથ્થો<br>(Kg/ડઝન)</th><th>ભાવ (₹)</th><th>કુલ રકમ (₹)</th></tr>
${c.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${dmy(r.dt)}</td><td><b>${r.ben}</b> (${r.b}+${r.g})</td><td class="l"><b>${esc(r.name)}</b></td><td><b>${f2(r.qty)}</b></td><td>${f2(r.rate)}</td><td><b>${r.amt}</b></td></tr>`).join('')}
<tr><td colspan="2" class="rt"><b>પરિપત્ર મુજબ કુલ</b></td><td><b>${c.ben} (${c.b}+${c.g})</b></td><td>-</td><td><b>${f2(c.qty)}</b></td><td>-</td><td><b>${c.total}</b></td></tr></table>
<div class="cert">આથી પ્રમાણપત્ર આપવામાં આવે છે કે, ઉપરોક્ત ફ્રુટ આંગણવાડી કેન્દ્ર ${U(bl(p.awc))} ના માસ દરમિયાનના ફ્રુટ લાભાર્થી — <b>કુમાર:</b> <u>${c.b}</u>, <b>કન્યા:</b> <u>${c.g}</u> (કુલ <u>${c.ben}</u> × ₹6.25 = <b>₹${f2(c.budget)}</b>) માટે પરિપત્ર મુજબ કુલ ${U(f2(c.qty)+' (Kg/ડઝન)')} ખરીદવામાં આવેલ છે. જેની નોંધ રજિસ્ટર પાના નં. ${U(bl(billMeta(ym).pFruit,'......'))} ઉપર કરેલ છે.<br>${amtWords(c.total)}</div>${SIGN}</div>`}

function pgMasala(ym){const u=usage(ym),c=calcMasala(ym,u),p=prof(),B=(o,i)=>o[i].b+o[i].g;return`<div class="pg"><h2>મરીમસાલા, તલ અને ગોળનું માસિક બિલ (પરિપત્ર મુજબ)</h2>${headRow(heads().vMasala,ym)}
<table><tr><th rowspan="2">ક્રમ</th><th rowspan="2">વસ્તુનું નામ</th><th rowspan="2">ભાવ (₹)</th><th colspan="2">સવાર</th><th colspan="2">બપોર</th><th colspan="2">માસિક કુલ</th></tr><tr>${'<th>જથ્થો(Kg)</th><th>રકમ(₹)</th>'.repeat(3)}</tr>
${c.rows.map((r,i)=>`<tr><td>${i+1}</td><td class="l"><b>${esc(r.name)}</b></td><td>${r.rate}</td><td>${f3(r.mk)}</td><td>${r.ma}</td><td>${f3(r.nk)}</td><td>${r.na}</td><td><b>${f3(r.k)}</b></td><td><b>${r.amt}</b></td></tr>`).join('')}
<tr><td colspan="3" class="rt"><b>બિલનો કુલ સરવાળો</b></td>${[f3(c.mk),c.ma,f3(c.nk),c.na,f3(c.k),c.total].map(v=>`<td><b>${v}</b></td>`).join('')}</tr></table>
<div style="margin-top:8px;border:1px solid #000;padding:5px"><b>આખા મહિનાની પરિપત્ર મુજબની સમરી (લાભાર્થી અને ચોક્કસ વપરાશ):</b>
<table><tr><th>વિગત</th><th>સવાર લાભાર્થી</th><th>બપોર લાભાર્થી</th><th>કુલ લાભાર્થી</th><th>પરિપત્ર વપરાશ (Kg)</th><th>રકમ (₹)</th></tr>
<tr><td class="l"><b>મરીમસાલા (સવાર ₹0.88 / બપોર ₹1.31)</b></td><td>${u.mt}</td><td>${u.nt}</td><td>${u.mt+u.nt}</td><td>${f3(c.spiceK)} Kg</td><td><b>₹${c.spice}</b><br>(બજેટ ₹${f2(c.budS)})</td></tr>
<tr><td class="l"><b>તલ (સોમ-શનિ 5g થી 7g/લાભાર્થી)</b></td><td>${B(u.mBen,'tal')}</td><td>0</td><td>${B(u.mBen,'tal')}</td><td>${f3(u.m.tal/1000)} Kg</td><td><b>₹${c.talA}</b><br>(બજેટ ₹${f2(c.budT)})</td></tr>
<tr><td class="l"><b>ગોળ (બુધ/શનિ 10g, મંગળ બપોર 5g)</b></td><td>${B(u.mBen,'gol')}</td><td>${B(u.nBen,'gol')}</td><td>${B(u.mBen,'gol')+B(u.nBen,'gol')}</td><td>${f3((u.m.gol+u.n.gol)/1000)} Kg</td><td><b>₹${c.golA}</b></td></tr></table></div>
<div class="cert">પ્રમાણપત્ર આપવામાં આવે છે કે, આંગણવાડી કેન્દ્ર ${U(bl(p.awc))} માટે સવાર અને બપોરના ભોજનની મરીમસાલા, તલ અને ગોળની ખરીદી રજિસ્ટર પાના નં. ${U(bl(billMeta(ym).pMasala,'......'))} ઉપર નોંધેલ છે. ${amtWords(c.total)}</div>${SIGN}</div>`}

function pgPulse(ym){const u=usage(ym),c=calcPulse(ym,u),p=prof();return`<div class="pg"><div style="text-align:center;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:10px"><h2 style="margin:0;text-decoration:none">કઠોળ / દાળ ખરીદી બિલ (સ્ટેટ ટોપ-અપ ₹૩.૪૦/-)</h2><div style="font-size:12px">સંદર્ભ: ઠરાવ ક્રમાંક પોષણ/આઇસીડીએસ/પુ.પો.ના ધોરણો/૨૦૨૬ તા. ૨૩/૧૧/૨૦૨૬ મુજબ</div><b>આંગણવાડી કેન્દ્ર: ${bl(p.awc)} | ઘટક: ${bl(p.tal)} | કાર્યકર: ${bl(p.name)}</b></div>
<div class="hd"><div><b>માસ:</b> ${mName(ym)}</div><div><b>વાઉચર / બિલ નં.:</b> ${bl(billMeta(ym).noPulse,'______')}</div><div><b>તારીખ:</b> ${dmy(ymd(new Date()))}</div></div><div style="margin-bottom:10px"><b>વેપારી / દુકાનનું નામ:</b> ${bl(heads().vPulse)}</div>
<table style="margin-bottom:14px"><tr><th>સમય</th><th>કુલ લાભાર્થી હાજરી</th><th>પરિપત્ર દર (₹)</th><th>મંજૂર રકમ (₹)</th></tr><tr><td>સવારનો નાસ્તો</td><td>${u.mt}</td><td>₹ 1.17</td><td><b>${f2(c.am)}</b></td></tr><tr><td>બપોરનું ભોજન</td><td>${u.nt}</td><td>₹ 2.23</td><td><b>${f2(c.an)}</b></td></tr><tr><td colspan="3" class="rt"><b>કુલ મળવાપાત્ર ગ્રાન્ટ રકમ (₹):</b></td><td><b>${f2(c.allowed)}</b></td></tr></table>
<table><tr><th>ક્રમ</th><th>ખરીદેલ વસ્તુની વિગત</th><th>જથ્થો (કિલો)</th><th>ભાવ (પ્રતિ કિલો ₹)</th><th>કુલ ખર્ચ રકમ (₹)</th></tr>${c.rows.map((r,i)=>`<tr><td>${'૧૨૩૪'[i]}</td><td class="l"><b>${r.name}</b></td><td>${f3(r.kg)}</td><td>${f2(r.rate)}</td><td><b>${f2(r.amt)}</b></td></tr>`).join('')}<tr><td colspan="4" class="rt"><b>કુલ ખરીદી બિલ રકમ (₹):</b></td><td><b>${f2(c.total)}</b></td></tr></table>
<div class="sg" style="text-align:center;margin-top:60px"><div>_______________________<br>વેપારીની સહી / સિક્કો</div><div>_______________________<br>આંગણવાડી કાર્યકરની સહી</div><div>_______________________<br>મુખ્ય સેવિકા / CDPO સહી</div></div></div>`}

const SV='ABCDEFGHIJ'.split('');
const SVR=[['s1','સર્વે મુજબ નોંધાયેલ લાભાર્થી'],['s2','પૂ. પો. ની દૈનિક લાભાર્થીની લક્ષ્યાંક'],['s3','માસ અંતે લક્ષ્યાંક સામે મળેલ સિદ્ધિ ઉપર મુજબ (સરેરાશ)']];
function survey(ym){let m=ym,own=get('survey_'+ym,null);if(own)return own;for(let i=0;i<24;i++){m=prevM(m);const v=get('survey_'+m,null);if(v)return{s1:v.s1,s2:v.s2,s3:{}}}return{s1:{},s2:{},s3:{}}}
function pgP4(ym,mode=''){
  const blank=mode==='blank',edit=mode==='edit',man=edit||mode==='man';
  const p=blank?{}:prof(),u=blank?{h:{},rows:{},mb:0,mg:0,nb:0,ng:0}:usage(ym,man),st=blank?null:stock(ym,0,u),sv=blank?{s1:{},s2:{},s3:{}}:survey(ym),inw=blank?[]:get('inward_'+ym,[]);
  const N='&nbsp;',bal={},sm={},sn={};P4.forEach(([i])=>{bal[i]=st?st[i].open:0;sm[i]=sn[i]=0});
  let c=5,h1='<tr><th rowspan="2">તા.<br>(1)</th><th colspan="3">સવારનો નાસ્તો</th><th colspan="3">બપોર ભોજન</th>',h2='<tr><th>કુ(2)</th><th>ક</th><th>કુલ</th><th>કુ(3)</th><th>ક</th><th>કુલ</th>',op='<tr><td colspan="7" class="rt"><b>ઉઘડતો સ્ટોક + નવો સ્ટોક = કુલ સ્ટોક (ગ્રામ) →</b></td>';
  P4.forEach(([i,n])=>{h1+=`<th colspan="4">${n}</th>`;h2+=`<th>સ(${c})</th><th>બ(${c+1})</th><th>કુ(${c+2})</th><th>બા(${c+3})</th>`;c+=4;op+=st?`<td colspan="2"><b>ઉ:${st[i].open} + ન:${st[i].added}</b></td><td><b>કુલ:</b></td><td><b>${st[i].total}</b></td>`:`<td colspan="2">${N}</td><td>${N}</td><td>${N}</td>`});
  let body='';const last=blank?31:daysIn(ym);
  for(let d=1;d<=last;d++){
    if(blank){body+=`<tr><td><b>${d}</b></td>${`<td>${N}</td>`.repeat(34)}</tr>`;continue}
    const dt=`${ym}-${pad(d)}`,r=u.h[dt]||{mb:0,mg:0,nb:0,ng:0,hol:''},add={};
    inw.filter(x=>x.dt===dt).forEach(x=>{add[x.id]=(add[x.id]||0)+x.qty});P4.forEach(([i])=>bal[i]+=add[i]||0);
    if(r.hol||dow(dt)===0){body+=`<tr class="off"><td><b>${d}</b></td><td colspan="34">${esc(r.hol||'રવિવાર (જાહેર રજા)')}</td></tr>`;continue}
    const row=u.rows[dt]||{m:{},n:{}};body+=`<tr><td><b>${d}</b></td><td>${r.mb}</td><td>${r.mg}</td><td>${r.mb+r.mg}</td><td>${r.nb}</td><td>${r.ng}</td><td>${r.nb+r.ng}</td>`;
    P4.forEach(([i])=>{const a=row.m[i]||0,b=row.n[i]||0;bal[i]-=a+b;sm[i]+=a;sn[i]+=b;if(edit&&u.rows[dt]){const q=(s,v)=>`<td class="yl"><input type="number" inputmode="numeric" min="0" value="${v}" onchange="setMan('${d}_${i}_${s}',this.value)"></td>`;body+=q('m',a)+q('n',b)+`<td>${a+b}</td><td style="color:${bal[i]<0?'#c62828':'#000'}"><b>${bal[i]}</b>${add[i]?` (+${add[i]})`:''}</td>`;return}body+=a+b||add[i]?`<td>${a}</td><td>${b}</td><td>${a+b}</td><td><b>${bal[i]}</b>${add[i]?` (+${add[i]})`:''}</td>`:'<td>0</td><td>0</td><td>0</td><td>0</td>'});
    body+='</tr>';
  }
  const foot=blank?`<tr><td><b>કુલ</b></td>${`<td>${N}</td>`.repeat(34)}</tr>`:`<tr>${['કુલ',u.mb,u.mg,u.mt,u.nb,u.ng,u.nt,...P4.flatMap(([i])=>[sm[i],sn[i],sm[i]+sn[i],bal[i]])].map(v=>`<td><b>${v}</b></td>`).join('')}</tr>`;
  const boxes=SLABS.map(([i,n,sl])=>{
    const S=Object.fromEntries(sl.map(g=>[g,[0,0,0,0,0]])),T=[0,0,0,0,0];
    if(!blank)for(const dt of Object.keys(u.rows)){const w=dow(dt),r=u.h[dt],x=u.rows[dt];
      const pick=(g,v,n,d)=>S[g]||S[n?Math.round(v/n):0]||S[d];
      if(x.m[i]){const s=pick(MENU[w].m[i],x.m[i],r.mb+r.mg,sl[0]);s[0]+=r.mb;s[1]+=r.mg;s[4]+=x.m[i]} if(x.n[i]){const s=pick(MENU[w].n[i],x.n[i],r.nb+r.ng,sl.at(-1));s[2]+=r.nb;s[3]+=r.ng;s[4]+=x.n[i]}}
    sl.forEach(g=>S[g].forEach((v,k)=>T[k]+=v));const V=v=>blank?N:v;
    return`<table><tr><th rowspan="2" class="l">${n}</th><th colspan="2">સવાર</th><th colspan="2">બપોર</th><th rowspan="2">વપરાશ</th><th rowspan="2">બચત</th></tr><tr><th>કુ</th><th>ક</th><th>કુ</th><th>ક</th></tr>${sl.map(g=>`<tr><td class="l"><b>${g}g</b></td>${S[g].map(v=>`<td>${V(v)}</td>`).join('')}<td>${N}</td></tr>`).join('')}<tr><td class="l"><b>કુલ (${blank?'':T[0]+T[1]+T[2]+T[3]})</b></td>${T.map(v=>`<td><b>${V(v)}</b></td>`).join('')}<td><b>${blank?N:st[i].total-T[4]}</b></td></tr><tr><td class="l"><b>લેવડ-દેવડ</b></td><td colspan="2">${N}</td><td colspan="2">${N}</td><td>${N}</td><td>${N}</td></tr></table>`}).join('');
  const L='____________________',meet=blank?'':billMeta(ym).meet;
  return`<div class="pg w ${edit?'big4':''}"><div class="ttl">ગુજરાત સરકારના મહિલા અને બાળ વિકાસ વિભાગ સંચાલિત બાળ વિકાસ સેવા યોજના<br>આંગણવાડી કેન્દ્રની ખાદ્ય સામગ્રીની આવક અને માસિક વપરાશ દર્શાવતું પત્રક નંબર - ૪${man?' (મેન્યુઅલ)':''}</div>
<div class="top"><div style="line-height:1.9"><b>જિલ્લો :</b> ${bl(p.dist,L)} &nbsp; <b>ઘટક :</b> ${bl(p.tal,L)}<br><b>આંગણવાડી કેન્દ્રનું નામ :</b> ${bl(p.awc,L)}<br><b>આંગણવાડી કાર્યકરનું નામ :</b> ${bl(p.name,L)}<br><b>માસ / વર્ષ :</b> ${blank?L:mName(ym)} &nbsp; <b>આંગણવાડી કોડ નંબર :</b> ${bl(p.code,L)}</div>
<table><tr><th colspan="11">પૂરક પોષણ માટે લાભાર્થીની સર્વે મુજબની વિગત તથા દૈનિક લાભાર્થીની લક્ષ્યાંકની સામે માસ અંતે મળેલ સિદ્ધિનું વર્ગીકરણ</th></tr><tr><th rowspan="2">લાભાર્થીની વિગત</th><th colspan="3">૬ માસ થી ૩ વર્ષ</th><th colspan="3">૩ વર્ષ થી ૬ વર્ષ</th><th rowspan="2">સગર્ભા<br>G</th><th rowspan="2">ધાત્રી<br>H</th><th rowspan="2">કિશોરી<br>I</th><th rowspan="2">કુલ<br>J</th></tr><tr>${'ABCDEF'.split('').map(x=>`<th>${x}</th>`).join('')}</tr>${SVR.map(([k,n])=>`<tr><td class="l"><b>${n}</b></td>${SV.map(x=>`<td>${esc(sv[k][x])||N}</td>`).join('')}</tr>`).join('')}</table></div>
<table>${h1}</tr>${h2}</tr>${op}</tr>${body}${foot}</table><div class="bx">${boxes}</div>
<div style="display:flex;justify-content:space-between;border:1.2px solid #000;margin-top:5px;padding:12px 15px"><div><b>સેક્ટર મિટિંગમાં રજૂ કર્યા તારીખ :</b> ${meet?dmy(meet):L}</div><div><b>આંગણવાડી કાર્યકરનું નામ :</b> ${bl(p.name,L)}</div><div><b>આંગણવાડી કાર્યકરની સહી :</b> ${L}</div></div></div>`;
}
function pgAll(ym){
  const u=usage(ym),p=prof(),I=ITEMS.map(x=>x[0]);
  const rows=Object.keys(u.h).sort().map(dt=>{const r=u.h[dt],w=dow(dt),x=u.rows[dt],l=`${dt.slice(8)}-${dt.slice(5,7)} (${DAYS[w]})`;
    return x?`<tr><td><b>${l}</b></td><td>${r.mb}</td><td>${r.mg}</td><td><b>${r.mb+r.mg}</b></td>${I.map(i=>`<td>${x.m[i]}</td>`).join('')}<td>${r.nb}</td><td>${r.ng}</td><td><b>${r.nb+r.ng}</b></td>${I.map(i=>`<td>${x.n[i]}</td>`).join('')}</tr>`:`<tr class="off"><td>${l}</td><td colspan="26">${esc(r.hol||'રવિવાર (રજા)')}</td></tr>`}).join('');
  const hd=ITEMS.map(x=>`<th>${x[1]}</th>`).join('');
  return`<div class="pg w"><div class="ttl">All પત્રક-૪: દિવસ વાઈસ વપરાશ (ગ્રામ) — ${bl(p.awc)} — ${mName(ym)}</div><table><tr><th rowspan="2">તારીખ (વાર)</th><th colspan="13">સવાર</th><th colspan="13">બપોર</th></tr><tr>${`<th>કુ.</th><th>ક.</th><th>કુલ</th>${hd}`.repeat(2)}</tr>${rows}<tr>${['કુલ',u.mb,u.mg,u.mt,...I.map(i=>u.m[i]),u.nb,u.ng,u.nt,...I.map(i=>u.n[i])].map(v=>`<td><b>${v}</b></td>`).join('')}</tr></table></div>`;
}
function pgBen(ym){
  const u=usage(ym,useMan(ym)),st=stock(ym,0,u),p=prof();
  const R=[['કુલ હાજરી',u.mb,u.mg,u.nb,u.ng,u.days+' દિ.','-'],['ફ્રુટ (સોમ/ગુરુ)',u.fb,u.fg,0,0,'₹'+f2((u.fb+u.fg)*RATE.fruit),'-'],...ITEMS.map(([i,n])=>[n,u.mBen[i].b,u.mBen[i].g,u.nBen[i].b,u.nBen[i].g,st[i].used+' ગ્રામ',st[i].close+' ગ્રામ'])];
  return`<div class="pg"><h2>લાભાર્થી અને વપરાશ પત્રક</h2><div class="hd"><div><b>આ.વા.કેન્દ્ર :</b> ${bl(p.awc)}</div><div><b>માસ :</b> ${mName(ym)}</div></div><table><tr><th rowspan="2">ક્રમ</th><th rowspan="2">વિગત</th><th colspan="3">સવાર</th><th colspan="3">બપોર</th><th rowspan="2">વપરાશ</th><th rowspan="2">બચત</th></tr><tr>${'<th>કુમાર</th><th>કન્યા</th><th>કુલ</th>'.repeat(2)}</tr>${R.map((r,k)=>`<tr><td>${k+1}</td><td class="l"><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td><b>${r[1]+r[2]}</b></td><td>${r[3]}</td><td>${r[4]}</td><td><b>${r[3]+r[4]}</b></td><td>${r[5]}</td><td><b>${r[6]}</b></td></tr>`).join('')}</table></div>`;
}

/* ---------- PDF ---------- */
const PAGES={shak:['Shakbhaji_Bill',pgShak],fruit:['Fruit_Bill',pgFruit],masala:['Masala_Bill',pgMasala],pulse:['Kathol_Bill',pgPulse],p4:['Patrak_4',ym=>pgP4(ym)],all:['All_Patrak_4',pgAll],ben:['Labharthi',pgBen],blank:['Patrak_4_Blank',ym=>pgP4(ym,'blank')],manedit:['',ym=>pgP4(ym,'edit')],...MORE_PAGES};
const BILLS=['shak','fruit','masala','pulse'];
let lastPdf=null;
function problems(keys){
  const p=prof(),e=[],u=usage(YM);
  if(keys.includes('blank'))return e;
  const noAtt=keys.every(k=>['thr','mpr'].includes(k));
  if(!p.awc)e.push('કેન્દ્રનું નામ ભરેલું નથી (સેટિંગ).');
  if(!noAtt&&!u.mt&&!u.nt)e.push('આ મહિનાની હાજરી નાખી નથી.');
  if(keys.includes('fruit')&&calcFruit(YM,u).rows.some(r=>!r.rate||!r.name))e.push('ફ્રુટનું નામ અથવા ભાવ બાકી છે.');
  if(keys.includes('pulse')&&calcPulse(YM,u).rows.some(r=>r.kg&&!r.rate))e.push('કઠોળના ભાવ બાકી છે.');
  return e;
}
async function makePdf(keys,btn){
  const e=problems(keys);if(e.length&&!confirm(e.join('\n')+'\n\nતો પણ PDF બનાવવી છે?'))return;
  const off=document.getElementById('off');off.innerHTML=keys.map(k=>PAGES[k][1](YM)).join('');
  if(!window.html2canvas||!window.jspdf){alert('PDF માટે પહેલી વાર ઇન્ટરનેટ જોઈએ. પ્રિન્ટ વિન્ડો ખુલશે, તેમાં "Save as PDF" પસંદ કરો.');window.print();return}
  const old=btn.textContent;btn.disabled=true;btn.textContent='PDF બને છે…';
  try{
    await document.fonts.ready;let doc=null;
    for(const el of off.children){
      const wide=el.classList.contains('w'),W=wide?431.8:210,H=wide?304.8:297,mg=wide?4:8,o=wide?'landscape':'portrait';
      const cv=await html2canvas(el,{scale:2,backgroundColor:'#fff',logging:false,windowWidth:1800});
      if(!doc)doc=new jspdf.jsPDF({unit:'mm',format:[W,H],orientation:o});else doc.addPage([W,H],o);
      const s=Math.min((W-2*mg)/cv.width,(H-2*mg)/cv.height),w=cv.width*s;
      doc.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',(W-w)/2,mg,w,cv.height*s,undefined,'FAST');cv.width=cv.height=0;
    }
    const name=`${keys.length>1?'Badha_Bill':PAGES[keys[0]][0]}_${YM}.pdf`;
    lastPdf=new File([doc.output('blob')],name,{type:'application/pdf'});
    const a=document.createElement('a');a.href=URL.createObjectURL(lastPdf);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    toast('PDF તૈયાર: '+name);
    document.querySelectorAll('.share').forEach(b=>b.hidden=!(navigator.canShare&&navigator.canShare({files:[lastPdf]})));
  }catch(err){console.error(err);alert('PDF બની નહીં: '+err.message)}
  finally{btn.disabled=false;btn.textContent=old;off.innerHTML=''}
}
const sharePdf=()=>lastPdf&&navigator.share({files:[lastPdf]}).catch(()=>{});
const pdfBtns=(k,t='📄 PDF બનાવો')=>`<button class="btn" onclick="makePdf(${esc(JSON.stringify([].concat(k)))},this)">${t}</button><button class="btn gr share" hidden onclick="sharePdf()">📤 WhatsApp / શેર કરો</button>`;
const preview=k=>`<div class="pv" data-k="${k}"></div>`;
function fillPreviews(){document.querySelectorAll('.pv').forEach(b=>{b.innerHTML=PAGES[b.dataset.k][1](YM);if(b.classList.contains('ed4'))return;const w=b.firstChild.offsetWidth;b.firstChild.style.zoom=Math.max(w>1000?.5:.44,Math.min(1,(b.clientWidth-12)/w))})}

/* ---------- screens ---------- */
let YM=ymd(new Date()).slice(0,7),TAB='hajri',DT=ymd(new Date());
const NAV=[['hajri','📝','હાજરી'],['p4','📦','પત્રક-૪'],['man','✍️','પત્રક 4 મેન્યુઅલ'],['blank','📄','પત્રક 4 PDF'],['all','📋','All પત્રક-૪'],['shak','🥦','શાકભાજી'],['fruit','🍌','ફ્રુટ'],['masala','🌶️','મરીમસાલા'],['mreg','📒','મરીમસાલા રજીસ્ટર'],['ben','📊','લાભાર્થી'],['stock','⚙️','સિલક'],['menu','📜','HCM પરિપત્ર'],['pulse','🫘','મગ-તુવેર-ચણા બિલ'],['thr','🎁','THR પત્રક'],['mpr','📑','MPR અહેવાલ'],['kap','📑','કપડવંજ પત્રક-૪'],['kapben','📊','કપડવંજ લાભાર્થી'],['bills','🧾','બધા બિલ'],['set','👤','સેટિંગ']];
const $=id=>document.getElementById(id);
let tt;function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',2600)}
const inp=(l,v,on,x='')=>`<label>${l}<input value="${esc(v)}" onchange="${on}" ${x}></label>`;
const NUMX='type="number" inputmode="decimal" min="0" step="any"';
function setHead(k,v){const h=heads();h[k]=v.trim();put('head',h);soon()}
function setMeta(k,v){const m=billMeta(YM);m[k]=v.trim();put('meta_'+YM,m);soon()}
const headForm=(v,p,pl='રજિસ્ટર પાના નં.')=>`<div class="g2">${inp('વેપારીનું નામ',heads()[v],`setHead('${v}',this.value)`,'class="full"')}${inp('સેજાનું નામ',heads().seja,"setHead('seja',this.value)")}${inp(pl,billMeta(YM)[p],`setMeta('${p}',this.value)`)}</div>`;
function setRow(k,i,f,v){const l=carry(k,YM);l[i][f]=f==='name'?v.trim():num(v);put(k+'_'+YM,l);soon()}
function delRow(k,i){if(!confirm('આ વસ્તુ રદ કરવી છે?'))return;const l=carry(k,YM);l.splice(i,1);put(k+'_'+YM,l);render()}
function addRow(k){const l=carry(k,YM);l.push(k==='shak'?{name:'નવું શાક',pct:10,rate:30}:{name:'નવી વસ્તુ',m:0,n:0,rate:0});put(k+'_'+YM,l);render()}

const VIEWS={...MORE_VIEWS,
hajri(){
  const h=get('hajri_'+DT.slice(0,7),{}),r=h[DT]||{mb:'',mg:'',nb:'',ng:'',hol:dow(DT)===0?'રવિવાર (જાહેર રજા)':''},H=get('hajri_'+YM,{});
  const cnt=(id,l,v,sync)=>`<label>${l}<input class="big" id="${id}" type="number" inputmode="numeric" min="0" value="${v}" placeholder="0" ${sync?`oninput="$('${sync}').value=this.value"`:''}></label>`;
  return`<div class="card"><h3>📅 દૈનિક હાજરી / રજા એન્ટ્રી</h3><div class="g2"><label>તારીખ: (${DAYS[dow(DT)]})<input type="date" value="${DT}" onchange="pickDate(this.value)"></label><label>રજા / રવિવાર હોય તો નામ લખો:<input id="hol" value="${esc(r.hol)}" placeholder="ચાલુ દિવસ હોય તો ખાલી રાખો"></label>
${cnt('mb','🌅 સવાર કુમાર',r.mb,'nb')}${cnt('mg','🌅 સવાર કન્યા',r.mg,'ng')}${cnt('nb','☀️ બપોર કુમાર',r.nb)}${cnt('ng','☀️ બપોર કન્યા',r.ng)}</div>
<button class="btn pk" onclick="saveDay()">💾 હાજરી / રજા સેવ કરો</button></div>
<div class="card"><h3>🕒 માસિક હાજરી રેકોર્ડ — ${mName(YM)}</h3><table class="t"><tr><th>તારીખ (વાર)</th><th>સવાર (કુ/ક)</th><th>બપોર (કુ/ક)</th><th>સુધારો</th></tr>${Object.keys(H).sort().reverse().map(d=>{const x=H[d],l=`<td>${d.slice(8)}-${d.slice(5,7)} (${DAYS[dow(d)]})</td>`,b=`<td><button class="ed" aria-label="સુધારો" onclick="pickDate('${d}');scrollTo(0,0)">✏️</button></td>`;return x.hol?`<tr class="hol">${l}<td colspan="2">🏖️ ${esc(x.hol)}</td>${b}</tr>`:`<tr>${l}<td>${x.mb}+${x.mg}=${x.mb+x.mg}</td><td>${x.nb}+${x.ng}=${x.nb+x.ng}</td>${b}</tr>`}).join('')||'<tr><td colspan="4">હજુ હાજરી નાખી નથી</td></tr>'}</table>${H[DT]?`<button class="btn lt" onclick="delDay('${DT}')">🗑️ ${dmy(DT)} ની એન્ટ્રી કાઢી નાખો</button>`:''}</div>`},
bills(){
  const u=usage(YM),v=[['🥦 શાકભાજી',calcShak(YM,u).total],['🍌 ફ્રુટ',calcFruit(YM,u).total],['🌶️ મરીમસાલા, તલ, ગોળ',calcMasala(YM,u).total],['🫘 કઠોળ / દાળ',calcPulse(YM,u).total]],e=problems(BILLS);
  return`<div class="card"><h3>🧾 ${mName(YM)} — બધા બિલ</h3>${e.length?`<div class="warn">${e.join('<br>')}</div>`:''}<div class="sum"><span>હાજરીના દિવસ</span><b>${u.days}</b></div><div class="sum"><span>કુલ લાભાર્થી (સવાર / બપોર)</span><b>${u.mt} / ${u.nt}</b></div>${v.map(([n,a])=>`<div class="sum"><span>${n}</span><b>₹${a.toLocaleString('en-IN')}</b></div>`).join('')}<div class="sum"><b>કુલ</b><b>₹${(+v.reduce((s,x)=>s+x[1],0).toFixed(2)).toLocaleString('en-IN')}</b></div>
${pdfBtns(BILLS,'📄 ચારેય બિલની એક PDF')}</div><div class="warn">જથ્થો પરિપત્રના ધોરણ મુજબ ગણાય છે. સહી કરતાં પહેલાં ખરેખર થયેલી ખરીદી અને વેપારીના ભાવ સાથે મેળવી લો.</div>`},
shak(){const c=calcShak(YM);return`<div class="card"><h3>🥦 શાકભાજી બિલ</h3><div class="info">કુલ શાક: <b>${f3(c.kg)} Kg</b> &nbsp; કુલ બિલ: <b>₹${c.total}</b></div>${headForm('vShak','pShak')}<br><div class="scroll"><table class="t"><tr><th>નામ</th><th>હિસ્સો %</th><th>ભાવ ₹/Kg</th><th>Kg</th><th>₹</th><th></th></tr>${c.rows.map((r,i)=>`<tr><td><input class="nm" value="${esc(r.name)}" onchange="setRow('shak',${i},'name',this.value)"></td><td><input ${NUMX} value="${r.pct}" onchange="setRow('shak',${i},'pct',this.value)"></td><td><input ${NUMX} value="${r.rate}" onchange="setRow('shak',${i},'rate',this.value)"></td><td>${f3(r.q)}</td><td><b>${r.amt}</b></td><td><button class="x" onclick="delRow('shak',${i})">✖</button></td></tr>`).join('')}</table></div><button class="btn lt" onclick="addRow('shak')">➕ શાક ઉમેરો</button>${pdfBtns('shak')}${preview('shak')}</div>`},
fruit(){const c=calcFruit(YM);return`<div class="card"><h3>🍌 ફ્રુટ બિલ (સોમ / ગુરુ, ₹6.25)</h3><div class="info">લાભાર્થી: <b>${c.ben}</b> &nbsp; મળવાપાત્ર: <b>₹${f2(c.budget)}</b> &nbsp; બિલ: <b>₹${c.total}</b></div>${headForm('vFruit','pFruit')}<br><div class="g2">${inp('દર વખતનું ફ્રુટ',c.f.name,"setFruit('name',this.value)",'placeholder="દા.ત. કેળા"')}${inp('ભાવ (₹)',c.f.rate||'',"setFruit('rate',this.value)",NUMX)}</div><br><div class="scroll"><table class="t"><tr><th>તારીખ</th><th>લાભાર્થી</th><th>ફ્રુટ</th><th>ભાવ</th><th>જથ્થો</th><th>₹</th></tr>${c.rows.map(r=>`<tr><td>${r.dt.slice(8)} ${DAYS[dow(r.dt)]}</td><td>${r.ben}</td><td><input class="nm" value="${esc(r.name)}" onchange="setFruitDay('${r.dt}','name',this.value)"></td><td><input ${NUMX} value="${r.rate||''}" onchange="setFruitDay('${r.dt}','rate',this.value)"></td><td>${f2(r.qty)}</td><td><b>${r.amt}</b></td></tr>`).join('')||'<tr><td colspan="6">સોમ/ગુરુની હાજરી નાખતાં જ અહીં આવશે</td></tr>'}</table></div>${pdfBtns('fruit')}${preview('fruit')}</div>`},
masala(){const c=calcMasala(YM);return`<div class="card"><h3>🌶️ મરીમસાલા, તલ અને ગોળ બિલ</h3><div class="info">પરિપત્ર બજેટ: <b>₹${f2(c.budS+c.budT)}</b> &nbsp; બિલ: <b>₹${c.total}</b></div>${headForm('vMasala','pMasala')}<br><div class="scroll"><table class="t"><tr><th>વસ્તુ</th><th>સવાર g</th><th>બપોર g</th><th>ભાવ ₹/Kg</th><th>Kg</th><th>₹</th><th></th></tr>${c.rows.map((r,i)=>`<tr><td><input class="nm" value="${esc(r.name)}" onchange="setRow('masala',${i},'name',this.value)"></td>${r.auto?'<td colspan="2">પરિપત્ર મુજબ</td>':['m','n'].map(f=>`<td><input ${NUMX} value="${r[f]}" onchange="setRow('masala',${i},'${f}',this.value)"></td>`).join('')}<td><input ${NUMX} value="${r.rate}" onchange="setRow('masala',${i},'rate',this.value)"></td><td>${f3(r.k)}</td><td><b>${r.amt}</b></td><td><button class="x" onclick="delRow('masala',${i})">✖</button></td></tr>`).join('')}</table></div><button class="btn lt" onclick="addRow('masala')">➕ વસ્તુ ઉમેરો</button>${pdfBtns('masala')}${preview('masala')}</div>`},
pulse(){const c=calcPulse(YM);return`<div class="card"><h3>🫘 મગ-તુવેર-ચણા બિલ</h3><div class="info">મળવાપાત્ર: <b>₹${f2(c.allowed)}</b> &nbsp; બિલ: <b>₹${f2(c.total)}</b></div>${c.total>c.allowed?'<div class="warn">બિલ મળવાપાત્ર રકમ કરતાં વધારે છે.</div>':''}${headForm('vPulse','noPulse','વાઉચર / બિલ નં.')}<br><table class="t"><tr><th>વસ્તુ</th><th>Kg</th><th>ભાવ ₹/Kg</th><th>₹</th></tr>${c.rows.map(r=>`<tr><td>${r.name}</td><td>${f3(r.kg)}</td><td><input ${NUMX} value="${r.rate||''}" placeholder="ભાવ" onchange="setPulse('${r.id}',this.value)"></td><td><b>${f2(r.amt)}</b></td></tr>`).join('')}</table>${pdfBtns('pulse')}${preview('pulse')}</div>`},
stock(){const s=stock(YM),inw=get('inward_'+YM,[]);return`<div class="card"><h3>➕ નવો સ્ટોક આવ્યો</h3><div class="g2"><label>તારીખ<input type="date" id="iD" value="${DT.startsWith(YM)?DT:YM+'-01'}"></label><label>વસ્તુ<select id="iI">${ITEMS.map(([i,n])=>`<option value="${i}">${n}</option>`).join('')}</select></label><label class="full">જથ્થો (કિલો)<input id="iQ" ${NUMX} placeholder="દા.ત. 25"></label></div><button class="btn gr" onclick="addInward()">ઉમેરો</button>${inw.map((x,k)=>`<div class="sum"><span>${dmy(x.dt)} — ${ITEMS.find(i=>i[0]===x.id)[1]}: <b>${x.qty} ગ્રામ</b></span><button class="x" onclick="delInward(${k})">✖</button></div>`).join('')}</div>
<div class="card"><h3>⚙️ સિલક — ${mName(YM)} (ગ્રામ)</h3><div class="scroll"><table class="t"><tr><th>વસ્તુ</th><th>ઉઘડતો</th><th>નવો</th><th>કુલ</th><th>વપરાશ</th><th>બચત</th></tr>${ITEMS.map(([i,n])=>`<tr><td><b>${n}</b></td><td><input type="number" value="${s[i].open}" onchange="setOpen('${i}',this.value)"></td><td>${s[i].added}</td><td>${s[i].total}</td><td>${s[i].used}</td><td style="color:${s[i].close<0?'#c62828':'#1b5e20'}"><b>${s[i].close}</b></td></tr>`).join('')}</table></div><p style="font-size:13px">ઉઘડતો સ્ટોક ગયા મહિનાની બચતમાંથી આપોઆપ આવે છે. જરૂર હોય તો જ બદલો.</p></div>`},
p4(){const sv=survey(YM);return`<div class="card"><h3>📦 પત્રક - ૪</h3>${pdfBtns('p4','📄 પત્રક-૪ PDF (17×12 ઇંચ)')}${preview('p4')}</div><div class="card"><h3>સર્વે વિગત</h3>${inp('સેક્ટર મિટિંગ તારીખ',billMeta(YM).meet,"setMeta('meet',this.value)",'type="date"')}<br><div class="scroll"><table class="t"><tr><th></th><th>સર્વે</th><th>લક્ષ્યાંક</th><th>સિદ્ધિ</th></tr>${SV.map((x,k)=>`<tr><td class="l"><b>${x}</b> ${['૬મા-૩વ','૬મા-૩વ','૬મા-૩વ','૩-૬વ','૩-૬વ','૩-૬વ','સગર્ભા','ધાત્રી','કિશોરી','કુલ'][k]}</td>${['s1','s2','s3'].map(s=>`<td><input inputmode="numeric" value="${esc(sv[s][x])}" onchange="setSurvey('${s}','${x}',this.value)"></td>`).join('')}</tr>`).join('')}</table></div></div>`},
all(){return`<div class="card"><h3>📋 All પત્રક-૪ (દિવસ વાઈસ)</h3>${pdfBtns('all')}<button class="btn lt" onclick="csvAll()">📥 Excel (CSV) ફાઇલ</button>${preview('all')}</div>`},
ben(){return`<div class="card"><h3>📊 લાભાર્થી અને વપરાશ</h3>${Object.keys(get('man_'+YM,{})).length?`<label style="margin-bottom:8px"><input type="checkbox" style="width:22px;height:22px;vertical-align:middle" ${useMan(YM)?'checked':''} onchange="setUseMan(this.checked)"> પત્રક 4 મેન્યુઅલ મુજબ ગણો</label>`:''}${pdfBtns('ben')}${preview('ben')}</div>`},
menu(){const g=o=>ITEMS.filter(([i])=>o[i]).map(([i,n])=>`${n} ${o[i]}g`).join(', ');return`<div class="card"><h3>📜 મેનુ (પરિપત્ર તા. ૨૩/૧૧/૨૦૨૬)</h3>${[1,2,3,4,5,6].map(d=>`<div class="info"><b>${DAYS[d]}વાર</b><br>🌅 <b>${MENU[d].mt}</b><br>${g(MENU[d].m)}<br>☀️ <b>${MENU[d].nt}</b><br>${g(MENU[d].n)}</div>`).join('')}</div>`},
set(){const p=prof(),f=(k,l,x='')=>inp(l,p[k],`setProf('${k}',this.value)`,x);return`<div class="card"><h3>👤 કેન્દ્રની વિગત (એક જ વાર)</h3><div class="g2">${f('awc','આંગણવાડી કેન્દ્રનું નામ')}${f('code','કોડ નંબર','inputmode="numeric"')}${f('name','કાર્યકરનું નામ')}${f('tal','ઘટક / તાલુકો')}${f('dist','જિલ્લો')}${f('mob','કાર્યકરનો મોબાઇલ','inputmode="tel"')}${inp('સેજાનું નામ',heads().seja,"setHead('seja',this.value)")}</div></div>
<div class="card"><h3>💾 બેકઅપ</h3><div class="warn">બધો ડેટા ફક્ત આ ફોનમાં રહે છે. ફોન બદલાય અથવા બ્રાઉઝરનો ડેટા સાફ થાય તો જતો રહે, એટલે દર મહિને બેકઅપ લો.</div><button class="btn gr" onclick="backup()">⬇️ બેકઅપ ફાઇલ લો</button><label class="btn lt" style="text-align:center">⬆️ બેકઅપ પાછું લાવો<input type="file" accept=".json,application/json" hidden onchange="restore(this)"></label></div>
<div class="card"><h3>🆕 નવું કેન્દ્ર</h3><div class="warn">આ ફોનમાં દેખાતો બધો ડેટા કાઢીને તમારા કેન્દ્ર માટે ખાલી એપ શરૂ થશે.</div><button class="btn lt" onclick="fresh()">ખાલી શરૂ કરો</button></div>`}
};
function setProf(k,v){const p=prof();p[k]=v.trim();put('profile',p);soon()}
function fresh(){if(!confirm('આ ફોનમાંનો બધો ડેટા કાઢી નાખવો છે? પહેલાં બેકઅપ લઈ લો.'))return;Object.keys(localStorage).filter(k=>k.startsWith(PRE)).forEach(k=>localStorage.removeItem(k));put('seeded',true);render();toast('ખાલી એપ તૈયાર છે')}
function pickDate(d){if(!d)return;DT=d;YM=d.slice(0,7);render()}
function saveDay(){
  const hol=$('hol').value.trim(),k='hajri_'+DT.slice(0,7),h=get(k,{}),v=i=>hol?0:Math.floor(num($(i).value));
  const r={hol,mb:v('mb'),mg:v('mg'),nb:v('nb'),ng:v('ng')};
  if(!hol&&!(r.mb+r.mg+r.nb+r.ng))return alert('બાળકોની સંખ્યા અથવા રજાનું કારણ નાખો.');
  if(!hol&&dow(DT)===0)return alert('રવિવારની હાજરી ગણાતી નથી. રજાનું કારણ લખો.');
  if(!hol&&DT>ymd(new Date())&&!confirm('આ તારીખ હજુ આવી નથી. તો પણ હાજરી સેવ કરવી છે?'))return;
  h[DT]=r;put(k,h);const s=dmy(DT),[y,m,d]=DT.split('-').map(Number),n=new Date(y,m-1,d+1);
  if(n<=new Date()&&n.getMonth()===m-1)DT=ymd(n);
  render();toast(s+' સેવ થઈ ગયું');
}
function delDay(d){if(!confirm(dmy(d)+' ની એન્ટ્રી કાઢી નાખવી છે?'))return;const h=get('hajri_'+YM,{});delete h[d];put('hajri_'+YM,h);render()}
function ownFruit(){return get('fruit_'+YM,null)||{...carry('fruit',YM),days:{}}}
function setFruit(k,v){const f=ownFruit();f[k]=k==='rate'?num(v):v.trim();put('fruit_'+YM,f);soon()}
function setFruitDay(d,k,v){const f=ownFruit();(f.days[d]??={})[k]=k==='rate'?num(v):v.trim();put('fruit_'+YM,f);soon()}
function setPulse(k,v){const p=carry('pulse',YM);p[k]=num(v);put('pulse_'+YM,p);soon()}
function setOpen(k,v){const o=get('open_'+YM,{});if(v==='')delete o[k];else o[k]=Math.round(+v||0);put('open_'+YM,o);soon()}
function addInward(){const dt=$('iD').value,qty=Math.round(num($('iQ').value)*1000);if(!dt||!qty)return alert('તારીખ અને જથ્થો નાખો.');const k='inward_'+dt.slice(0,7),l=get(k,[]);l.push({dt,id:$('iI').value,qty});l.sort((a,b)=>a.dt.localeCompare(b.dt));put(k,l);YM=dt.slice(0,7);render();toast('સ્ટોક ઉમેરાયો')}
function delInward(i){if(!confirm('આ આવક રદ કરવી છે?'))return;const l=get('inward_'+YM,[]);l.splice(i,1);put('inward_'+YM,l);render()}
function setSurvey(s,x,v){const o=survey(YM);o[s][x]=v.trim();put('survey_'+YM,o)}
function backup(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))o[k]=localStorage.getItem(k)}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'awc',data:o})],{type:'application/json'}));a.download=`anganwadi_backup_${ymd(new Date())}.json`;a.click()}
async function restore(el){try{const j=JSON.parse(await el.files[0].text());if(j.app!=='awc')throw 0;const ks=Object.keys(j.data).filter(k=>/^awc_[a-z]+(_\d{4}-\d\d)?$/.test(k));ks.forEach(k=>JSON.parse(j.data[k]));if(!confirm('અત્યારના ડેટાની જગ્યાએ બેકઅપ મૂકવું છે?'))return;Object.keys(localStorage).filter(k=>k.startsWith(PRE)).forEach(k=>localStorage.removeItem(k));ks.forEach(k=>localStorage.setItem(k,j.data[k]));render();toast('બેકઅપ પાછું આવી ગયું')}catch(e){alert('આ બેકઅપ ફાઇલ બરાબર નથી.')}}
function go(t){TAB=t;render();const h=document.querySelector('header').offsetHeight;scrollTo(0,t==='hajri'?0:$('main').offsetTop-h)}
/* redraw after an edit, once the tap that ended it has finished, and keep the cursor and scroll position */
let down=false,due=false,st0;addEventListener('pointerdown',()=>down=true,true);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>{down=false;if(due)soon()},true);
function soon(){due=true;clearTimeout(st0);if(!down)st0=setTimeout(()=>{due=false;const q=()=>[...$('main').querySelectorAll('input,select')],i=q().indexOf(document.activeElement),sc=[...document.querySelectorAll('.scroll,.pv')].map(e=>[e.scrollLeft,e.scrollTop]),y=scrollY;render();document.querySelectorAll('.scroll,.pv').forEach((e,k)=>{if(sc[k])[e.scrollLeft,e.scrollTop]=sc[k]});scrollTo(0,y);if(i>=0)q()[i]?.focus({preventScroll:true})},70)}
function render(){
  $('month').value=YM;$('hName').textContent=prof().name||prof().awc||'કાર્યકર';
  $('nav').innerHTML=NAV.map(([k,i,n])=>`<button class="${k===TAB?'on':''}" onclick="go('${k}')"><span>${i}</span>${n}</button>`).join('');
  $('main').innerHTML=(prof().awc||TAB==='set'?'':`<div class="warn">પહેલી વાર? <b>સેટિંગ</b>માં કેન્દ્રનું નામ ભરો.<button class="btn lt" onclick="go('set')">સેટિંગ ખોલો</button></div>`)+VIEWS[TAB]();
  fillPreviews();
}
$('top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('month').onchange=e=>{if(!e.target.value)return render();YM=e.target.value;const t=ymd(new Date());DT=t.startsWith(YM)?t:YM+'-01';render()};
render();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();
