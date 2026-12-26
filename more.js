'use strict';
/* Extra registers: manual Patrak-4, masala register, THR, MPR, Kapadvanj. Loaded before app.js; uses its helpers at call time. */

/* ---------- masala register ---------- */
const MR=[['shak','શાકભાજી',1],['marcha','મરચા',1],['haldar','હળદર',1],['rai','રાઈ',1],['mithu','મીઠું',1],['gol','ગોળ',1],['tal','તલ',0]];
/* vegetable, jaggery and sesame come from the menu so the register agrees with the bills */
function mrGram(w,s,i){
  if(i==='shak'||i==='gol'||i==='tal')return MENU[w][s][i]||0;
  if(s==='m'&&(w===3||(w===5&&i==='haldar')))return 0;
  return i==='mithu'?2:1;
}
function mrCalc(ym,depth=0){
  const u=usage(ym),inw=get('mreg_'+ym,{}),out={u,m:{},n:{},rows:{}};
  const prev=depth<24&&hasBefore(ym)?mrCalc(prevM(ym),depth+1):null;
  for(const s of['m','n'])for(const[i]of MR){
    let used=0,b=0,g=0;
    for(const dt of Object.keys(u.rows)){const r=u.h[dt],B=s==='m'?r.mb:r.nb,G=s==='m'?r.mg:r.ng,x=mrGram(dow(dt),s,i)*(B+G);((out.rows[dt]??={m:{},n:{}})[s])[i]=x;used+=x;if(x){b+=B;g+=G}}
    const open=prev?prev[s][i].close:0,typed=inw[s+'_'+i],auto=typed===undefined,add=auto?Math.max(0,used-open):Math.round(typed*1000);
    out[s][i]={open,add,auto,total:open+add,used,close:open+add-used,b,g};
  }
  return out;
}
function setMreg(k,v){const o=get('mreg_'+YM,{});if(v==='')delete o[k];else o[k]=num(v);put('mreg_'+YM,o);soon()}
const kg3=g=>f3(g/1000);
function mrFoot(){const p=prof();return`<div class="sg" style="margin-top:16px"><div>આંગણવાડી કાર્યકરની સહી: ______________ | નામ: ${bl(p.name)}</div><div>તારીખ: ______________</div><div>મુખ્ય સેવિકાની સહી: ______________ | નામ: ${bl(heads().ms)}</div></div>`}
function pgMrOne(ym,s){
  const c=mrCalc(ym),u=c.u,p=prof(),M=s==='m',I=MR.filter(x=>M||x[2]),T=c[s],bal=Object.fromEntries(I.map(([i])=>[i,T[i].total])),cost=M?u.mt*(RATE.spiceM+RATE.tal):u.nt*RATE.spiceN;
  const top=(l,f)=>`<tr><th colspan="7" class="rt">${l}</th>${I.map(([i])=>`<td colspan="3"><b>${kg3(T[i][f])}</b></td>`).join('')}</tr>`;
  let body='';
  for(let d=1;d<=daysIn(ym);d++){const dt=`${ym}-${pad(d)}`,w=dow(dt),r=u.h[dt]||{mb:0,mg:0,nb:0,ng:0};
    if(r.hol||w===0){body+=`<tr class="off"><td>${d}</td><td>${dmy(dt)}</td><td>${DAYS[w]}</td><td colspan="${4+I.length*3}">${esc(r.hol||'રવિવાર (રજા)')}</td></tr>`;continue}
    const b=M?r.mb:r.nb,g=M?r.mg:r.ng;
    body+=`<tr><td>${d}</td><td>${dmy(dt)}</td><td>${DAYS[w]}</td><td class="l">${M?MENU[w].mt:MENU[w].nt}</td><td>${b}</td><td>${g}</td><td><b>${b+g}</b></td>${I.map(([i])=>{const x=c.rows[dt]?.[s][i]||0;bal[i]-=x;return x?`<td>${mrGram(w,s,i)}g</td><td>${kg3(x)}</td><td><b>${kg3(bal[i])}</b></td>`:'<td>0</td><td>0</td><td>0</td>'}).join('')}</tr>`}
  const ft=(l,f)=>`<tr><td colspan="7" class="rt"><b>${l}</b></td>${I.map(([i])=>`<td colspan="3"><b>${f(T[i])}</b></td>`).join('')}</tr>`;
  return`<div class="pg w"><div class="ttl">${M?'સવારના નાસ્તાનું':'બપોરના ભોજનનું'} મરીમસાલા રજીસ્ટર (પરિપત્ર મુજબ) — માસ: ${mName(ym)}</div>
<div class="hd" style="border:1.2px solid #000;padding:5px;margin:0"><b>આંગણવાડી કેન્દ્ર: ${bl(p.awc)}</b><b>સેજાનું નામ: ${bl(heads().seja)}</b><b>${M?'સવાર ખર્ચ (₹0.88 + તલ ₹0.91)':'બપોર ખર્ચ (₹1.31)'}: ₹${f2(cost)}</b></div>
<table><tr><th colspan="7"></th>${I.map(x=>`<th colspan="3">${x[1]}</th>`).join('')}</tr>${top('ઊઘડતી સિલક (Kg) :','open')}${top('આ મહિનાની આવક (Kg) :','add')}${top('કુલ જથ્થો (Kg) :','total')}
<tr><th>ક્રમ</th><th>તારીખ</th><th>વાર</th><th>વાનગીનું નામ</th><th>કુમાર</th><th>કન્યા</th><th>કુલ</th>${I.map(()=>'<th>દર</th><th>વપ.(Kg)</th><th>સિલક</th>').join('')}</tr>${body}
<tr><td colspan="4" class="rt"><b>કુલ વપરાશ (કિ.ગ્રા.):</b></td>${(M?[u.mb,u.mg,u.mt]:[u.nb,u.ng,u.nt]).map(v=>`<td><b>${v}</b></td>`).join('')}${I.map(([i])=>`<td colspan="2"><b>${kg3(T[i].used)}</b></td><td><b>${kg3(T[i].close)}</b></td>`).join('')}</tr>
${ft('કુમાર લાભાર્થી:',x=>x.b)}${ft('કન્યા લાભાર્થી:',x=>x.g)}${ft('કુલ લાભાર્થી:',x=>x.b+x.g)}</table>${mrFoot()}</div>`;
}
function pgMrBoth(ym){
  const c=mrCalc(ym),u=c.u,p=prof(),P=MR.flatMap(([i,,b])=>b?[['m',i],['n',i]]:[['m',i]]),bal={},A=u.mt*(RATE.spiceM+RATE.tal),B=u.nt*RATE.spiceN;
  P.forEach(([s,i])=>bal[s+i]=c[s][i].total);
  const top=(l,f)=>`<tr><th colspan="10" class="rt">${l}</th>${P.map(([s,i])=>`<td colspan="2"><b>${kg3(c[s][i][f])}</b></td>`).join('')}</tr>`,ft=(l,f)=>`<tr><td colspan="10" class="rt"><b>${l}</b></td>${P.map(([s,i])=>`<td colspan="2"><b>${f(c[s][i])}</b></td>`).join('')}</tr>`;
  let body='';
  for(let d=1;d<=daysIn(ym);d++){const dt=`${ym}-${pad(d)}`,w=dow(dt),r=u.h[dt]||{mb:0,mg:0,nb:0,ng:0};
    if(r.hol||w===0){body+=`<tr class="off"><td>${d}</td><td>${dmy(dt)}</td><td>${DAYS[w]}</td><td colspan="${7+P.length*2}">${esc(r.hol||'રવિવાર (રજા)')}</td></tr>`;continue}
    body+=`<tr><td>${d}</td><td>${dmy(dt)}</td><td>${DAYS[w]}</td><td class="l">${MENU[w].mt}</td><td>${r.mb}</td><td>${r.mg}</td><td><b>${r.mb+r.mg}</b></td><td>${r.nb}</td><td>${r.ng}</td><td><b>${r.nb+r.ng}</b></td>${P.map(([s,i])=>{const x=c.rows[dt]?.[s][i]||0;bal[s+i]-=x;return x?`<td>${kg3(x)}</td><td><b>${kg3(bal[s+i])}</b></td>`:'<td>0</td><td>0</td>'}).join('')}</tr>`}
  return`<div class="pg w"><div class="ttl">સવાર અને બપોરનું સંયુક્ત મરીમસાલા રજીસ્ટર — માસ: ${mName(ym)}</div>
<div class="hd" style="border:1.2px solid #000;padding:5px;margin:0"><b>આંગણવાડી કેન્દ્ર: ${bl(p.awc)}</b><b>સેજાનું નામ: ${bl(heads().seja)}</b><b>સવાર ખર્ચ: ₹${f2(A)}</b><b>બપોર ખર્ચ: ₹${f2(B)}</b><b>કુલ ખર્ચ: ₹${f2(A+B)}</b></div>
<table><tr><th colspan="10"></th>${MR.map(x=>`<th colspan="${x[2]?4:2}">${x[1]}</th>`).join('')}</tr><tr><th colspan="10"></th>${P.map(([s])=>`<th colspan="2">${s==='m'?'સવાર':'બપોર'}</th>`).join('')}</tr>${top('ઊઘડતી સિલક (Kg) :','open')}${top('આવક (Kg) :','add')}${top('કુલ જથ્થો (Kg) :','total')}
<tr><th>ક્રમ</th><th>તારીખ</th><th>વાર</th><th>સવાર વાનગી</th><th>સ.કુ</th><th>સ.ક</th><th>સ.કુલ</th><th>બ.કુ</th><th>બ.ક</th><th>બ.કુલ</th>${P.map(()=>'<th>વપ.</th><th>સિલક</th>').join('')}</tr>${body}
<tr><td colspan="4" class="rt"><b>કુલ વપરાશ (કિ.ગ્રા.):</b></td>${[u.mb,u.mg,u.mt,u.nb,u.ng,u.nt].map(v=>`<td><b>${v}</b></td>`).join('')}${P.map(([s,i])=>`<td><b>${kg3(c[s][i].used)}</b></td><td><b>${kg3(c[s][i].close)}</b></td>`).join('')}</tr>
${ft('કુમાર લાભાર્થી:',x=>x.b)}${ft('કન્યા લાભાર્થી:',x=>x.g)}${ft('કુલ લાભાર્થી:',x=>x.b+x.g)}</table>${mrFoot()}</div>`;
}

/* ---------- THR ---------- */
const THR=[['a1','૬ માસ-૧ વર્ષ કુમાર'],['a2','૬ માસ-૧ વર્ષ કન્યા'],['a3','૬ માસ-૧ વર્ષ SUW કુમાર'],['a4','૬ માસ-૧ વર્ષ SUW કન્યા'],['b1','૧-૩ વર્ષ કુમાર'],['b2','૧-૩ વર્ષ કન્યા'],['b3','૧-૩ વર્ષ SUW કુમાર'],['b4','૧-૩ વર્ષ SUW કન્યા'],['c1','૩-૬ વર્ષ SUW કુમાર'],['c2','૩-૬ વર્ષ SUW કન્યા'],['sag','સગર્ભા'],['dha','ધાત્રી'],['kis','કિશોરી']];
const PK=[['bal','બાલશક્તિ'],['mat','માતૃશક્તિ'],['pur','પૂર્ણાશક્તિ']];
function thrStock(ym,depth=0){
  const s=get('thrstock_'+ym,{}),D=Object.values(get('thrday_'+ym,{})),out={};
  let earlier=false;for(let i=0;i<localStorage.length;i++){const m=/^awc_thr(?:stock|day)_(.*)$/.exec(localStorage.key(i));if(m&&m[1]<ym)earlier=true}
  const prev=earlier&&depth<24?thrStock(prevM(ym),depth+1):null;
  for(const[k]of PK){const open=s['o_'+k]??(prev?prev[k].close:0),add=s['a_'+k]||0,used=D.reduce((t,r)=>t+(r.hol?0:r[k]||0),0);out[k]={open,add,total:open+add,used,close:open+add-used}}
  return out;
}
function setThrStock(k,v){const s=get('thrstock_'+YM,{});if(v==='')delete s[k];else s[k]=Math.round(num(v));put('thrstock_'+YM,s);soon()}
function saveThr(){
  const ym=DT.slice(0,7),D=get('thrday_'+ym,{}),hol=$('tHol').value.trim(),r={hol};
  if(!hol&&dow(DT)===0)return alert('રવિવાર છે. રજાનું કારણ લખો.');
  [...THR,...PK].forEach(([k])=>r[k]=hol?0:Math.floor(num($('t_'+k).value)));D[DT]=r;let n=0;
  const H=get('hajri_'+ym,{});
  if(DT.endsWith('-01')&&!hol&&confirm('આ જ સંખ્યા મહિનાના બાકીના ખાલી દિવસોમાં પણ ભરવી છે?\n(રવિવાર, રજા અને ભરેલા દિવસ બદલાશે નહીં. પેકેટ વપરાશ 0 રહેશે.)'))
    for(let d=2;d<=daysIn(ym);d++){const x=`${ym}-${pad(d)}`;if(dow(x)&&!D[x]){D[x]=H[x]?.hol?{hol:H[x].hol}:{...r,bal:0,mat:0,pur:0};n++}}
  put('thrday_'+ym,D);render();toast(n?`સેવ થયું, બીજા ${n} દિવસ ભરાયા`:'THR સેવ થયું');
}
function pgThr(ym){
  const D=get('thrday_'+ym,{}),st=thrStock(ym),p=prof(),sum=Array(18).fill(0);let body='';
  for(let d=1;d<=daysIn(ym);d++){const dt=`${ym}-${pad(d)}`,w=dow(dt),r=D[dt]||{};
    if(r.hol||w===0){body+=`<tr class="off"><td>${d}</td><td>${DAYS[w]}</td><td colspan="33">${esc(r.hol||'રવિવાર (રજા)')}</td></tr>`;continue}
    const g=k=>r[k]||0,A=g('a1')+g('a2')+g('a3')+g('a4'),B=g('b1')+g('b2')+g('b3')+g('b4'),V=[g('a1'),g('a2'),g('a3'),g('a4'),A,g('b1'),g('b2'),g('b3'),g('b4'),B,A+B,g('c1'),g('c2'),g('c1')+g('c2'),g('sag'),g('dha'),g('kis'),g('sag')+g('dha')+g('kis')];
    V.forEach((v,i)=>sum[i]+=v);
    body+=`<tr><td><b>${d}</b></td><td>${DAYS[w]}</td>${V.map((v,i)=>`<td>${[4,9,10,13,17].includes(i)?`<b>${v}</b>`:v}</td>`).join('')}${PK.map(([k])=>`<td colspan="3"></td><td>${g(k)||''}</td><td></td>`).join('')}</tr>`}
  const K='<th>કુમાર</th><th>કન્યા</th>',S=k=>[st[k].open,st[k].add,st[k].total,st[k].used,st[k].close];
  return`<div class="pg w"><div class="ttl">T.H.R. ટેક હોમ રેશન પત્રક — માસ / વર્ષ: ${mName(ym)}</div><div class="hd" style="border:1.2px solid #000;padding:5px;margin:0"><b>આંગણવાડી કેન્દ્ર: ${bl(p.awc)} (કોડ: ${bl(p.code,'____')})</b><b>જિલ્લો / ઘટક: ${esc(p.dist)} / ${esc(p.tal)}</b><b>કાર્યકરનું નામ: ${bl(p.name)}</b></div>
<table><tr><th rowspan="3">તા.</th><th rowspan="3">વાર</th><th colspan="5">૬ માસ થી ૧ વર્ષ</th><th colspan="6">૧ થી ૩ વર્ષ</th><th colspan="3">૩ થી ૬ વર્ષ (SUW)</th><th colspan="4">સગર્ભા / ધાત્રી / કિશોરી</th>${PK.map(x=>`<th colspan="5">${x[1]}</th>`).join('')}</tr>
<tr><th colspan="2">સામાન્ય</th><th colspan="2">SUW</th><th rowspan="2">કુલ<br>(6m-1y)</th><th colspan="2">સામાન્ય</th><th colspan="2">SUW</th><th rowspan="2">કુલ<br>(1-3y)</th><th rowspan="2">કુલ<br>(6m-3y)</th><th rowspan="2">કુમાર</th><th rowspan="2">કન્યા</th><th rowspan="2">કુલ</th><th rowspan="2">સગર્ભા</th><th rowspan="2">ધાત્રી</th><th rowspan="2">કિશોરી</th><th rowspan="2">કુલ</th>${'<th>ઉઘડતી</th><th>આવેલ</th><th>કુલ</th><th>વપરાશ</th><th>બચત</th>'.repeat(3)}</tr>
<tr>${K.repeat(4)}${PK.map(([k])=>`<td>${st[k].open}</td><td>${st[k].add}</td><td><b>${st[k].total}</b></td><td>-</td><td><b>${st[k].total}</b></td>`).join('')}</tr>${body}
<tr><td colspan="2"><b>કુલ</b></td>${[...sum,...PK.flatMap(([k])=>S(k))].map(v=>`<td><b>${v}</b></td>`).join('')}</tr></table>
<div class="sg" style="margin-top:12px;align-items:flex-end"><table style="width:480px"><tr><th colspan="6">ટેક હોમ રેશન (સ્ટોક સમરી)</th></tr><tr><th>વસ્તુ</th><th>ઉઘડતી</th><th>આવેલ</th><th>કુલ</th><th>વપરાશ</th><th>બચત</th></tr>${PK.map(([k,n])=>`<tr><td class="l"><b>${n}</b></td>${S(k).map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table><b>આં.વા. કાર્યકરની સહી : ______________________</b></div></div>`;
}

/* ---------- Kapadvanj formats ---------- */
const KP=[['wheat','સત્વ આટા','મળેલ',[30,50]],['rice','ચોખા','મળેલ',[30,50]],['oil','તેલ','મળેલ',[5,7,8]],['tuver','તુવેરદાળ','ખરીદી',[15,20]],['mug','મગ','ખરીદી',[10,15]],['chana','ચણા','ખરીદી',[20,10,15]],['chanalot','ચણાદાળ','ખરીદી',[10,30]]];
const KL=[['wheat','સત્વ આટા',[30,50]],['rice','ચોખા',[30,50]],['oil','તેલ',[5,7,8]],['tuver','તુવેરદાળ',[15,20]],['mug','મગ',[10,15]],['chana','ચણા',[10,15,20]],['chanalot','ચણાદાળ',[10,30]],['shak','શાકભાજી',[5,10,15,20]],['tal','તલ',[5,6,7]],['gol','ગોળ',[5,10]]];
function pgKap(ym){
  const u=usage(ym),st=stock(ym,0,u),p=prof(),h=heads(),sv=survey(ym),inw=get('inward_'+ym,[]),bal={},T={},c0={v:5};KP.forEach(([i,,,sl])=>{bal[i]=st[i].open;T[i]=Object.fromEntries(sl.map(g=>[g,0]))});
  const sr=k=>SV.map(x=>`<td>${esc(sv[k][x])}</td>`).join('');let body='',ben=0;
  for(let d=1;d<=daysIn(ym);d++){const dt=`${ym}-${pad(d)}`,w=dow(dt),r=u.h[dt]||{mb:0,mg:0,nb:0,ng:0},x=u.rows[dt],add={};inw.filter(e=>e.dt===dt).forEach(e=>add[e.id]=(add[e.id]||0)+e.qty);KP.forEach(([i])=>bal[i]+=add[i]||0);
    const hd=`<td><b>${d}</b></td><td>${pad(d)}/${ym.slice(5)}</td><td>${DAYS[w]}</td>`;
    if(r.hol||w===0){body+=`<tr class="off">${hd}<td colspan="31">${esc(r.hol||'રવિવાર (જાહેર રજા)')}</td></tr>`;continue}
    const mt=r.mb+r.mg,nt=r.nb+r.ng;ben+=Math.max(mt,nt);
    body+=`<tr>${hd}<td><b>${mt===nt?mt:mt+'/'+nt}</b></td>${KP.map(([i,,,sl])=>{const a=x?.m[i]||0,b=x?.n[i]||0,S={};if(a)S[MENU[w].m[i]]=a;if(b)S[MENU[w].n[i]]=(S[MENU[w].n[i]]||0)+b;bal[i]-=a+b;return sl.map(g=>{T[i][g]+=S[g]||0;return`<td>${S[g]||''}</td>`}).join('')+(a+b||add[i]?`<td><b>${a+b}</b></td><td><b>${bal[i]}</b>${add[i]?` (+${add[i]})`:''}</td>`:'<td></td><td></td>')}).join('')}</tr>`}
  return`<div class="pg w"><table><tr><th colspan="3">ગુજરાત સરકાર દ્વારા સંચાલિત આંગણવાડી કેન્દ્રનું માસિક પત્રક</th><th colspan="11">પૂરક પોષણ મેળવતા લાભાર્થીઓની વિગતો</th></tr>
<tr><td class="l"><b>જિલ્લો - તાલુકો :</b> ${esc(p.dist)} - ${esc(p.tal)}</td><td class="l"><b>આંગણવાડી કેન્દ્રનું નામ :</b> ${esc(p.awc)}</td><td class="l"><b>માસ / વર્ષ :</b> ${mName(ym)}</td><th rowspan="2">લાભાર્થી વિગતો :</th><th colspan="3">૬ માસથી ૩ વર્ષ</th><th colspan="3">૩ થી ૬ વર્ષ</th><th rowspan="2">સગર્ભા</th><th rowspan="2">ધાત્રી</th><th rowspan="2">કિશોરી</th><th rowspan="2">કુલ</th></tr>
<tr><td class="l"><b>ગામનું નામ :</b> ${esc(h.gam)}</td><td class="l"><b>આંગણવાડી કાર્યકરનું નામ :</b> ${esc(p.name)}</td><td class="l"><b>આંગણવાડી કેન્દ્ર નંબર :</b> ${esc(p.code)}</td>${'<th>કુમાર</th><th>કન્યા</th><th>કુલ A+B</th>'.repeat(2)}</tr>
<tr><td rowspan="2" class="l"><b>ક્ષેત્ર / સેક્ટર :</b> ${esc(h.sector)}</td><td rowspan="2" class="l"><b>આંગણવાડી કાર્યકરનો મોબાઇલ નંબર :</b> ${esc(p.mob)}</td><td rowspan="2" class="l"><b>ઘટક :</b> ${esc(p.tal)}<br><b>સેજો :</b> ${esc(h.seja)}</td><td class="l"><b>સર્વે મુજબ નોંધાયેલ લાભાર્થી :</b></td>${sr('s1')}</tr>
<tr><td class="l"><b>રજી.માં નોંધાયેલ પુરક પોષણની દૈનિક લાભાર્થીઓનો લક્ષ્યાંક:</b></td>${sr('s2')}</tr><tr><td colspan="3"></td><td class="l"><b>માસના અંતે લક્ષ્યાંક સામે મેળવેલ સિદ્ધી ૧૫ થી વધુ દિવસ લાભ લીધેલ :</b></td>${sr('s3')}</tr></table>
<table style="margin-top:-1px"><tr><th rowspan="3">અ.<br>નં.</th><th rowspan="3">તારીખ</th><th rowspan="3">વાર</th><th rowspan="3">૩ થી ૬<br>વર્ષ<br>બાળકો</th>${KP.map(([i,n,l,sl])=>`<th colspan="${sl.length+2}" class="l">${n} : ઉઘાડતો : ${st[i].open}<br>${l} : ${st[i].added} (કુલ: ${st[i].total})</th>`).join('')}</tr><tr>${KP.map(([,,,sl])=>sl.map(g=>`<th>${g} ગ્રામ<br>વ.</th>`).join('')+'<th>કુલ<br>વપરાશ</th><th>બચત</th>').join('')}</tr><tr>${KP.map(([,,,sl])=>[...sl,0,0].map(()=>`<th>${c0.v++}</th>`).join('')).join('')}</tr>${body}
<tr><td colspan="3"><b>કુલ</b></td><td><b>${ben}</b></td>${KP.map(([i,,,sl])=>[...sl.map(g=>T[i][g]),u.m[i]+u.n[i],bal[i]].map(v=>`<td><b>${v}</b></td>`).join('')).join('')}</tr></table>
<table style="margin-top:5px"><tr><td class="l"><b>મુખ્ય સેવિકા નામ :</b> ${esc(h.ms)}</td><td class="l"><b>તારીખ :</b> ___ / ___ / ${ym.slice(0,4)}</td><td class="l"><b>ગ્રુપ :</b> ${esc(h.group)}</td><td class="l"><b>આંગણવાડી કાર્યકરનું નામ :</b> ${esc(p.name)}</td></tr><tr><td colspan="2" class="l" style="height:34px"><b>મુખ્ય સેવિકા સહી :</b> ___________________________</td><td colspan="2" class="l"><b>આંગણવાડી કાર્યકરની સહી :</b> ___________________________</td></tr></table></div>`;
}
function pgKapBen(ym){
  const u=usage(ym),st=stock(ym,0,u),p=prof(),rows=KL.map(([i,n,sl],k)=>{
    const S=Object.fromEntries(sl.map(g=>[g,[0,0,0,0,0]])),T=[0,0,0,0,0];
    for(const dt of Object.keys(u.rows)){const w=dow(dt),r=u.h[dt],x=u.rows[dt];if(x.m[i]){const s=S[MENU[w].m[i]];s[0]+=r.mb;s[1]+=r.mg;s[4]+=x.m[i]}if(x.n[i]){const s=S[MENU[w].n[i]];s[2]+=r.nb;s[3]+=r.ng;s[4]+=x.n[i]}}
    const cells=v=>`<td>${v[0]}</td><td>${v[1]}</td><td><b>${v[0]+v[1]}</b></td><td>${v[2]}</td><td>${v[3]}</td><td><b>${v[2]+v[3]}</b></td><td><b>${v[0]+v[1]+v[2]+v[3]}</b></td><td><b>${v[4]} ગ્રામ</b></td>`;
    return sl.map((g,j)=>{S[g].forEach((v,q)=>T[q]+=v);return`<tr>${j?'':`<td rowspan="${sl.length+1}">${k+1}</td><td rowspan="${sl.length+1}" class="l"><b>${n}</b></td>`}<td><b>${g} ગ્રામ</b></td>${cells(S[g])}${j?'':`<td rowspan="${sl.length+1}"><b>${st[i].total-u.m[i]-u.n[i]} ગ્રામ</b></td>`}</tr>`}).join('')+`<tr style="background:#eee"><td><b>કુલ ટોટલ</b></td>${cells(T)}</tr>`}).join('');
  const f=u.fb+u.fg;
  return`<div class="pg"><h2 style="font-size:17px">ગ્રામ સ્લેબ વાઇઝ લાભાર્થી અને વપરાશ રિપોર્ટ</h2><div class="hd"><b>ઘટક : ${bl(p.tal)}</b><b>સેજો : ${bl(heads().seja)}</b><b>કેન્દ્ર : ${bl(p.awc)}</b><b>માસ : ${mName(ym)}</b></div><table class="sm"><tr><th rowspan="2">ક્રમ</th><th rowspan="2">વસ્તુનું નામ</th><th rowspan="2">ગ્રામ સ્લેબ</th><th colspan="3">સવાર લાભાર્થી</th><th colspan="3">બપોર લાભાર્થી</th><th rowspan="2">કુલ લાભાર્થી</th><th rowspan="2">સ્લેબ વપરાશ</th><th rowspan="2">બાકી સિલક</th></tr><tr>${'<th>કુમાર</th><th>કન્યા</th><th>કુલ</th>'.repeat(2)}</tr>${rows}<tr><td>11</td><td class="l"><b>ફ્રુટ (સોમ/ગુરુ)</b></td><td><b>₹6.25 / દિ.</b></td><td>${u.fb}</td><td>${u.fg}</td><td><b>${f}</b></td><td>0</td><td>0</td><td>0</td><td><b>${f}</b></td><td><b>₹${f2(f*RATE.fruit)}</b></td><td>-</td></tr></table></div>`;
}

/* ---------- MPR (7 pages) ---------- */
/* cell codes: '#id' number, '$id' text, '=id' automatic total, anything else is a label; [label,colspan,rowspan] in headers */
const MSUM={};
const addSum=(t,...a)=>MSUM[t]=a;
['0_6','6_1','1_3','3_6'].forEach(k=>addSum(`s1_${k}_t`,`s1_${k}_m`,`s1_${k}_f`));addSum('s1_k_all','s1_k_11_14','s1_k_15_18');
['sag','dha','k6'].forEach(k=>{addSum(`p3_${k}_sv_t`,`p3_${k}_sv`);addSum(`p3_${k}_rg_t`,`p3_${k}_rg`);addSum(`p3_${k}_tot`,`p3_${k}_14`,`p3_${k}_20`,`p3_${k}_21`)});
['6m','1y','3y'].forEach(k=>{for(const s of['sv','rg'])addSum(`p3_${k}_${s}_t`,`p3_${k}_${s}_b`,`p3_${k}_${s}_g`);for(const s of'bg')addSum(`p3_${k}_tot_${s}`,`p3_${k}_14_${s}`,`p3_${k}_20_${s}`,`p3_${k}_21_${s}`)});
['lb','sb'].forEach(k=>addSum(k+'_t',k+'_m',k+'_f'));['pse_r','pse_a','sr_6_3','sr_3_6','dr_6_3','dr_3_6'].forEach(k=>addSum(k+'_t',k+'_m',k+'_f'));
['reg','wt','grn','yel','red'].forEach(k=>[3,6,9].forEach(n=>addSum(`g_${k}_${n}`,`g_${k}_${n-2}`,`g_${k}_${n-1}`)));
function mprVals(ym){
  const p=prof(),h=heads(),d=usage(ym).days||'',v={tal:p.tal,dist:p.dist,seja:h.seja,gam:h.gam,worker:p.name,code:p.code,open_days:d,snp_days:d,...get('mpr_'+ym,{})};
  for(const t in MSUM)v[t]=MSUM[t].reduce((s,k)=>s+(+v[k]||0),0);return v;
}
function setMpr(el){const o=get('mpr_'+YM,{});o[el.dataset.m]=el.type==='checkbox'?el.checked:el.value.trim();put('mpr_'+YM,o);const v=mprVals(YM);document.querySelectorAll('[data-t]').forEach(e=>e.textContent=v[e.dataset.t])}
function mprPages(ym,edit){
  const v=mprVals(ym);
  const F=(c,line)=>{const k=c.slice(1);
    if(c[0]==='=')return`<b data-t="${k}">${v[k]}</b>`;
    if(c[0]==='?')return edit?`<input type="checkbox" data-m="${k}" ${v[k]?'checked':''} onchange="setMpr(this)">`:v[k]?'☑':'☐';
    if(edit)return`<input ${c[0]==='#'?'type="number" inputmode="numeric" min="0" class="n"':'class="s"'} data-m="${k}" value="${esc(v[k])}" onchange="setMpr(this)">`;
    return line?`<b class="ul">${esc(v[k])||'&nbsp;'}</b>`:`<b>${esc(v[k])||'&nbsp;'}</b>`};
  const isF=c=>/^[#$=?][a-z]/.test(c);
  const T=(head,...body)=>`<div class="scroll"><table>${head.map(r=>`<tr>${r.map(c=>Array.isArray(c)?`<th colspan="${c[1]||1}" rowspan="${c[2]||1}">${c[0]}</th>`:`<th>${c}</th>`).join('')}</tr>`).join('')}${body.map(r=>`<tr>${r.map((c,i)=>isF(c)?`<td>${F(c)}</td>`:`<td class="${i?'':'l'}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const P=t=>`<div class="ln">${t.replace(/\{([#$=?][\w]+)\}/g,(_,c)=>F(c,true))}</div>`,H=t=>`<div class="sec">${t}</div>`,Q=(p,n,t='#')=>Array.from({length:n},(_,i)=>`${t}${p}${i+1}`);
  const KK=['કુમાર','કન્યા'],PS=['પુરૂષ','સ્ત્રી'],r=(a,n)=>Array(n).fill(a).flat(),w=k=>['-',`#p3_${k}_sv`,`=p3_${k}_sv_t`,'-',`#p3_${k}_rg`,`=p3_${k}_rg_t`,'-',`#p3_${k}_14`,'-',`#p3_${k}_20`,'-',`#p3_${k}_21`,'-',`=p3_${k}_tot`],c=k=>[`#p3_${k}_sv_b`,`#p3_${k}_sv_g`,`=p3_${k}_sv_t`,`#p3_${k}_rg_b`,`#p3_${k}_rg_g`,`=p3_${k}_rg_t`,...['14','20','21'].flatMap(d=>[`#p3_${k}_${d}_b`,`#p3_${k}_${d}_g`]),`=p3_${k}_tot_b`,`=p3_${k}_tot_g`],s=k=>['-',`#p3_${k}_sv`,'-','-',`#p3_${k}_rg`,'-','-',`#p3_${k}_14`,'-',`#p3_${k}_20`,'-',`#p3_${k}_21`,'-',`#p3_${k}_tot`],G=k=>[1,2,3,4,5,6,7,8,9].map(n=>`${n%3?'#':'='}g_${k}_${n}`);
  const pages=[
`<h2>માસિક પ્રગતિ અહેવાલ</h2><div style="text-align:center">સંકલિત બાળવિકાસ સેવા (આઈ.સી.ડી.એસ.) — આંગણવાડી કાર્યકરનો</div>`+P(`ઘટક : {$tal} જિલ્લો : {$dist} માસ : <b>${mName(ym)}</b><br>સેજાનું નામ : {$seja} ગામનું નામ : {$gam}<br>આંગણવાડી કાર્યકરનું નામ : {$worker} કોડ નંબર : {$code}<br>તેડાગરનું નામ : {$tedagar} વિસ્તારનું નામ : {$area}<br>માસ દરમ્યાન આંગણવાડી કેટલા દિવસ ખોલવામાં આવી : {#open_days}`)
+H('(૧) આંગણવાડી વિસ્તારની માહિતી')+P('વસ્તી : {#pop_tot} પુરૂષ : {#pop_m} સ્ત્રી : {#pop_f} કુલ : {#pop_all}')
+T([[['બાળકો',1,2],['૬ માસથી નીચેના',1,2],['૬ માસથી ૧ વર્ષ',1,2],['૧ થી ૩ વર્ષ',1,2],['૩ થી ૬ વર્ષ',1,2],['કિશોરી સર્વે મુજબ',2],['શાળાએ જતી',2],['શાળાએ ન જતી',2]],r(['૧૧-૧૪','૧૫-૧૮'],3)],['<b>પુરૂષો</b>','#s1_0_6_m','#s1_6_1_m','#s1_1_3_m','#s1_3_6_m',...r('-',6)],['<b>સ્ત્રી</b>','#s1_0_6_f','#s1_6_1_f','#s1_1_3_f','#s1_3_6_f','#s1_k_11_14','#s1_k_15_18','#s1_ks_11_14','#s1_ks_15_18','#s1_kns_11_14','#s1_kns_15_18'],['<b>કુલ</b>','=s1_0_6_t','=s1_6_1_t','=s1_1_3_t','=s1_3_6_t','કુલ કિશોરી','=s1_k_all','','','',''])
+P('સગર્ભા : {#s1_sag} ધાત્રી (પ્રથમ ૬ માસ સુધીના) : {#s1_dha}')
+H('(૨) માસ દરમ્યાન નોંધાયેલ જન્મ અને મરણ')+P('જીવિત જન્મ : પુ. {#lb_m} સ્ત્રી {#lb_f} (BPL: {$lb_bpl}) કુલ {=lb_t}<br>મૃત જન્મ : પુ. {#sb_m} સ્ત્રી {#sb_f} કુલ {=sb_t}')
+T([[['૧ વર્ષથી નીચેના મૃત્યુ',2],['૧ થી ૩ વર્ષ મૃત્યુ',2],['૩ થી ૬ વર્ષ મૃત્યુ',2]],r(PS,3)],['#d_0_1_m','#d_0_1_f','#d_1_3_m','#d_1_3_f','#d_3_6_m','#d_3_6_f'])
+P('સગર્ભાવસ્થા અને પ્રસુતિના કારણે મહિલા મૃત્યુ : {#mat_death} પૂરક પોષણ કેટલા દિવસ આપ્યું : {#snp_days}')
+H('(૩) પૂરક પોષણ (પત્રક-૪ માં જશે)')+T([[['લાભાર્થીઓ',1,2],['સર્વે મુજબ કુલ',3],['રજીસ્ટરમાં નોંધાયેલ',3],['૧ થી ૧૪ દિવસ',2],['૧૫ થી ૨૦ દિવસ',2],['૨૧ થી વધુ દિવસ',2],['કુલ લાભાર્થી',2]],[...r([...KK,'કુલ'],2),...r(KK,4)]],['(૧) સગર્ભા સ્ત્રીઓ',...w('sag')],['(૨) ધાત્રી માતા',...w('dha')],['(૩) ૬ માસથી ૧ વર્ષ',...c('6m')],['(૪) ૧ થી ૩ વર્ષ',...c('1y')],['(૫) ૩ થી ૬ વર્ષ',...c('3y')],['(૬) કિશોરી કુલ સર્વે મુજબ',...w('k6')],['(૭) શાળાએ જતી ૧૧-૧૪ / ૧૫-૧૮',...s('k7')],['(૮) શાળાએ ન જતી ૧૧-૧૪ / ૧૫-૧૮',...s('k8')]),
T([[['ઉંમર',1,2],['સીંગલ રેશન',3],['ડબલ રેશન',3]],r([...PS,'કુલ'],2)],...[['(૧) ૬ માસથી ૩ વર્ષ','6_3'],['(૨) ૩ થી ૬ વર્ષ','3_6']].map(([n,k])=>[n,...['sr','dr'].flatMap(x=>[`#${x}_${k}_m`,`#${x}_${k}_f`,`=${x}_${k}_t`])]))
+H('(૪) પોષણ સ્તરનું વર્ગીકરણ (ગ્રેડીંગ)')+T([[['વિગત',1,2],['૦ માસથી ૧ વર્ષ',3],['૧૨ માસથી ૩ વર્ષ',3],['૩ થી ૫ વર્ષ',3]],r([...PS,'કુલ'],3)],['બાળકોની રજીસ્ટર સંખ્યા',...G('reg')],['વજન કરાવેલ બાળકો',...G('wt')],['લીલા (સામાન્ય)',...G('grn')],['પીળા (મધ્યમ)',...G('yel')],['લાલ (અતિ)',...G('red')])
+H('(૫) પૂર્વ પ્રાથમિક શિક્ષણ')+P('માસ દરમ્યાન કેટલા દિવસ શિક્ષણ આપ્યું : {#pse_days}')+T([['વિગત',...PS,'કુલ']],['રજીસ્ટરમાં નોંધાયેલ બાળકો (૩ થી ૬ વર્ષ)','#pse_r_m','#pse_r_f','=pse_r_t'],['૧૫ કે વધુ દિવસ હાજર રહેલ બાળકો','#pse_a_m','#pse_a_f','=pse_a_t'])
+P('(અ) દિવસમાં ફાળવેલ સમય : {?pse_t30} ૩૦ મિનિટ &nbsp; {?pse_t60} ૧ કલાક &nbsp; {?pse_t90} દોઢ કલાક<br>(બ) શિક્ષણ સામગ્રી / રમકડાં આપ્યાં : {?pse_toy1} હંમેશા &nbsp; {?pse_toy2} કોઈ કોઈવાર &nbsp; {?pse_toy3} ભાગ્યેજ')
+H('(૬) આરોગ્ય અને પોષણ વિષયક શિક્ષણ')+T([['વિગત','સંખ્યા']],['(અ) આરોગ્ય શિક્ષણની કામગીરી કેટલીવાર ગોઠવી','#he_1'],['(બ) કુલ કેટલી મહિલાઓએ ભાગ લીધો','#he_2'],['(ક) દ્રશ્ય શ્રાવ્ય સાધનનો ઉપયોગ કેટલીવાર','#he_3'],['(ડ) આરોગ્ય કર્મચારીઓની હાજરી કેટલીવાર','#he_4']),
H('(૭) ગૃહ મુલાકાતોની વિગત')+P('કાર્યકર દ્વારા : {#hv_aww} મુખ્ય સેવિકા દ્વારા : {#hv_ms} સી.ડી.પી.ઓ. / એ.સી.ડી.પી.ઓ. દ્વારા : {#hv_cdpo}')+T([['કર્મચારી / અધિકારી','૧ વાર નહીં','૧ વાર','૨ વાર','૨ થી વધુ']],...['સી.ડી.પી.ઓ.','મુખ્ય સેવિકા','એ.એન.એમ.','લેડી હેલ્થ વિઝીટર / ફિ.હે. સુપરવાઈઝર','મેડીકલ ઓફિસર','અન્ય'].map((n,i)=>[n,...[0,1,2,3].map(j=>`$v${i+1}_${j}`)]))
+T([['કેન્દ્રની સંયુક્ત મુલાકાત','વિગત']],['તબીબી અધિકારી સાથે સી.ડી.પી.ઓ. / આસી. સી.ડી.પી.ઓ.','$jv_1'],['આઈ.સી.ડી.એસ. સુપરવાઈઝર સાથે એ.એન.એમ. / ફિ.હે. સુપરવાઈઝર','$jv_2'])
+P('મહિલા મંડળ છે? (હા/ના) {$mm_1} બેઠક યોજાઈ હતી? (હા/ના) {$mm_2} ભાગ લીધેલ મહિલાઓ : {#mm_3}')
+H('(અ) લાભાર્થીઓની આરોગ્ય તપાસ')+T([['વિગત','૦ થી ૩ વર્ષ','૩ થી ૬ વર્ષ','સગર્ભા','ધાત્રી','કિશોરી']],['પુરૂષ','#hc_m_03','#hc_m_36','-','-','-'],['સ્ત્રી','#hc_f_03','#hc_f_36','#hc_sag','#hc_dha','#hc_kis'])
+T([[['વિગત',1,2],['પ્રા. આ. કેન્દ્ર',2],['સા. આ. કેન્દ્ર',2],['પેટા કેન્દ્ર',2]],r(['૦-૩','૩-૬'],3)],['પુરૂષ',...Q('phc_',12).slice(0,6)],['સ્ત્રી',...Q('phc_',12).slice(6)]),
H('(બ) રીફર કરેલ લાભાર્થીઓની વિગત')+T([['લાભાર્થીનું નામ','જ.તા.','ઉંમર','વજન','રીફર કરેલ સ્થળ','રીફર તારીખ','રોકાયા તારીખ','કેટલા દિવસ']],Q('ref1_',8,'$'),Q('ref2_',8,'$'))
+P('સંપૂર્ણ રસી સુરક્ષિત બાળકો — માસ દરમ્યાન : {#imm_m} વર્ષ દરમ્યાન : {#imm_y}<br>ઝાડા ઉલ્ટી / અતિસાર થયેલ બાળકો : {#diarrhea}')
+H('૧. અનુસૂચિત જાતિ અને જનજાતિની માહિતી')+T([[['વિગત',1,2],['૦ થી ૧ વર્ષ',2],['૧ થી ૩ વર્ષ',2],['૩ થી ૬ વર્ષ',2],['સગર્ભા',1,2],['ધાત્રી',1,2]],r(['સ્ત્રી','પુરૂષ'],3)],['૧. અનુ. જાતિ',...Q('sc_',8)],['૨. અનુ. જનજાતિ',...Q('st_',8)],['૩. લઘુમતિ',...Q('min_',8)])
+H('૨. ૬ માસથી ૬ વર્ષ — પૂરક પોષણ મેળવેલ')+T([[['વિગત',1,2],['૬ માસ-૩ વર્ષ રજી.',2],['૧૫ દિવસ લાભ',2],['૩-૬ વર્ષ રજી.',2],['૧૫ દિવસ લાભ',2],['સગર્ભા',2],['ધાત્રી',2],['કિશોરી',2]],[...r(['સ્ત્રી','પુરૂષ'],4),...r(['રજી','લાભ'],3)]],['૧. અનુ. જાતિ',...Q('scp_',14)],['૨. અનુ. જનજાતિ',...Q('stp_',14)],['૩. લઘુમતિ',...Q('minp_',14)])
+H('૪. આયોડીન યુક્ત મીઠું સગર્ભા - ધાત્રી માતાને')+T([[['ઉઘડતી સિલક',1,2],['આવક પેકેટ',1,2],['વિતરણ કરેલ પેકેટ',3],['બંધ સિલક',1,2],['કુલ નોંધાયેલ માતા',1,2],['મીઠું આપેલ માતાઓ',1,2]],['સગર્ભા','ધાત્રી','કિશોરી']],Q('salt_',8)),
H('ગ્રેડ લાલ-પીળાના બાળકોની વિગત')+T([['અ.નં.','બાળકનું નામ','આલેખ નં.','ઉંમર','વજન','ગ્રેડ','સતત ૩ માસ એક જ ગ્રેડ','દવાખાનું','બિમારીનું કારણ','પૂ.પો. લાભ','વિ.એ.','આર્યન કોર્ષ','કૃમિની ગોળી']],['૧',...Q('ry1_',12,'$')],['૨',...Q('ry2_',12,'$')])
+T([[['ગામનું નામ',1,2],['શરૂઆતમાં ગ્રેડ ૩-૪',1,2],['નવા',1,2],['મરણથી કમી',2],['સ્થળાંતરથી કમી',2],['અન્ય ગ્રેડમાં રૂપાંતર',2],['કુલ કમી',1,2],['અંતે ગ્રેડ ૩-૪',1,2],['સતત ૩ માસ+',1,2],['આરોગ્ય તપાસ',1,2],['રીફર',1,2],['રીમાર્કસ',1,2]],r(['૦-૧','૧-૫'],3)],['$g34_1',...Q('g34_',14).slice(1),'$g34_15'])
+H('આંગણવાડી મકાનની બેઠક વ્યવસ્થા')+T([['ભાડાના મકાનમાં','પંચાયતના મકાનમાં','પ્રાથમિક શાળામાં','કાર્યકર/તેડાગરના મકાનમાં','દાનમાં મળેલ જગ્યા','પોતાના મકાનમાં (કઈ યોજના)','ચાલુ બાંધકામ']],Q('bld_',7,'$')),
H('લક્ષ્યાંક અને પૂરક પોષણ લાભ')+T([[['લક્ષ્યાંક (પૂ.પો.)',1,2],['૧ થી ૧૪ દિવસ',3],['૧૫ થી ૨૦ દિવસ',3],['૨૧ થી વધુ દિવસ',3],['કુલ માતા',1,2],['કિશોરી',1,2],['કુલ બાળકો',1,2],['કુલ લાભાર્થી',1,2]],r(['માતા','કિશોરી','બાળકો'],3)],Q('t6_',14))
+H('તાલીમની વિગત')+T([[['વિગત',1,2],['જોબ તાલીમ',2],['રીફ્રેશર તાલીમ',2],['રીરીફ્રેશર તાલીમ',2],['IMNCI',1,2],['AIDS',1,2],['અન્ય',1,2]],r(['તારીખ','સ્થળ'],3)],['આં. વર્કર',...Q('tr_w',9,'$')],['તેડાગર',...Q('tr_t',9,'$')])
+H('રસીકરણની માહિતી')+T([[['બી.સી.જી.',2],['૦ પોલિયો',2],['પેન્ટા ૧',2],['પેન્ટા ૨',2],['પેન્ટા ૩',2],['પોલિયો ૧',2],['પોલિયો ૨',2],['પોલિયો ૩',2],['બુસ્ટર ૧-૩',2],['બુસ્ટર ૩-૬',2],['ઓરી',2]],r(['પુ','સ્ત્રી'],11)],Q('vac_',22))
+H('માસના અંતે કઢાવેલ આધારકાર્ડની વિગત')+T([['ક્રમ','લાભાર્થીનું નામ','સગર્ભા/ધાત્રી/કિશોરી/બાળક','કઢાવ્યા તારીખ','પાવતી નંબર / આધારકાર્ડ નંબર']],['૧',...Q('adh1_',3,'$'),''],['૨',...Q('adh2_',3,'$'),'']),
H('પહેલો મંગળવાર — સુપોષણ સંવાદ')+T([[['૩-૪ માસની સગર્ભા',1,2],['હાજર સગર્ભા',1,2],['ગોદભરાઈ કરેલ સગર્ભા',1,2],['૩ થી ૬ ના બાળકો',2],['પિતા/પતિ',1,2],['માતા',1,2],['સાસુ',1,2],['અન્ય મહિલા',1,2]],KK],Q('tue1_',9))
+H('બીજો મંગળવાર — બાળતુલા / બાળદિવસ')+T([[['૩ થી ૬ ના નોંધાયેલ બાળકો',1,2],['બાળદિવસે હાજર',2],['જન્મદિવસ ઉજવેલ',2],['હાજર વાલી',2],['અન્ય',1,2]],[...KK,...KK,'માતા','પિતા']],Q('tue2_',8))
+H('ત્રીજો મંગળવાર — અન્નપ્રાશન દિવસ')+T([[['વજન કરાવેલ બાળકો',2],['લક્ષિત લાભાર્થી',2],['લક્ષિત પૈકી હાજર',2],['કિશોરી',1,2],['માતા',1,2],['સાસુ',1,2],['અન્ય મહિલા',1,2],['૩ થી ૬ માસના હાજર બાળકો',2]],r(KK,4)],Q('tue3_',12))
+H('ચોથો મંગળવાર — પૂર્ણા દિવસ - અન્ન વિતરણ')+T([[['વજન કરેલ બાળકો',2],['૩ થી ૬ ના હાજર બાળકો',2],['કિશોરી',3],['પિતા',1,2],['માતા',1,2],['સાસુ',1,2],['અન્ય મહિલા',1,2]],[...KK,...KK,'૧૧-૧૪ ના જતી','૧૫-૧૮ જતી','૧૫-૧૮ ના જતી']],Q('tue4_',11))];
  return pages.map((h,i)=>edit?`<details class="card mf" ${i?'':'open'}><summary>પાનું ${'૧૨૩૪૫૬૭'[i]}</summary>${h}</details>`:`<div class="pg mp">${h}</div>`).join('');
}
function mprToP4(){
  const v=mprVals(YM),n=k=>+v[k]||0,o={s1:{},s2:{},s3:{}},fill=(r,A,B,D,E,G,H,I)=>{const C=A+B,F=D+E;Object.assign(o[r],Object.fromEntries(SV.map((x,i)=>[x,[A,B,C,D,E,F,G,H,I,C+F+G+H+I][i]||''])))};
  fill('s1',n('p3_6m_sv_b')+n('p3_1y_sv_b')||n('s1_6_1_m')+n('s1_1_3_m'),n('p3_6m_sv_g')+n('p3_1y_sv_g')||n('s1_6_1_f')+n('s1_1_3_f'),n('p3_3y_sv_b')||n('s1_3_6_m'),n('p3_3y_sv_g')||n('s1_3_6_f'),n('p3_sag_sv')||n('s1_sag'),n('p3_dha_sv')||n('s1_dha'),n('p3_k6_sv')||n('s1_k_all'));
  fill('s2',n('p3_6m_rg_b')+n('p3_1y_rg_b'),n('p3_6m_rg_g')+n('p3_1y_rg_g'),n('p3_3y_rg_b'),n('p3_3y_rg_g'),n('p3_sag_rg'),n('p3_dha_rg'),n('p3_k6_rg'));
  fill('s3',n('p3_6m_tot_b')+n('p3_1y_tot_b'),n('p3_6m_tot_g')+n('p3_1y_tot_g'),n('p3_3y_tot_b'),n('p3_3y_tot_g'),n('p3_sag_tot'),n('p3_dha_tot'),n('p3_k6_tot'));
  put('survey_'+YM,o);toast('પત્રક-૪ ના ઉપરના ખાનામાં ભરાઈ ગયું');
}

/* ---------- manual Patrak-4 ---------- */
const useMan=ym=>get('manuse_'+ym,false);
function setMan(k,v){const o=get('man_'+YM,{});if(v==='')delete o[k];else o[k]=Math.round(num(v));put('man_'+YM,o);put('manuse_'+YM,Object.keys(o).length>0);soon()}
function resetMan(){if(!confirm('બધા મેન્યુઅલ ફેરફાર રદ કરીને ઓટો ડેટા પાછો લાવવો છે?'))return;put('man_'+YM,{});put('manuse_'+YM,false);render()}
function setUseMan(on){put('manuse_'+YM,on);soon()}
function csvAll(){
  const d=document.createElement('div');d.innerHTML=pgAll(YM);
  const t=[...d.querySelectorAll('tr')].slice(1).map(r=>[...r.cells].flatMap(c=>[`"${c.textContent.replace(/"/g,'""')}"`,...Array(c.colSpan-1).fill('')]).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv'}));a.download=`All_Patrak4_${YM}.csv`;a.click();
}

const MORE_PAGES={man:['Manual_Patrak_4',ym=>pgP4(ym,'man')],mrm:['Masala_Register_Savar',ym=>pgMrOne(ym,'m')],mrn:['Masala_Register_Bapor',ym=>pgMrOne(ym,'n')],mrb:['Masala_Register',pgMrBoth],thr:['THR_Patrak',pgThr],mpr:['MPR',ym=>mprPages(ym,false)],kap:['Kapadvanj_Patrak_4',pgKap],kapben:['Kapadvanj_Labharthi',pgKapBen]};
const MORE_VIEWS={
man(){return`<div class="card"><h3>✍️ પત્રક 4 મેન્યુઅલ</h3><div class="info">રોજનો વપરાશ આપોઆપ આવે છે. જે દિવસે વસ્તુ ન વપરાઈ હોય ત્યાં <b>0</b> લખો અને જે વાપરી હોય તેના ખાનામાં ગ્રામ લખો. બાકી સ્ટોક આપોઆપ ગણાશે. પીળા ખાનાં બદલી શકાય છે.</div>${pdfBtns('man','📄 મેન્યુઅલ પત્રક-૪ PDF')}<button class="btn lt" onclick="resetMan()">🔄 ઓટો ડેટા ફરી લાવો</button><div class="pv ed4" data-k="manedit"></div></div>`},
blank(){return`<div class="card"><h3>📄 પત્રક 4 PDF (કોરું, 17×12 ઇંચ)</h3>${pdfBtns('blank','📄 કોરું પત્રક-૪ PDF')}${preview('blank')}</div>`},
mreg(){const c=mrCalc(YM),u=c.u,o=get('mreg_'+YM,{}),A=u.mt*RATE.spiceM,T=u.mt*RATE.tal,B=u.nt*RATE.spiceN;return`<div class="card"><h3>📒 મરીમસાલા રજીસ્ટર</h3><div class="g2">${inp('સેજાનું નામ',heads().seja,"setHead('seja',this.value)")}${inp('મુખ્ય સેવિકાનું નામ',heads().ms,"setHead('ms',this.value)")}</div><br><div class="info">🌅 ${u.mt} લાભાર્થી: મસાલા/શાક <b>₹${f2(A)}</b>, તલ <b>₹${f2(T)}</b><br>☀️ ${u.nt} લાભાર્થી: <b>₹${f2(B)}</b><br>મળવાપાત્ર કુલ: <b>₹${f2(A+T+B)}</b></div><b>આ મહિનાની આવક (કિલો)</b><p style="font-size:13px;margin:4px 0">ખાલી રાખશો તો વપરાશ જેટલી આવક આપોઆપ ગણાશે. ઊઘડતી સિલક ગયા મહિનામાંથી આવે છે.</p><table class="t"><tr><th>વસ્તુ</th><th>સવાર</th><th>બપોર</th></tr>${MR.map(([i,n,b])=>`<tr><td><b>${n}</b></td>${['m','n'].map(s=>s==='n'&&!b?'<td>-</td>':`<td><input ${NUMX} value="${o[s+'_'+i]??''}" placeholder="${kg3(c[s][i].add)}" onchange="setMreg('${s}_${i}',this.value)"></td>`).join('')}</tr>`).join('')}</table>${[['mrm','🌅 ૧. સવાર રજીસ્ટર'],['mrn','☀️ ૨. બપોર રજીસ્ટર'],['mrb','📋 ૩. સવાર + બપોર જોડે']].map(([k,n])=>`<button class="btn" onclick="makePdf(['${k}'],this)">${n} PDF</button>`).join('')}<button class="btn gr share" hidden onclick="sharePdf()">📤 WhatsApp / શેર કરો</button>${preview('mrb')}</div>`},
thr(){const D=get('thrday_'+DT.slice(0,7),{}),r=D[DT]||{hol:dow(DT)?'':'રવિવાર'},s=thrStock(YM),f=([k,n])=>`<label>${n}<input id="t_${k}" type="number" inputmode="numeric" min="0" value="${r[k]||''}" placeholder="0"></label>`;return`<div class="card"><h3>🎁 T.H.R. દૈનિક એન્ટ્રી</h3><div class="g2"><label>તારીખ — ${DAYS[dow(DT)]}<input type="date" value="${DT}" onchange="pickDate(this.value)"></label><label>રજા (હોય તો જ)<input id="tHol" value="${esc(r.hol)}"></label>${THR.map(f).join('')}<b class="full">પેકેટ વપરાશ</b>${PK.map(f).join('')}</div><button class="btn" onclick="saveThr()">💾 THR એન્ટ્રી સેવ કરો</button></div><div class="card"><h3>📦 THR પેકેટ સ્ટોક</h3><div class="scroll"><table class="t"><tr><th>વસ્તુ</th><th>ઉઘડતો</th><th>આવેલ</th><th>કુલ</th><th>વપરાશ</th><th>બચત</th></tr>${PK.map(([k,n])=>`<tr><td><b>${n}</b></td><td><input ${NUMX} value="${s[k].open}" onchange="setThrStock('o_${k}',this.value)"></td><td><input ${NUMX} value="${s[k].add||''}" placeholder="0" onchange="setThrStock('a_${k}',this.value)"></td><td>${s[k].total}</td><td>${s[k].used}</td><td><b>${s[k].close}</b></td></tr>`).join('')}</table></div>${pdfBtns('thr','📄 THR પત્રક PDF (17×12)')}${preview('thr')}</div>`},
mpr(){return`<div class="card"><h3>📑 MPR — માસિક પ્રગતિ અહેવાલ (${mName(YM)})</h3><div class="info">લખતાં જ સેવ થાય છે અને સરવાળા આપોઆપ થાય છે. ભાગ (૧) અને (૩) ભર્યા પછી લીલું બટન દબાવો.</div><button class="btn gr" onclick="mprToP4()">➡️ પત્રક-૪ માં મોકલો</button>${pdfBtns('mpr','📄 આખા MPR ની PDF')}</div>${mprPages(YM,true)}`},
kap(){const h=heads();return`<div class="card"><h3>📑 કપડવંજ પત્રક-૪</h3><div class="g2">${[['gam','ગામનું નામ'],['sector','ક્ષેત્ર / સેક્ટર'],['ms','મુખ્ય સેવિકા'],['group','ગ્રુપ']].map(([k,n])=>inp(n,h[k],`setHead('${k}',this.value)`)).join('')}</div>${pdfBtns('kap','📄 કપડવંજ પત્રક-૪ PDF (17×12)')}${preview('kap')}</div>`},
kapben(){return`<div class="card"><h3>📊 કપડવંજ લાભાર્થી</h3>${pdfBtns('kapben')}${preview('kapben')}</div>`}
};
