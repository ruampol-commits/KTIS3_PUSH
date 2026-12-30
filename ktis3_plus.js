(()=>{
const GROUP={'รถตัดอ้อย':/^(cutter|fuel)/,'ใบอ้อย':/^(leaf_(?!moist)|pile|weigh_slip)/,'ความชื้น':/moist/,'By Product':/^(bp_(?!mill)|by_product)/,'โรงงานข้างเคียง':/^bp_mill/,'อ้อย / ชั่งอ้อย':/^cane/,'มวลชนสัมพันธ์':/^(env_(?!prof)|complaints)/,'ระบบ':/./};
const DAILY={cane:[['cane_receive','work_date']],cutter:[['cutter_day','d'],['fuel_issue','d']],leaf:[['leaf_daily','d']],moist:[['leaf_moist','d']],byproduct:[['bp_report','d'],['bp_trip','d']],north3:[['bp_mill','d']]};
const PAGES={data:'จัดการข้อมูล',rpt:'รายงานพร้อมเซ็น'};
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const iso=t=>new Date(t+252e5).toISOString().slice(0,10),th=d=>new Date(d+'T00:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'});
const db=()=>{const m=MODS.find(x=>S[x.id]?.user);return m&&S[m.id].sb};
const ok=r=>{if(r.error)throw r.error;return r.data};
const ld=el('<div class="ld" role="status" hidden><div><div class="road"><span>🚚</span></div><b>กำลังโหลดข้อมูล</b><p><i></i><i></i><i></i></p></div></div>');document.body.append(ld);
let waits=0,showT,killT;
const busyOn=()=>{if(waits++)return;showT=setTimeout(()=>ld.hidden=false,200);killT=setTimeout(()=>{waits=0;ld.hidden=true},20000)};
const busyOff=()=>{if(waits&&--waits)return;clearTimeout(showT);clearTimeout(killT);ld.hidden=true};
const run=async f=>{busyOn();try{await f()}catch(e){pop('ทำรายการไม่สำเร็จ',esc(e.message),null,'!')}finally{busyOff()}};
document.head.append(el(`<style>
:root{--blue:#1456b8}
.pop{position:fixed;inset:0;z-index:50;background:#0b132066;backdrop-filter:blur(5px);display:grid;place-items:center;padding:14px}
.pop>div{background:#fff;border-radius:22px;padding:22px;width:min(440px,100%);max-height:90vh;overflow:auto;text-align:center}.pop.wide>div{width:min(760px,100%);text-align:left}
.pop .i{width:54px;height:54px;border-radius:50%;margin:auto;display:grid;place-items:center;font-size:28px;background:#e8f0fc;color:var(--blue)}
.pop label{display:block;text-align:left;margin:6px 0;font-size:13px}.pop label input,.pop label textarea{width:100%;font:inherit}
.b{background:var(--blue);color:#fff}
#plus{position:absolute;inset:0;overflow:auto;padding:16px;display:none}
.dm{display:grid;grid-template-columns:240px minmax(0,1fr);gap:14px}.dm nav{padding:8px;max-height:75vh}.dm nav a{padding:7px 10px;font-size:13px;margin:0;border-radius:9px;cursor:pointer}.dm nav small{display:block;color:var(--mu);margin:10px 6px 2px}
select{font:inherit;border:1px solid var(--bd);border-radius:9px;padding:6px}
.stg,.zone{background-size:cover!important}
#bell{position:relative}#bell sup{position:absolute;top:-4px;right:-4px;background:#c4161c;color:#fff;border-radius:9px;padding:0 6px}
@media(max-width:760px){.dm{grid-template-columns:1fr}.dm nav{max-height:180px}#user b,#user small{display:none}header{padding:8px}button{min-height:38px}}
/* คลังข้อมูล */
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:14px}.tiles div{background:linear-gradient(135deg,#1456b8,#0b3d91);color:#fff;border-radius:14px;padding:10px 14px;text-align:left}.tiles small{display:block;opacity:.8}.tiles b{font-size:20px;overflow-wrap:anywhere}
.steps{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.steps span{flex:1;background:#fff;border:1px solid var(--bd);border-radius:99px;padding:6px 14px;color:var(--mu)}.steps .on{border-color:var(--blue);color:var(--blue);font-weight:600}
.drop{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:26px 14px;margin-bottom:14px;border:2px dashed var(--blue);border-radius:18px;background:#eef4fd;font-size:34px;cursor:pointer}.drop b{font-size:18px}.drop span{font-size:13px;color:var(--mu)}.drop.over{background:#d5e5fb}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:12px;margin-bottom:14px}.cards article{background:#fff;border:1px solid var(--bd);border-top:5px solid var(--blue);border-radius:16px;padding:14px}.cards header{display:flex;gap:10px;align-items:center;padding:0;border:0;box-shadow:none}.cards header i{font-style:normal;font-size:30px}.cards header small{display:block;color:var(--mu)}.cards strong{font-size:28px;color:var(--blue)}
.chips{display:flex;flex-wrap:wrap;gap:5px}.chips span{background:#e8f0fc;border-radius:99px;padding:1px 10px;font-size:12px}
.hist{display:flex;gap:12px;flex-wrap:wrap;border-top:1px solid var(--bd);padding-top:8px}
#plus th{background:#e3edfb;color:#0b3d91}#plus tr:nth-child(even) td{background:#f7f9fd}
/* รูปพื้นหลังรายบล็อก: วางไฟล์ img/bg-1.jpg ถึง bg-8.jpg */
${[1,2,3,4,5,6,7,8].map(i=>`.stg[data-bg="${i}"]{background-image:linear-gradient(#ffffffd9,#ffffffb3),url(img/bg-${i}.jpg)!important}`).join('')}
</style>`));
function pop(title,html,act,icon='✓',label='ตกลง',wide){const p=el(`<div class="pop ${wide?'wide':''}"><div role="dialog" aria-modal="true"><div class="i">${icon}</div><h2>${title}</h2><div>${html}</div><p><button class="b">${label}</button> ${act?'<button class="x">ปิด</button>':''}</p></div></div>`);
 document.body.append(p);p.querySelector('.b').onclick=async()=>{if(!act)return p.remove();busyOn();try{if(await act(p)!==false)p.remove()}catch(e){pop('ทำรายการไม่สำเร็จ',esc(e.message),null,'!')}finally{busyOff()}};
 p.querySelector('.x')?.addEventListener('click',()=>p.remove())}

/* เมนูรับอ้อย: อยู่ใต้รถตัดอ้อย ใช้ล็อกอินเดียวกัน */
const cane={id:'cane',name:'รับอ้อย',icon:'🎋',file:'cane_receive.html',
 async report(sb,from,to){const D=ok(await sb.from('cane_receive_daily').select('*').gte('work_date',from).lte('work_date',to).order('work_date'));
  const t=k=>sum(D,r=>r[k]),tons=t('tons'),w=k=>tons?num(D.reduce((a,r)=>a+(+r[k]||0)*r.tons,0)/tons,2):'–';
  return{kpis:[['อ้อยรับเข้า (ตัน)',num(tons,2)],['ใบรับ',num(t('tickets'))],['CCS เฉลี่ย',w('avg_sweet_cane')],['Purity เฉลี่ย',w('avg_purity')],['ค่าอ้อย (บาท)',num(t('cane_amount'),2)],['ค่าบรรทุก (บาท)',num(t('truck_amount'),2)],['ค่าตัด (บาท)',num(t('cut_amount'),2)]],
   chart:{label:'อ้อยรับเข้า (ตัน)',x:D.map(r=>r.work_date),y:D.map(r=>+r.tons)},
   sheets:[{name:'รายวัน',head:['วันที่','ใบรับ','ชาวไร่','ตัน','CCS','Purity','ค่าอ้อย','ค่าบรรทุก','ค่าตัด'],rows:D.map(r=>[r.work_date,+r.tickets,+r.farmers,+r.tons,+r.avg_sweet_cane,+r.avg_purity,+r.cane_amount,+r.truck_amount,+r.cut_amount])}]}}};
if(!MODS.some(m=>m.id=='cane')){S.cane={sb:S.cutter.sb};MODS.splice(MODS.findIndex(m=>m.id=='cutter')+1,0,cane);who(cane).catch(()=>{}).then(route)}
IC.cane='<path d="M8 22V4M16 22V7M8 9c-2 0-4-1-5-4M8 14c2 0 4-1 4-4M16 12c2 0 4-1 5-4M16 17c-2 0-3-1-4-3"/>';

/* เมนูขายไฟฟ้า */
async function powerRows(sb){const F=await every(()=>sb.from('power_files').select('rows,created_at').order('created_at')),m={};
 F.forEach(x=>(x.rows||[]).forEach(r=>Object.assign(m[r.site+'|'+r.d]??={site:r.site,d:r.d,plan:0,actual:null,cause:''},r)));return Object.values(m).sort((a,b)=>a.d.localeCompare(b.d))}
const power={id:'power',name:'ขายไฟฟ้า',icon:'⚡',file:'power.html',
 async report(sb,from,to){const R=(await powerRows(sb)).filter(r=>r.d>=from&&r.d<=to),site=k=>R.filter(r=>r.site==k),t=(a,k)=>sum(a,r=>r[k]),A=site('RPBP');
  return{kpis:['RPBP','KTIS3'].flatMap(k=>[[k+' ทำจริง (kWh)',num(t(site(k),'actual'))],[k+' เป้าหมาย (kWh)',num(t(site(k),'plan'))]]),
   chart:{label:'RPBP ขายจริง (kWh)',x:A.map(r=>r.d),y:A.map(r=>r.actual)},
   sheets:['RPBP','KTIS3'].map(k=>({name:k,head:['วันที่','เป้าหมาย','ทำจริง','ผลต่าง','สาเหตุ'],rows:site(k).map(r=>[r.d,+r.plan,r.actual??'',r.actual==null?'':r.actual-r.plan,r.cause])}))}}};
if(!MODS.some(m=>m.id=='power')){S.power={sb:S.cutter.sb};MODS.push(power);who(power).catch(()=>{}).then(route)}
let noPower=false;
(async()=>{for(const n of ['power.html','power_dashboard.html','electric.html','Power.html']){try{if((await fetch(n,{method:'HEAD'})).ok){if(n!=power.file){power.file=n;document.getElementById('f_power')?.remove();route()}return}}catch(e){return}}
 noPower=true;document.getElementById('f_power')?.remove();route()})();
new MutationObserver(r=>r.forEach(x=>x.addedNodes.forEach(f=>{if(f.id=='f_power'&&noPower)f.srcdoc='<meta charset="utf-8"><div style="font:16px/1.8 sans-serif;text-align:center;padding:60px 20px"><h2>ยังไม่มีไฟล์ power.html บนเว็บ</h2><p>เปลี่ยนชื่อไฟล์หน้าขายไฟฟ้าเป็น <b>power.html</b> (ตัวพิมพ์เล็กทั้งหมด)<br>แล้วอัปโหลดไว้ที่เดียวกับ index.html จากนั้นรอ 1-2 นาทีแล้วรีโหลด</p></div>'}))).observe($('#view'),{childList:true});
IC.power='<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>';

/* ซ่อนแท็บข้าง + ตัดแถบชื่อซ้ำในหน้าเมนูย่อย */
document.body.classList.add('hide');
$('#nav').addEventListener('click',()=>document.body.classList.add('hide'));
const dedupe=f=>{try{const m=MODS.find(x=>'f_'+x.id==f.id),doc=f.contentDocument,mail=S[m.id].user?.email;if(!mail)return;
 const go=()=>doc.querySelectorAll('span,div,small,b,p').forEach(e=>{if(e.closest('td,.pop')||e.children.length>2||e.textContent.length>70||!e.textContent.includes(mail))return;e.style.display='none';e.parentElement.querySelectorAll('button').forEach(b=>{if(/^ออก(จากระบบ)?$/.test(b.textContent.trim()))b.style.display='none'})});
 go();new MutationObserver(go).observe(doc.body,{childList:true,subtree:true})}catch(e){}};
new MutationObserver(r=>r.forEach(x=>x.addedNodes.forEach(f=>{if(f.tagName=='IFRAME')f.addEventListener('load',()=>{dedupe(f);if(f.id=='f_cane')f.contentDocument.head.append(el('<style>.slip header b{display:block!important}</style>'))})}))).observe($('#view'),{childList:true});

/* เมนูใหม่ */
Object.assign(IC,{data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.600 3 8 3s8-1.300 8-3V5M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',rpt:'<path d="M6 2h9l5 5v15H6zM14 2v6h6M9 17c2-4 3 2 6-2"/>'});
const page=el('<div id="plus"></div>');$('#view').append(page);let shown='';
function sync(){const h=location.hash.slice(1),nav=$('#nav');
 for(const[k,n]of Object.entries(PAGES))if(!nav.querySelector(`[href="#${k}"]`))nav.append(el(`<a href="#${k}">${ic(k)}<span>${n}</span></a>`));
 const com=[...nav.querySelectorAll('a')].find(a=>a.textContent.includes('มวลชน')),pw=nav.querySelector('[href="#power"]');if(com&&pw&&com.nextElementSibling!==pw)com.after(pw);
 nav.querySelectorAll('a').forEach(a=>{const k=a.hash.slice(1);if(PAGES[k])a.classList.toggle('on',k==h);else if(PAGES[h])a.classList.remove('on')});
 page.style.display=PAGES[h]?'block':'none';
 if(PAGES[h]){$('#home').style.display='none';$('#title').textContent=PAGES[h];if(shown!=h){shown=h;run(h=='data'?dataPage:rptPage)}}else{shown='';remind(h)}}
new MutationObserver(sync).observe($('#nav'),{childList:true});addEventListener('hashchange',()=>setTimeout(sync));
new MutationObserver(()=>document.querySelectorAll('.stg:not([data-bg])').forEach((e,i)=>{e.dataset.bg=[...document.querySelectorAll('.stg')].indexOf(e)+1;if(/อ้อยรับเข้า|ชั่งอ้อย/.test(e.textContent))e.href='#cane'})).observe($('#rep'),{childList:true,subtree:true});

/* แจ้งเตือนวันที่ไม่มีข้อมูล (30 วันล่าสุด ไม่รวมวันนี้) */
let miss;
async function missing(){const sb=db();if(!sb)return null;const u=iso(Date.now()-864e5),f=iso(Date.now()-30*864e5),out=[];
 for(const[id,list]of Object.entries(DAILY))for(const[t,c]of list){const r=await sb.rpc('ktis3_dates',{t,c,f,u});if(r.error)continue;
  const have=new Set(r.data.map(x=>typeof x=='string'?x:Object.values(x)[0]));
  const first=(await sb.from(t).select(c).order(c).limit(1)).data?.[0]?.[c];if(!first)continue;
  const gap=[];for(let x=Date.parse(f>first?f:first.slice(0,10));x<=Date.parse(u);x+=864e5){const d=new Date(x).toISOString().slice(0,10);if(!have.has(d))gap.push(d)}
  if(gap.length)out.push({id,t,gap})}
 return out}
const gapHtml=a=>a.map(x=>`<p style="text-align:left"><b>${esc(MODS.find(m=>m.id==x.id)?.name)}: ${esc(TB[x.t]||x.t)}</b> (${x.gap.length} วัน)<br>${x.gap.map(th).join(', ')}</p>`).join('');
const seen=new Set();
async function remind(id){miss??=missing();const a=await miss;if(!a){miss=null;return}
 if(!$('#bell')){const n=a.reduce((s,x)=>s+x.gap.length,0),b=el(`<button id="bell" aria-label="วันที่ไม่มีข้อมูล">🔔${n?`<sup>${n}</sup>`:''}</button>`);$('#clk').before(b);b.onclick=()=>pop('วันที่ยังไม่มีข้อมูล',gapHtml(a)||'ครบทุกวัน',null,'🔔')}
 const mine=a.filter(x=>x.id==id);if(mine.length&&!seen.has(id)){seen.add(id);pop('ยังไม่มีข้อมูลบางวัน',gapHtml(mine),null,'!','รับทราบ')}}

/* DBF (cp874) */
const dec=new TextDecoder('windows-874'),enc=new Map();for(let i=0;i<256;i++)enc.set(dec.decode(new Uint8Array([i])),i);
const bytes=s=>Uint8Array.from([...String(s??'')],c=>enc.get(c)??63);
function readDbf(buf){const v=new DataView(buf),u=new Uint8Array(buf),n=v.getUint32(4,true),hl=v.getUint16(8,true),rl=v.getUint16(10,true),fields=[],rows=[];
 for(let p=32;p<hl-1&&u[p]!=13;p+=32)fields.push({n:dec.decode(u.slice(p,p+11)).split('\0')[0],t:String.fromCharCode(u[p+11]),l:u[p+16],d:u[p+17]});
 for(let i=0;i<n;i++){let p=hl+i*rl;if(p+rl>u.length)break;if(u[p++]==42)continue;const r={};
  for(const f of fields){const s=dec.decode(u.slice(p,p+f.l)).replace(/\0/g,'').trim();p+=f.l;
   r[f.n]=f.t=='M'?'':s===''?'':'NF'.includes(f.t)?Number(s):f.t=='D'?s.replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3'):s}
  rows.push(r)}
 return{fields,rows}}
function fieldsOf(rows){const used=new Set();return Object.keys(rows[0]).map(k=>{let n=k.slice(0,10).toUpperCase(),i=1;while(used.has(n))n=k.slice(0,8).toUpperCase()+i++;used.add(n);
 const v=rows.map(r=>r[k]).filter(x=>x!=null&&x!=='');const num_=v.length&&v.every(x=>typeof x=='number'),date=v.length&&v.every(x=>/^\d{4}-\d\d-\d\d$/.test(x));
 const d=num_?Math.min(6,v.reduce((m,x)=>Math.max(m,(String(x).split('.')[1]||'').length),0)):0;
 return{k,n,t:num_?'N':date?'D':'C',d,l:date?8:num_?18:Math.min(254,v.reduce((m,x)=>Math.max(m,bytes(typeof x=='object'?JSON.stringify(x):x).length),1))}})}
function writeDbf(name,rows,fields){if(!rows.length)return pop('ไม่มีข้อมูล','',null,'!');fields??=fieldsOf(rows);
 const hl=33+32*fields.length,rl=1+fields.reduce((s,f)=>s+f.l,0),u=new Uint8Array(hl+rl*rows.length+1),v=new DataView(u.buffer),now=new Date();
 u.set([3,now.getFullYear()-1900,now.getMonth()+1,now.getDate()]);v.setUint32(4,rows.length,true);v.setUint16(8,hl,true);v.setUint16(10,rl,true);u[29]=0x7c;
 fields.forEach((f,i)=>{const p=32+i*32;u.set(bytes(f.n),p);u[p+11]=f.t.charCodeAt(0);u[p+16]=f.l;u[p+17]=f.d});u[hl-1]=13;
 rows.forEach((r,i)=>{let p=hl+i*rl;u[p++]=32;for(const f of fields){let x=r[f.k??f.n]??'';if(typeof x=='object')x=JSON.stringify(x);
  if(x!==''&&f.t=='N')x=Number(x).toFixed(f.d);if(f.t=='D')x=String(x).replaceAll('-','');if(f.t=='L')x=x===true||x==='T'?'T':'F';
  const b=bytes(x).slice(0,f.l);u.fill(32,p,p+f.l);u.set(b,f.t=='N'?p+f.l-b.length:p);p+=f.l}});
 u[u.length-1]=26;const a=el('<a></a>');a.href=URL.createObjectURL(new Blob([u]));a.download=name+'.dbf';a.click()}
const excel=(name,rows)=>{const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(rows),name.slice(0,31));XLSX.writeFile(w,name+'.xlsx')};

/* จัดการข้อมูล */
let T,pg=0,sc;
async function every(q){let out=ok(await q().range(0,999));if(out.length<1000)return out;
 for(let i=1;;i+=5){const pages=await Promise.all([0,1,2,3,4].map(async j=>ok(await q().range((i+j)*1000,(i+j)*1000+999))));for(const d of pages){out=out.concat(d);if(d.length<1000)return out}}}
async function dataPage(){const sb=db();if(!sb){page.innerHTML='<div class="box">เข้าสู่ระบบที่หน้าหลักก่อน</div>';shown='';return}
 sc=ok(await sb.rpc('ktis3_schema'));if(!sc){page.innerHTML='<div class="box err">ใช้ได้เฉพาะผู้ใช้ admin หรือ editor</div>';return}
 const g={};sc.filter(x=>!x.t.startsWith('ktis3_')).forEach(x=>(g[Object.keys(GROUP).find(k=>GROUP[k].test(x.t))]??=[]).push(x));
 page.innerHTML=`<div class="dm"><nav class="box"><a data-t="">📁 คลังไฟล์ DBF</a>${Object.keys(GROUP).filter(k=>g[k]).map(k=>[k,g[k]]).map(([k,a])=>`<small>${k}</small>`+a.map(x=>`<a data-t="${x.t}">${esc(TB[x.t]||x.t)}</a>`).join('')).join('')}</nav><section id="dmv"></section></div>`;
 page.querySelectorAll('[data-t]').forEach(a=>a.onclick=()=>{page.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x==a));pg=0;run(a.dataset.t?()=>table(sc.find(x=>x.t==a.dataset.t)):vault)});
 await vault()}
async function table(t){T=t;const sb=db(),v=$('#dmv'),cols=t.cols.map(c=>c.n),key=t.keys[0],dc=t.cols.find(c=>/^(date|timestamp)/.test(c.type))?.n,can=c=>t.w.includes('*')||t.w.includes(c),upd=key&&can('w'),del=key&&can('d'),act=upd||del;
 v.innerHTML=`<div class="box bar"><h2>${esc(TB[t.t]||t.t)}</h2><select id="sc">${cols.map(c=>`<option>${c}</option>`).join('')}</select><input id="sq" placeholder="ค้นหา">${dc?'<input type="date" id="d1"> ถึง <input type="date" id="d2">':''}<button class="b" id="find">ค้นหา</button>${can('a')?'<button id="add">เพิ่มแถว</button>':''}${can('a')&&can('w')?'<button id="imp">นำเข้า DBF</button><input type="file" id="file" accept=".dbf" hidden>':''}${can('a')||act?'':'<span class="mu">ดูและส่งออกได้อย่างเดียว</span>'}<button id="ex">Excel</button><button id="exd">DBF</button></div><div class="tw" style="max-height:60vh"><table></table></div><p class="bar"><button id="pv">ก่อนหน้า</button><span id="info"></span><button id="nx">ถัดไป</button></p>`;
 v.insertAdjacentHTML('afterbegin','<div id="sum"></div>');
 const edge=async asc=>dc?(await sb.from(t.t).select(dc).not(dc,'is',null).order(dc,{ascending:asc}).limit(1)).data?.[0]?.[dc]?.slice(0,10):null;
 const query=(count)=>{let q=sb.from(t.t).select('*',count?{count:'exact'}:{});const s=$('#sq').value.trim(),c=$('#sc').value;
  if(s)q=/^(char|text)[^\[]*$/.test(t.cols.find(x=>x.n==c).type)?q.ilike(c,`%${s}%`):q.eq(c,s);
  if(dc&&$('#d1').value)q=q.gte(dc,$('#d1').value);if(dc&&$('#d2').value)q=q.lte(dc,$('#d2').value+'T23:59:59');
  if(dc)q=q.order(dc,{ascending:false});(key||[]).forEach(k=>q=q.order(k));return q};
 let rows=[];
 const load=async()=>{const r=await query(true).range(pg*25,pg*25+24),d=ok(r);rows=d;
  const[first,last]=await Promise.all([edge(true),edge(false)]);$('#sum').innerHTML=tiles([['รายการที่พบ',num(r.count)],['คอลัมน์',cols.length],...(dc?[['ข้อมูลตั้งแต่',first?th(first):'-'],['ล่าสุด',last?th(last):'-']]:[])]);
  v.querySelector('table').innerHTML=`<tr>${act?'<th></th>':''}${cols.map(c=>`<th>${lb(c)}</th>`).join('')}</tr>`+d.map((x,i)=>`<tr>${act?`<td>${upd?`<button data-e="${i}">แก้</button> `:''}${del?`<button data-x="${i}">ลบ</button>`:''}</td>`:''}${cols.map(c=>`<td>${esc(typeof x[c]=='object'&&x[c]?JSON.stringify(x[c]).slice(0,60):x[c])}</td>`).join('')}</tr>`).join('');
  $('#info').textContent=`ทั้งหมด ${num(r.count)} รายการ หน้า ${pg+1}`;$('#pv').disabled=!pg;$('#nx').disabled=(pg+1)*25>=r.count};
 const match=(q,x)=>{key.forEach(k=>q=q.eq(k,x[k]));return q.select()};
 const log=(action,old,nw)=>sb.from('ktis3_edit_log').insert({tbl:t.t,action,old,new:nw});
 const form=old=>pop(old?'แก้ไขข้อมูล':'เพิ่มแถว',t.cols.map(c=>{const x=old?.[c.n];return`<label>${c.n} <small class="mu">${c.type}</small><input name="${c.n}" value="${esc(x&&typeof x=='object'?JSON.stringify(x):x)}"></label>`}).join(''),async p=>{const nw={};
   for(const c of t.cols){const s=p.querySelector(`[name="${c.n}"]`).value,was=old?.[c.n],ws=was&&typeof was=='object'?JSON.stringify(was):String(was??'');if(old?s===ws:s==='')continue;nw[c.n]=s===''?null:/json|\[\]/.test(c.type)?JSON.parse(s):s}
   if(!Object.keys(nw).length)return;
   const d=ok(old?await match(sb.from(t.t).update(nw),old):await sb.from(t.t).insert(nw).select());if(!d.length)throw Error('ฐานข้อมูลไม่อนุญาตให้แก้ (ตรวจสิทธิ์ RLS)');
   await log(old?'update':'insert',old,d[0]);miss=null;await load()},'✎','บันทึก',true);
 page.reload=()=>run(load);
 v.querySelector('table').onclick=e=>{const b=e.target.dataset;if(b.e)form(rows[b.e]);if(b.x)pop('ลบแถวนี้หรือไม่',esc(key.map(k=>k+': '+rows[b.x][k]).join(', '))+({bp_report:'<p class="err">เที่ยว By Product ของวันนี้จะถูกลบด้วย</p>',env_complaints:'<p class="err">การติดตาม รูป และประวัติสถานะของเรื่องนี้จะถูกลบด้วย</p>'}[t.t]||''),async()=>{if(!ok(await match(sb.from(t.t).delete(),rows[b.x])).length)throw Error('ฐานข้อมูลไม่อนุญาตให้ลบ');await log('delete',rows[b.x],null);await load()},'!','ลบ')};
 $('#find').onclick=()=>{pg=0;run(load)};$('#pv').onclick=()=>{pg--;run(load)};$('#nx').onclick=()=>{pg++;run(load)};
 $('#ex').onclick=()=>run(async()=>excel(t.t,await every(()=>query())));$('#exd').onclick=()=>run(async()=>writeDbf(t.t,await every(()=>query())));
 if($('#add'))$('#add').onclick=()=>form();
 if($('#imp')){$('#imp').onclick=()=>$('#file').click();
  $('#file').onchange=e=>run(async()=>{const d=readDbf(await e.target.files[0].arrayBuffer());e.target.value='';
   const map=Object.fromEntries(d.fields.map(f=>[f.n,cols.find(c=>c.toLowerCase()==f.n.toLowerCase())]).filter(x=>x[1]));
   const k=t.keys.find(a=>a?.every(c=>Object.values(map).includes(c)));if(!k)throw Error('คอลัมน์ในไฟล์ไม่ตรงกับคีย์ของตาราง ให้นำเข้าที่ "คลังไฟล์ DBF" แทน');
   const m=new Map();d.rows.forEach(r=>{const o={};for(const[a,b]of Object.entries(map))if(r[a]!=='')o[b]=r[a];m.set(k.map(c=>o[c]).join('|'),o)});
   pop('ยืนยันนำเข้า',`${num(m.size)} แถว คอลัมน์ที่ตรง: ${Object.values(map).join(', ')}<br>แถวที่คีย์ซ้ำจะถูกทับด้วยข้อมูลใหม่`,async()=>{const all_=[...m.values()];for(let i=0;i<all_.length;i+=500)ok(await sb.from(t.t).upsert(all_.slice(i,i+500),{onConflict:k.join(','),defaultToNull:false}));await log('import',null,{rows:m.size});await load();pop('นำเข้าแล้ว',num(m.size)+' แถว')},'?','นำเข้า')})}
 await load()}
const KIND={FTRUCMST:['🚚','ทะเบียนรถ'],FFARMMST:['👨‍🌾','โควตา / ชาวไร่'],FHOLDMST:['🏗️','รถคีบ / ค่าคีบ'],FSTATMST:['📍','สถานี / โซน'],DATTABLE:['🗺️','แปลงอ้อย'],FDUMP:['📥','ใบดัมพ์'],TEMPWEIG:['⚖️','ใบชั่งออก'],TEMPDAIL:['📅','รายวัน CCS และค่าอ้อย'],TEMPCHEM:['🧪','ผล CCS'],CANEBORD:['🎋','ข้อมูลอ้อยรายเขต']};
const LB={FARMR_CODE:'รหัสชาวไร่',GROUP_CODE:'กลุ่ม',FARMR_FNAM:'คำนำหน้า',FARMR_SNAM:'ชื่อ',FARMR_LNAM:'นามสกุล',BORDR_CODE:'เขต',STATN_CODE:'สถานี',TRUCK_CODE:'รหัสรถ',TRUCK_NUMB:'ทะเบียนรถ',WEIGH_DOCC:'ใบชั่ง',WEIGH_CANE:'น้ำหนักอ้อย',CANE_TYPE:'ประเภทอ้อย',SWEET_CANE:'CCS',LAND_ID:'รหัสแปลง'};
const lb=k=>LB[k.toUpperCase()]?`${LB[k.toUpperCase()]}<br><small class="mu">${k}</small>`:k;
Object.assign(TB,{cane_chem:'ผล CCS (แล็บ)',cane_zone_daily:'อ้อยรายโซน',cane_zone_map:'จับคู่โซน',env_photos:'รูปข้อร้องเรียน',env_status_log:'ประวัติสถานะ'});
const kind=n=>Object.entries(KIND).find(([k])=>n.startsWith(k))?.[1]||['🗂️','ไฟล์ DBF'];
const base=n=>n.toUpperCase().replace(/[\s_-]*\d{1,2}[._-]\d{1,2}[._-]\d{2,4}$/,'');
const tiles=a=>`<div class="tiles">${a.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
const when=s=>s?new Date(s).toLocaleString('th-TH',{dateStyle:'medium',timeStyle:'short'}):'-';

async function vault(){page.reload=vault;const sb=db(),v=$('#dmv');
 const sets=ok(await sb.from('ktis3_dbf_set').select('*').order('dataset'));
 const counts=await Promise.all(sets.map(async s=>(await sb.from('ktis3_dbf_row').select('*',{count:'exact',head:true}).eq('dataset',s.dataset)).count||0));
 const hist=(await sb.from('ktis3_edit_log').select('*').eq('action','dbf').order('at',{ascending:false}).limit(8)).data||[];
 v.innerHTML=`<div class="steps"><span class="on">1 วางไฟล์</span><span>2 ตรวจสิ่งที่จะเปลี่ยน</span><span>3 บันทึก</span></div>
 <label class="drop">${'☁️'}<b>ลากไฟล์ .DBF มาวางที่นี่</b><span>หรือกดเพื่อเลือกไฟล์ (ครั้งละ 1 ไฟล์) คีย์ซ้ำจะอัปเดตแถวเดิม ไม่ลบข้อมูล</span><input type="file" id="vf" accept=".dbf" hidden></label>
 ${tiles([['ชุดข้อมูล',num(sets.length)],['แถวทั้งหมด',num(counts.reduce((a,b)=>a+b,0))],['รับไฟล์ล่าสุด',when(sets.map(s=>s.updated_at).sort().pop())]])}
 <div class="cards">${sets.map((s,i)=>{const[ic_,n]=kind(s.dataset);return`<article><header><i>${ic_}</i><div><b>${esc(n)}</b><small>${esc(s.dataset)}</small></div></header><p><strong>${num(counts[i])}</strong> แถว, ${s.fields.length} คอลัมน์</p><p class="chips">${s.fields.slice(0,6).map(f=>`<span>${esc(LB[f.n]||f.n)}</span>`).join('')}${s.fields.length>6?`<span>+${s.fields.length-6}</span>`:''}</p><small class="mu">อัปเดต ${when(s.updated_at)}</small><p class="bar"><button class="b" data-i="${i}" data-f="view">ดูข้อมูล</button><button data-i="${i}" data-f="dbf">DBF</button><button data-i="${i}" data-f="xl">Excel</button></p></article>`}).join('')||'<p class="mu">ยังไม่มีข้อมูล เริ่มจากวางไฟล์ด้านบน</p>'}</div>
 ${hist.length?`<div class="box"><h3>ประวัติการรับไฟล์</h3>${hist.map(h=>`<p class="hist"><span>${when(h.at)}</span><b>${esc(h.new?.file)}</b><span class="mu">ใหม่ ${num(h.new?.add)} เปลี่ยน ${num(h.new?.chg)} โดย ${esc(h.who)}</span></p>`).join('')}</div>`:''}`;
 v.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>run(async()=>{const s=sets[b.dataset.i],rows=(await every(()=>sb.from('ktis3_dbf_row').select('data').eq('dataset',s.dataset).order('row_key'))).map(x=>x.data);
  if(b.dataset.f=='view')return show(s,rows);b.dataset.f=='xl'?excel(s.dataset,rows):writeDbf(s.dataset,rows,s.fields)}));
 const zone=v.querySelector('.drop'),input=$('#vf');
 zone.ondragover=e=>{e.preventDefault();zone.classList.add('over')};zone.ondragleave=()=>zone.classList.remove('over');
 zone.ondrop=e=>{e.preventDefault();zone.classList.remove('over');run(()=>take(e.dataTransfer.files[0],sets))};
 input.onchange=()=>run(async()=>{const f=input.files[0];input.value='';await take(f,sets)})}

function show(s,rows){page.reload=null;const v=$('#dmv'),names=s.fields.map(f=>f.n),[ic_,n]=kind(s.dataset);let p=0,list=rows;
 const groups=names.map(k=>{const c={};for(const r of rows){const x=r[k];if(x===''||x==null)continue;c[x]=(c[x]||0)+1;if(Object.keys(c).length>12)return null}const a=Object.entries(c).sort((x,y)=>y[1]-x[1]);return a.length>1?[k,a.slice(0,6)]:null}).filter(Boolean).slice(0,3);
 v.innerHTML=`<div class="bar"><button id="back">กลับ</button><h2>${ic_} ${esc(n)}</h2><span class="mu">${esc(s.dataset)}</span></div>${tiles([['จำนวนแถว',num(rows.length)],['คอลัมน์',names.length],['คีย์',esc(s.keys.join(', '))],['อัปเดต',when(s.updated_at)]])}
 <div class="g3">${groups.map(([k,a])=>`<div class="box"><h3>${esc(LB[k]||k)}</h3>${a.map(([x,c])=>`<div class="rw"><span>${esc(x)}</span><div><i style="width:${c/a[0][1]*100}%"></i></div><b>${num(c)}</b></div>`).join('')}</div>`).join('')}</div>
 <div class="box bar"><input id="q" placeholder="ค้นหาทุกคอลัมน์" style="flex:1"><button id="pv">ก่อนหน้า</button><span id="info"></span><button id="nx">ถัดไป</button></div><div class="tw" style="max-height:60vh"><table></table></div>`;
 const draw=()=>{v.querySelector('table').innerHTML=`<tr>${names.map(k=>`<th>${lb(k)}</th>`).join('')}</tr>`+list.slice(p*50,p*50+50).map(r=>`<tr>${names.map(k=>`<td>${esc(r[k])}</td>`).join('')}</tr>`).join('');$('#info').textContent=`${num(list.length)} แถว หน้า ${p+1}`;$('#pv').disabled=!p;$('#nx').disabled=(p+1)*50>=list.length};
 $('#q').oninput=e=>{const q=e.target.value.toLowerCase();list=rows.filter(r=>names.some(k=>String(r[k]??'').toLowerCase().includes(q)));p=0;draw()};
 $('#pv').onclick=()=>{p--;draw()};$('#nx').onclick=()=>{p++;draw()};$('#back').onclick=()=>run(vault);draw()}

async function take(file,sets){if(!file)return;if(!/\.dbf$/i.test(file.name))throw Error('เลือกได้เฉพาะไฟล์ .DBF');
 const sb=db(),d=readDbf(await file.arrayBuffer()),names=d.fields.map(f=>f.n),raw=file.name.replace(/\.dbf$/i,'').toUpperCase(),old=sets.find(s=>base(s.dataset)==base(raw));
 const guess=old?.keys||[['FARMR_CODE','GROUP_CODE'],['LAND_ID','GROUP_CODE']].find(a=>a.every(k=>names.includes(k)))||[names[0]];
 const[ic_,title]=kind(raw);
 pop(title,`${tiles([['แถวในไฟล์',num(d.rows.length)],['คอลัมน์',names.length]])}<label>เก็บในชุดข้อมูลชื่อ<input name="n" value="${esc(old?.dataset||base(raw))}"></label><label>คอลัมน์คีย์ (คั่นด้วย ,)<input name="k" value="${esc(guess.join(','))}"></label><p class="chips">${names.map(k=>`<span>${esc(LB[k]||k)}</span>`).join('')}</p>`,async p=>{
  const name=p.querySelector('[name=n]').value.trim().toUpperCase(),keys=p.querySelector('[name=k]').value.split(',').map(s=>s.trim().toUpperCase());
  if(!name||!keys.every(k=>names.includes(k)))throw Error('ตรวจชื่อชุดข้อมูลและคอลัมน์คีย์');
  const have=new Map((await every(()=>sb.from('ktis3_dbf_row').select('row_key,data').eq('dataset',name).order('row_key'))).map(r=>[r.row_key,r.data]));
  const up=new Map(),diff=[];let add=0,chg=0,skip=0;
  for(const r of d.rows){const id=keys.map(k=>r[k]).join('|');if(!id.replaceAll('|','')){skip++;continue}const was=up.get(id)?.data||have.get(id),data={...was};for(const[a,b]of Object.entries(r))if(b!==''||!was)data[a]=b;
   if(!was||names.some(k=>was[k]!==data[k]))up.set(id,{dataset:name,row_key:id,data,updated_at:new Date().toISOString()})}
  up.forEach((x,id)=>{const was=have.get(id);if(!was)return add++;chg++;if(diff.length<8)diff.push(`<tr><td>${esc(id)}</td><td>${names.filter(k=>was[k]!==x.data[k]).map(k=>`${esc(LB[k]||k)}: ${esc(was[k])} → <b>${esc(x.data[k])}</b>`).join('<br>')}</td></tr>`)});
  pop('สิ่งที่จะเปลี่ยน',`${tiles([['เพิ่มใหม่',num(add)],['อัปเดต',num(chg)],['คีย์ว่าง (ข้าม)',num(skip)]])}${diff.length?`<p>ตัวอย่างแถวที่เปลี่ยน</p><div class="tw"><table>${diff.join('')}</table></div>`:''}<p class="mu">ช่องว่างในไฟล์ใหม่จะไม่ทับข้อมูลเดิม</p>`,async()=>{
   const all_=[...up.values()];ok(await sb.from('ktis3_dbf_set').upsert({dataset:name,fields:d.fields,keys,updated_at:new Date().toISOString()}));
   for(let i=0;i<all_.length;i+=500)ok(await sb.from('ktis3_dbf_row').upsert(all_.slice(i,i+500)));
   await sb.from('ktis3_edit_log').insert({tbl:name,action:'dbf',new:{file:file.name,add,chg}});await vault();pop('บันทึกแล้ว',`เพิ่ม ${num(add)} อัปเดต ${num(chg)} แถว`)},'?','บันทึก',true)},ic_,'ตรวจสอบ',true)}

/* รายงานพร้อมช่องเซ็น */
function rptPage(){page.innerHTML=`<div class="box bar"><select id="rm">${MODS.filter(m=>S[m.id].user&&m.report).map(m=>`<option value="${m.id}">${m.name}</option>`).join('')}</select><input type="date" id="r1" value="${iso(Date.now())}"> ถึง <input type="date" id="r2" value="${iso(Date.now())}"><button class="b" id="mk">แสดงรายงาน</button><button id="prt">พิมพ์ / PDF</button></div><iframe id="pv_" title="ตัวอย่างรายงาน" style="position:static;height:75vh;background:#fff;display:block"></iframe>`;
 const f=$('#pv_');let ready=false;
 $('#mk').onclick=()=>run(async()=>{const m=MODS.find(x=>x.id==$('#rm').value),a=$('#r1').value,b=$('#r2').value,r=await m.report(S[m.id].sb,a,b);
  f.srcdoc=`<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;700&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:10mm;@bottom-right{content:"หน้า " counter(page) "/" counter(pages)}}body{font:12px Sarabun,sans-serif;color:#10233f}h1{color:#1456b8;font-size:19px;margin:0;border-bottom:3px solid #1456b8}h3{color:#1456b8}table{width:100%;border-collapse:collapse}th,td{border:1px solid #8aa6cf;padding:3px 5px;text-align:right}th{background:#e3edfb}td:first-child{text-align:left}tr{break-inside:avoid}.sg{display:flex;gap:30px;margin-top:40px;text-align:center;break-inside:avoid}.sg div{flex:1;line-height:2.4}</style>
  <h1>KTIS 3: รายงาน${esc(m.name)}</h1><p>ช่วงวันที่ ${th(a)} ถึง ${th(b)} | พิมพ์ ${new Date().toLocaleString('th-TH')} โดย ${esc(S[m.id].user.name)}</p><table><tr>${r.kpis.map(k=>`<th>${k[0]}</th>`).join('')}</tr><tr>${r.kpis.map(k=>`<td>${k[1]}</td>`).join('')}</tr></table>
  ${r.sheets.filter(s=>!s.noPrint).map(s=>`<h3>${s.name}</h3><table><thead><tr>${s.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${s.rows.map(x=>`<tr>${x.map(v=>`<td>${typeof v=='number'?num(v,2):esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('')}
  <div class="sg">${['ผู้จัดทำ','ผู้ตรวจสอบ','ผู้อนุมัติ'].map(x=>`<div>ลงชื่อ ................................<br>(................................)<br>${x}<br>วันที่ ....../....../......</div>`).join('')}</div>`;ready=true});
 $('#prt').onclick=()=>ready?f.contentWindow.print():pop('กดแสดงรายงานก่อน','',null,'!')}
/* อัปเดตสด: เปลี่ยนเฉพาะข้อมูล ไม่โหลดหน้าใหม่ */
const rf=el('<span id="rf"><button>🟢 ข้อมูลสด</button></span>');$('#clk').before(rf);
document.head.append(el('<style>#rf{margin-left:auto;white-space:nowrap}#clk{margin-left:0}.moved{animation:moved 2.5s}@keyframes moved{0%,40%{background:#fff1a8}}@media(max-width:760px){#user{margin-left:6px}}</style>'));
let busy=false,pending=false,at=Date.now(),listening=false;
const typing=d=>/^(INPUT|SELECT|TEXTAREA)$/.test(d.activeElement?.tagName);
async function inPlace(f){const w=f.contentWindow,d=f.contentDocument,id=f.id.slice(2),y=w.scrollY;
 if(id=='cane'&&w.range){if(['imp','match'].includes(d.querySelector('#nv .on')?.dataset.v)||d.querySelector('#md')?.style.display=='block')return true;await w.range()}
 else if(id=='power'&&w.load){if(d.querySelector('dialog[open]')||/กรอก|นำเข้า|PR/.test(d.querySelector('#nv .on')?.textContent||'')||d.querySelector('#au')?.textContent!='ออกจากระบบ')return true;
  const a=d.querySelector('#from'),b=d.querySelector('#to'),av=a.value,bv=b.value;await w.load();if(a.dataset.user)a.value=av;if(b.dataset.user)b.value=bv;w.render()}
 else{const btn=[...d.querySelectorAll('button')].find(x=>x.textContent.includes('รีเฟรช')&&x.offsetParent);if(!btn)return false;btn.click()}
 w.scrollTo(0,y);return true}
async function liveHome(){const home=$('#home'),y=home.scrollTop,first=b=>b.firstChild?.textContent??'',was=[...dashEl.querySelectorAll('.blk strong,.blk .cells b')].map(first),open=!!dashEl.querySelector('#rank details')?.open,qy=dashEl.querySelector('.qt')?.scrollTop||0;
 await(old.open?report():dash());if(open)dashEl.querySelector('#rank details')?.setAttribute('open','');const q=dashEl.querySelector('.qt');if(q)q.scrollTop=qy;home.scrollTop=y;
 [...dashEl.querySelectorAll('.blk strong,.blk .cells b')].forEach((b,i)=>{const n=b.firstChild;if(was[i]==null||!n||was[i]==n.textContent)return;b.classList.add('moved');
  const m=n.textContent.match(/^([\d,]+(\.\d+)?)(.*)$/),from=parseFloat(was[i].replace(/,/g,''));if(n.nodeType!=3||!m||isNaN(from))return;
  const to=parseFloat(m[1].replace(/,/g,'')),dp=m[2]?m[2].length-1:0,t0=performance.now(),step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1200));n.textContent=num(from+(to-from)*k,dp)+m[3];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
async function refresh(manual){if(busy||document.hidden||document.querySelector('.pop')||(!manual&&typing(document)))return;const h=location.hash.slice(1),f=document.getElementById('f_'+h);
 if(f&&!manual&&(typing(f.contentDocument)||Date.now()-(+f.dataset.touch||0)<10000))return;
 busy=true;try{let done=true;
  if(f)done=await inPlace(f);else if(h=='data')await page.reload?.();else if(!PAGES[h])await liveHome();
  if(!done&&manual)pop('หน้านี้ยังอัปเดตในที่ไม่ได้','โหลดใหม่จะกลับไปหน้าแรกของเมนูนี้ และข้อมูลที่กรอกค้างไว้จะหาย',()=>f.contentWindow.location.reload(),'?','โหลดใหม่');
  pending=false;at=Date.now();miss=null;$('#bell')?.remove();await remind(h);rf.firstChild.title='อัปเดตล่าสุด '+new Date().toLocaleTimeString('th-TH')}catch(e){console.warn(e)}finally{busy=false}}
function listen(){const sb=db();if(listening||!sb)return;listening=true;sb.channel('ktis3').on('postgres_changes',{event:'*',schema:'public'},p=>{if(p.table=='cane_weigh')mix=null;pending=true}).subscribe()}
rf.firstChild.onclick=()=>refresh(true);addEventListener('hashchange',()=>pending=true);
setInterval(()=>{listen();if(pending||Date.now()-at>=60000)refresh()},3000);
new MutationObserver(r=>r.forEach(x=>x.addedNodes.forEach(f=>{if(f.tagName=='IFRAME')f.addEventListener('load',()=>{const touch=()=>f.dataset.touch=Date.now();touch();f.contentDocument.addEventListener('change',e=>{if(e.target.id=='from'||e.target.id=='to')e.target.dataset.user=1});['input','pointerdown','keydown','wheel','touchmove'].forEach(n=>f.contentDocument.addEventListener(n,touch,{passive:true}))})}))).observe($('#view'),{childList:true});

/* แดชบอร์ดใหม่ + ใบ PR */
const home=$('#home'),dashEl=el('<div id="dash">กำลังโหลด...</div>'),old=el('<details id="old"><summary>ตารางละเอียดและกราฟเดิม (เลือกช่วงวันที่)</summary></details>');
old.append(home.querySelector('.bar'),$('#rep'));home.append(dashEl,old);
document.head.append(el(`<style>#old>summary{cursor:pointer;padding:12px;font-weight:600}
.jump{display:flex;gap:6px;overflow-x:auto;margin-bottom:12px}.jump button{white-space:nowrap;border-radius:99px;background:#fff;border:1px solid var(--bd)}
.sec{--c:#1456b8;background:#fff;border:1px solid var(--bd);border-radius:20px;overflow:hidden;margin-bottom:16px}
.sec .top{min-height:130px;color:#fff;padding:16px 18px;background-size:cover;background-position:center;display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap}.sec .top h2{margin:0}.sec .top button{background:#fff;color:#10233f}
.sec .body{padding:14px}.sec .kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.sec .kp a{text-decoration:none;color:inherit;border:1px solid var(--bd);border-left:5px solid var(--c);border-radius:14px;padding:10px 12px}.sec .kp a:hover{box-shadow:0 6px 18px #10233f22}.sec .kp small{display:block;color:var(--mu)}.sec .kp b{font-size:25px;color:var(--c)}
.days{display:flex;gap:6px;align-items:flex-end;height:110px;margin-top:12px}.days button{flex:1;min-width:0;height:100%;padding:0;background:none;display:flex;flex-direction:column;justify-content:flex-end;font-size:11px}.days i{display:block;background:var(--c);border-radius:6px 6px 0 0;min-height:3px}
.link{margin:10px 0 0;padding:6px 12px;border-radius:10px;background:#eef4fd}
.sec{border-radius:18px;padding-bottom:14px;box-shadow:0 4px 18px #10233f14}
.hd{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#f7f8fb;border-bottom:1px solid var(--bd)}.hd h2{margin:0;font-size:17px;display:flex;gap:8px;align-items:center}.hd h2 i{width:12px;height:22px;border-radius:4px}.tag{margin-left:auto;font-size:12px;border:1px solid var(--bd);border-radius:8px;padding:2px 10px;background:#fff}
.row4{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;padding:14px 14px 0}
.big,.kc{text-decoration:none;border-radius:16px;padding:12px 16px}.big{grid-column:span 2;color:#fff;background-size:cover;background-position:center;box-shadow:0 8px 22px #10233f33}.big b{display:block;font-size:40px;line-height:1.2}.big small{font-size:15px}.big em{background:#ffffff33}
.kc{color:var(--tx);border:1px solid var(--bd);border-top:3px solid var(--k);background:linear-gradient(170deg,color-mix(in srgb,var(--k) 9%,#fff),#fff 65%)}.kc b{display:block;font-size:30px}.kc b small{font-size:13px;color:var(--mu)}
.big em,.kc em{font-style:normal;font-size:12px;border-radius:99px;padding:2px 9px}.kc em{color:var(--k);background:color-mix(in srgb,var(--k) 13%,#fff)}.kc em:empty{display:none}.big p,.kc p{margin:4px 0 0}
.sec .days,.sec .sub,.sec .link,.sec .qbar,.sec .pad,#rank details,#queue .qt,.flow6{margin-left:14px;margin-right:14px}.sec .days{height:120px}.sub{margin-top:18px!important}
.flow6{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}
.st{display:block;text-align:left;border-radius:16px;padding:12px;border:1px solid color-mix(in srgb,var(--k) 35%,#fff);background:linear-gradient(180deg,color-mix(in srgb,var(--k) 14%,#fff),#fff)}.st>span{font-weight:700}.st>b{display:block;text-align:center;font-size:46px;line-height:1.3}.st>b small{font-size:14px}
.mix{display:flex;height:8px;border-radius:9px;overflow:hidden;background:#e6e9f0;margin:6px 0}.mix i{display:block}.lg{display:flex;justify-content:space-between;font-size:12px}.lg i,.dot_{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px}
.qbar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.tabs_{display:flex;gap:4px;overflow-x:auto;background:#eef0f4;border-radius:99px;padding:4px}.tabs_ button{background:none;border-radius:99px;white-space:nowrap}.tabs_ button.on{background:#fff;color:#1456b8;font-weight:700;box-shadow:0 2px 8px #10233f22}.tabs_ em{font-style:normal;font-size:12px;background:#10233f14;border-radius:99px;padding:0 7px}
.qt{margin-top:10px;max-height:460px}.qt th,.qt td{text-align:left;padding:9px 12px}.qt td small{display:block;color:var(--mu)}.qt td small.in{display:inline}.qt tbody tr{cursor:pointer}.qt tbody tr:hover td{background:#eef4fd}.net_{font-size:16px}
.pill{border-radius:99px;padding:3px 10px;font-size:12px;font-weight:700;color:var(--k);background:color-mix(in srgb,var(--k) 13%,#fff)}.prog{display:flex;gap:4px}.prog i{width:24px;height:5px;border-radius:9px;background:#dde1e9}
.rank{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:10px;padding:10px 14px 0}#rank details .rank{padding-left:0;padding-right:0}
.drv{display:flex;gap:12px;align-items:center;border:1px solid var(--bd);border-radius:16px;padding:10px 14px}.drv .no{width:38px;height:38px;flex:none;display:grid;place-items:center;border-radius:50%;background:#eef0f4;font-weight:700;font-size:17px}.drv .who_{flex:1;min-width:0}.drv small{display:block;color:var(--mu);font-size:12px}.drv .val{text-align:right}.drv .val b{font-size:22px;color:#1456b8}.drv em{font-style:normal;font-size:12px;border-radius:99px;padding:1px 8px;background:#e7f6ee;color:#15803d;white-space:nowrap}.drv em.bad_{background:#fdecec;color:#b91c1c}
.top1{background:linear-gradient(120deg,#fff4cc,#fff)}.top2{background:linear-gradient(120deg,#eceff4,#fff)}.top3{background:linear-gradient(120deg,#fde8d7,#fff)}

.blks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:16px}.blk{background:#fff;border:1px solid var(--bd);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 18px #10233f14;transition:.2s}.blk:hover{transform:translateY(-3px);box-shadow:0 12px 28px #10233f26}.blk.wide{grid-column:span 2}
.blk header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px;min-height:72px;color:#fff;background-size:cover;background-position:center}.blk header h2{margin:0;font-size:17px}.blk header button{background:#ffffffe6;color:#10233f;padding:3px 10px;font-size:12px}
.blk a{text-decoration:none;color:inherit}.blk .mn{display:block;padding:10px 14px 4px}.blk .mn span{color:var(--mu);font-size:13px}.blk .mn strong{display:block;font-size:34px;line-height:1.25;color:var(--c)}
.cells{display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:6px;padding:0 10px}.cells a{background:color-mix(in srgb,var(--c) 8%,#fff);border-radius:10px;padding:6px 8px}.cells span{display:block;font-size:11px;color:var(--mu)}.cells b{font-size:16px;overflow-wrap:anywhere}
.blk .days{margin:auto 10px 10px;padding-top:10px;height:80px}.blk .days small{display:none}.blk .days button{font-size:10px}.blk>.err{margin:8px 14px}

.blk header{position:relative;overflow:hidden;justify-content:flex-start}.blk header .tt{flex:1}.blk header button{position:relative;z-index:1}
.blk header::after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(100deg,transparent,#ffffff66,transparent);animation:shine 4.5s ease-in-out infinite;pointer-events:none}
.ic{font-style:normal;font-size:32px;display:inline-block;animation:bob 1.6s ease-in-out infinite alternate}.i_cutter{animation:drv 2.4s ease-in-out infinite alternate}.i_power{animation:zap 1.3s infinite}.i_leaf,.i_cane{transform-origin:bottom;animation:sway 2s ease-in-out infinite alternate}
.enter .blk{animation:rise .6s backwards}.enter .blk:nth-child(2){animation-delay:.08s}.enter .blk:nth-child(3){animation-delay:.16s}.enter .blk:nth-child(4){animation-delay:.24s}.enter .blk:nth-child(5){animation-delay:.32s}.enter .blk:nth-child(6){animation-delay:.4s}.enter .blk:nth-child(7){animation-delay:.48s}.enter .blk:nth-child(8){animation-delay:.56s}
.enter .days i{animation:growh 1.1s .4s cubic-bezier(.2,.9,.3,1.2) both}.blk .days button:last-child i{animation:glow 1.4s ease-in-out infinite alternate}.cells a{transition:.2s}.cells a:hover{transform:scale(1.05)}
@keyframes shine{0%,55%{left:-40%}100%{left:130%}}@keyframes drv{from{transform:translateX(-4px)}to{transform:translateX(8px)}}@keyframes zap{0%,100%{transform:scale(1)}10%{transform:scale(1.35);filter:drop-shadow(0 0 8px #ffe34d)}20%{transform:scale(1)}}@keyframes sway{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}@keyframes growh{from{height:0}}@keyframes glow{to{filter:brightness(1.5);box-shadow:0 0 10px var(--c)}}
@media(max-width:1100px){.blks{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.blks{grid-template-columns:1fr}.blk.wide{grid-column:auto}}
@media(max-width:600px){.big{grid-column:1/-1}.row4,.flow6{grid-template-columns:1fr 1fr}.sec .days button small{display:none}}</style>`));
const nf=(v,d=0)=>v==null?'–':num(v,d),total=(a,f)=>a.reduce((s,r)=>s+(+f(r)||0),0);
const perDay=(a,dc,f)=>{const m={};a.forEach(r=>m[r[dc]]=(m[r[dc]]||0)+(+f(r)||0));return Object.entries(m).sort()};
const limit=()=>{try{return +localStorage.getItem('ktis3_mlimit')||10}catch(e){return 10}};
const imgs={},imgs_={};
async function photo(id,file){return imgs[id]??=(async()=>{
 const load=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(src);i.onerror=()=>r('');i.src=src});
 let src=await load(`img/${id}.jpg`);
 if(!src&&file)try{const found=(await (await fetch(file)).text()).match(/data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]{30000,}/g);if(found)src=found.sort((a,b)=>b.length-a.length)[0]}catch(e){}
 return src})()}
let flight,secs=[],dseq=0,mix,names_,tab='ทั้งหมด',qf='',span='วัน';
const day_=(sb,d)=>every(()=>sb.from('cane_ticket').select('weigh_date,weigh_docc,dumpn_docc,dumpn_time,farmr_code,truck_code,truck_numb,weigh_tmin,weigh_tmou,weigh_cane,cane_type,has_chem,ccs,sweet_cane').eq('weigh_date',d).order('weigh_docc',{ascending:false}));
let fp;
function farmers_(sb){return fp??=(async()=>{const m={};
 try{(await every(()=>sb.from('ktis3_dbf_row').select('data').not('data->>FARMR_SNAM','is',null).order('dataset').order('row_key'))).forEach(({data:x})=>m[x.FARMR_CODE]=[x.FARMR_FNAM,x.FARMR_SNAM,x.FARMR_LNAM].filter(Boolean).join(' '))}catch(e){}
 try{(await every(()=>sb.from('cane_farmer').select('code,name').order('code'))).forEach(x=>m[x.code]=x.name)}catch(e){}
 return names_=m})()}
const ST={'รอชั่งเข้า':['#b91c1c','⏳',0],'รอดัมพ์':['#c2410c','⏳',2],'รอชั่งออก':['#1456b8','⏳',3],'ชั่งออกแล้ว':['#15803d','✔',4]};
const stat=r=>r.weigh_tmou?'ชั่งออกแล้ว':r.dumpn_time?'รอชั่งออก':r.weigh_tmin?'รอดัมพ์':'รอชั่งเข้า';
const kname=v=>{const x=String(v??'').trim();return /ไหม้/.test(x)?'อ้อยไฟไหม้':/สด/.test(x)?'อ้อยสด':x?'ประเภท '+x:'ไม่ระบุ'};
const kcol=n=>n=='อ้อยสด'?'#22a366':n=='อ้อยไฟไหม้'?'#9a3412':['#1456b8','#c28a0e','#7c3aed','#64748b'][n.length%4];
const split=(a,w=()=>1)=>{const m={};a.forEach(r=>{const k=kname(r.cane_type);m[k]=(m[k]||0)+ +(w(r)||0)});return Object.entries(m).sort((x,y)=>y[1]-x[1])};
const bar_=(a,unit)=>{const t=total(a,x=>x[1]);return`<div class="mix">${a.map(([n,v])=>`<i style="width:${t?v/t*100:0}%;background:${kcol(n)}"></i>`).join('')}</div>${a.map(([n,v])=>`<div class="lg"><span><i style="background:${kcol(n)}"></i>${esc(n)}</span><b>${nf(v,unit=='ตัน'?2:0)} <small>${unit}</small></b></div>`).join('')}`};
const head=(i,s,tag)=>`<div class="hd"><h2><i style="background:${s.color}"></i>${s.name}</h2><span class="tag">${tag}</span><button data-pr="${i}">ออกใบ PR</button></div>`;
const hero=(s,label,value,unit,pill,sub)=>`<a class="big" href="${link(s.id)}" style="background-image:linear-gradient(105deg,${s.color} 45%,${s.color}99)${s.img?`,url('${s.img}')`:''}"><span>${label}</span><b>${value}<small> ${unit}</small></b><p><em>${pill}</em> ${sub}</p></a>`;
const mini=(s,label,value,pill,sub,c=s.color,extra='')=>`<a class="kc" href="${link(s.id)}" style="--k:${c}" ${extra}><span>${label}</span><b>${value}</b><p><em>${pill}</em> ${sub}</p></a>`;
const chart_=s=>{const d=s.days.slice(-10),max=Math.max(...d.map(x=>x[1]),1);return`<div class="days">${d.map(([k,v])=>`<button data-d="${k}" title="${nf(v,2)}"><small>${nf(v)}</small><i style="height:${v/max*65}%"></i>${th(k).replace(/ \d+$/,'')}</button>`).join('')}</div>`};

function caneView(s,i){if(s.err)return head(i,s,'โหลดไม่สำเร็จ')+`<p class="err pad">${esc(s.err)}</p>`;
 const all=split(s.mix,r=>r.weigh_cane),tot=total(all,x=>x[1]),dm=split(s.mix.filter(r=>r.weigh_date==s.d),r=>r.weigh_cane),dt=total(dm,x=>x[1]),day=s.d?th(s.d):'–';
 const pct=(a,t,n)=>t?nf((a.find(x=>x[0]==n)?.[1]||0)/t*100,2)+'%':'–';
 const kinds=all.slice(0,2).map(([n])=>mini(s,n,`<small>สะสม </small>${pct(all,tot,n)}`,'ประจำวัน '+day,pct(dm,dt,n),kcol(n))).join('');
 const T=s.tk,n=a=>a.length,cards=[['รอชั่งเข้า',T.filter(r=>!r.weigh_tmin),'#b91c1c'],['ชั่งเข้าแล้ว',T.filter(r=>r.weigh_tmin),'#1456b8'],['รอดัมพ์',T.filter(r=>stat(r)=='รอดัมพ์'),'#c2410c'],['ดัมพ์แล้ว',T.filter(r=>r.dumpn_time),'#c28a0e'],['รอชั่งออก',T.filter(r=>stat(r)=='รอชั่งออก'),'#0d9488'],['ชั่งออกแล้ว',T.filter(r=>r.weigh_tmou),'#15803d']];
 return head(i,s,'ตัวเลขใหญ่ = สะสมถึงเมื่อวาน')+`<div class="row4">${hero(s,'น้ำหนักอ้อย สะสม',nf(s.tonAll,2),'ตัน','เฉพาะวันที่ '+day,`<strong>${nf(s.tonDay,2)}</strong> ตัน ${nf(s.trips)} เที่ยว`)}${kinds}${mini(s,'CCS เฉลี่ย',`<small>สะสม </small>${nf(s.ccsAll,2)}`,'ประจำวัน '+day,nf(s.ccsDay,2))}</div>${chart_(s)}
 <h3 class="sub">สถานะลาน ${s.tkd?th(s.tkd):''} <small class="mu">จากข้อมูลที่นำเข้าล่าสุด</small></h3>
 <div class="flow6">${cards.map(([nm,a,c])=>`<button class="st" data-tab="${nm}" style="--k:${c}"><span>${nm}</span><b>${nf(n(a))}<small> คัน</small></b>${bar_(split(a),'คัน')}</button>`).join('')}</div><div id="queue"></div>`}

const MAIN={cane:1,cutter:1,leaf:1,moist:0,byproduct:1,env:0,power:1,north3:1},WIDE=['cane','cutter','power','north3'];
const ICO={cane:'🎋',cutter:'🚜',leaf:'🍃',moist:'💧',byproduct:'📦',env:'🤝',power:'⚡',north3:'📈'};
let entered=false;
function enter(){const g=dashEl.querySelector('.blks');if(!g)return;g.classList.add('enter');
 g.querySelectorAll('.mn strong,.cells b').forEach(b=>{const n=b.firstChild,full=b.dataset.v??=n?.textContent||'',m=full.match(/^([\d,]+(\.\d+)?)(.*)$/);if(n?.nodeType!=3||!m)return;
  const to=parseFloat(m[1].replace(/,/g,'')),dp=m[2]?m[2].length-1:0,t0=performance.now(),step=t=>{if(!n.isConnected)return;const k=Math.min(1,Math.max(0,(t-t0)/1400));n.textContent=k<1?num(to*(1-(1-k)**3),dp)+m[3]:full;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
addEventListener('hashchange',()=>{if(!location.hash.slice(1).replace('home',''))setTimeout(enter,50)});
function block(s,i){const k=MAIN[s.id],m=s.stats[k]||['','–'],rest=s.stats.filter((_,j)=>j!=k);
 if(s.id=='cane'&&!s.err)rest.splice(1,0,['CCS เฉลี่ยสะสม',nf(s.ccsAll,2)]);
 return`<article class="blk ${WIDE.includes(s.id)?'wide':''}" style="--c:${s.color}"><header style="background-image:linear-gradient(100deg,${s.color} 40%,${s.color}88)${s.img?`,url('${s.img}')`:''}"><i class="ic i_${s.id}">${ICO[s.id]}</i><div class="tt"><h2>${s.name}</h2><small>${s.d?'ข้อมูล '+th(s.d):'ยังไม่มีข้อมูล'}</small></div><button data-pr="${i}">ใบ PR</button></header>
 ${s.err?`<p class="err">โหลดไม่สำเร็จ: ${esc(s.err)}</p>`:''}<a class="mn" href="${link(s.id)}"><span>${m[0]}</span><strong>${m[1]}</strong></a>
 <div class="cells">${rest.map(([n,v])=>`<a href="${link(s.id)}" ${n.startsWith('เกณฑ์')?'data-lim':''}><span>${n}</span><b>${v}</b></a>`).join('')}</div>${chart_(s)}</article>`}
function caneMore(s){if(!s.tk)return'';const T=s.tk,cards=[['รอชั่งเข้า',T.filter(r=>!r.weigh_tmin),'#b91c1c'],['ชั่งเข้าแล้ว',T.filter(r=>r.weigh_tmin),'#1456b8'],['รอดัมพ์',T.filter(r=>stat(r)=='รอดัมพ์'),'#c2410c'],['ดัมพ์แล้ว',T.filter(r=>r.dumpn_time),'#c28a0e'],['รอชั่งออก',T.filter(r=>stat(r)=='รอชั่งออก'),'#0d9488'],['ชั่งออกแล้ว',T.filter(r=>r.weigh_tmou),'#15803d']];
 return`<section class="sec"><div class="hd"><h2><i style="background:${s.color}"></i>สถานะลานและชาวไร่</h2><span class="tag">${s.tkd?th(s.tkd):'–'}</span></div><div class="flow6" style="margin-top:14px">${cards.map(([nm,a,c])=>`<button class="st" data-tab="${nm}" style="--k:${c}"><span>${nm}</span><b>${nf(a.length)}<small> คัน</small></b>${bar_(split(a),'คัน')}</button>`).join('')}</div><div id="queue"></div></section>`}
function cutterMore(s){return s.rows?`<section class="sec"><div class="hd"><h2><i style="background:${s.color}"></i>ผลงานคนขับรถตัด</h2><span class="tag">${s.d?th(s.d):'–'}</span></div>${s.note?`<p class="link">🔗 ${s.note}</p>`:''}<div id="rank"></div></section>`:''}

function queue(){const s=secs[0],box=$('#queue');if(!box||!s.tk)return;
 const tabs=['ทั้งหมด','รอชั่งเข้า','รอดัมพ์','รอชั่งออก','ชั่งออกแล้ว'],in_=(r,t)=>t=='ทั้งหมด'||(t=='ชั่งเข้าแล้ว'?!!r.weigh_tmin:t=='ดัมพ์แล้ว'?!!r.dumpn_time:stat(r)==t);
 const nm=r=>s.names[r.farmr_code]||'ยังไม่มีชื่อ';
 box.innerHTML=`<h3 class="sub">รายชื่อชาวไร่และสถานะ</h3><div class="qbar"><div class="tabs_">${tabs.map(t=>`<button data-t_="${t}" class="${t==tab?'on':''}">${t} <em>${s.tk.filter(r=>in_(r,t)).length}</em></button>`).join('')}</div><input id="qf" placeholder="ค้นเลขใบชั่ง ทะเบียน โควตา ชื่อ" value="${esc(qf)}"></div><div class="tw qt"><table><thead><tr><th>ใบชั่ง</th><th>ทะเบียน</th><th>โควตา</th><th>ชนิดอ้อย</th><th>สถานะ</th><th>ความคืบหน้า</th><th>สุทธิ (ตัน)</th></tr></thead><tbody></tbody></table></div>`;
 const rows=()=>{const q=qf.trim().toLowerCase(),a=s.tk.filter(r=>in_(r,tab)&&[r.weigh_docc,r.truck_code,r.farmr_code,nm(r)].join(' ').toLowerCase().includes(q));
  box.querySelector('tbody').innerHTML=a.slice(0,200).map(r=>{const t=stat(r),[c,,lv]=ST[t],k=kname(r.cane_type),hm=String(r.weigh_tmou||r.weigh_tmin||'').slice(0,5);return`<tr data-r="${esc(r.weigh_docc)}"><td><b>${esc(r.weigh_docc)}</b></td><td><b>${esc(r.truck_code)}</b><small>${r.truck_numb?'เบอร์ '+esc(r.truck_numb):''}</small></td><td><b>${esc(r.farmr_code)}</b><small>${esc(nm(r))}</small></td><td><i class="dot_" style="background:${kcol(k)}"></i>${esc(k)}</td><td><span class="pill" style="--k:${c}">${t}</span> <small class="in">${hm}</small></td><td><span class="prog">${[1,2,3,4].map(x=>`<i ${x<=lv?`style="background:${c}"`:''}></i>`).join('')}</span></td><td><b class="net_">${r.weigh_cane?nf(r.weigh_cane,3):'–'}</b></td></tr>`}).join('')||'<tr><td colspan="7">ไม่พบรายการ</td></tr>';
  box.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>{const r=s.tk.find(x=>x.weigh_docc==e.dataset.r);pop(esc(nm(r)),[['โควตา',r.farmr_code],['ใบชั่ง',r.weigh_docc],['ใบเท',r.dumpn_docc],['ทะเบียน',r.truck_code],['ชั่งเข้า',r.weigh_tmin],['ดัมพ์',r.dumpn_time],['ชั่งออก',r.weigh_tmou],['CCS',r.ccs??r.sweet_cane]].map(([k,v])=>`<p class="hist"><span>${k}</span><b>${esc(v??'–')}</b></p>`).join(''),null,'👨‍🌾')})};
 rows();$('#qf').oninput=e=>{qf=e.target.value;rows()};
 box.querySelectorAll('[data-t_]').forEach(b=>b.onclick=()=>{tab=b.dataset.t_;queue()})}

function cutterView(s,i){if(s.err)return head(i,s,'โหลดไม่สำเร็จ')+`<p class="err pad">${esc(s.err)}</p>`;
 const st=s.stats;return head(i,s,s.d?'ข้อมูลวันที่ '+th(s.d):'ยังไม่มีข้อมูล')+`<div class="row4">${hero(s,'อ้อยจากรถตัด สะสม',st[1][1],'ตัน','ประจำวัน',`<strong>${st[0][1]}</strong> ตัน`)}${mini(s,'รถที่วิ่ง',st[2][1]+'<small> คัน</small>','เที่ยว',st[3][1])}${mini(s,'น้ำมันประจำวัน',st[4][1]+'<small> ล.</small>','ลิตร/ตัน',st[5][1],'#c2410c')}${mini(s,'คนขับ / รถในทะเบียน',nf(s.master.length),'คัน','')}</div>${chart_(s)}${s.note?`<p class="link">🔗 ${s.note}</p>`:''}<div id="rank"></div>`}

function rank(){const s=secs[1],box=$('#rank');if(!box||!s.rows)return;
 const M=Object.fromEntries(s.master.map(m=>[m.cutter,m])),g={};
 s.rows.filter(r=>span=='สะสม'||r.d==s.d).forEach(r=>{const x=g[r.cutter]??={c:r.cutter,tons:0,trips:0,fuel:0,days:0,driver:r.driver};x.tons+=+r.tons||0;x.trips+=+r.trips||0;x.fuel+=+r.fuel||0;if(+r.trips>0)x.days++});
 const a=Object.values(g).sort((x,y)=>y.tons-x.tons),max=a[0]?.tons||1;
 const card=(x,n)=>{const m=M[x.c]||{},lt=x.tons?x.fuel/x.tons:null,goal=+m.daily_target*(span=='สะสม'?x.days:1),p=goal?x.tons/goal*100:null,bad=lt!=null&&+m.norm&&lt>+m.norm;
  return`<div class="drv ${n<3?'top'+(n+1):''}"><span class="no">${['🥇','🥈','🥉'][n]||n+1}</span><div class="who_"><b>${esc(m.driver||x.driver||'ไม่ระบุชื่อ')}</b><small>รถ ${esc(x.c)}${m.dist?' เขต '+esc(m.dist):''}</small><div class="mix"><i style="width:${Math.min(100,p??x.tons/max*100)}%;background:${p==null?'#1456b8':p>=100?'#15803d':p>=70?'#c28a0e':'#b91c1c'}"></i></div><small>${p==null?'ไม่มีเป้า':'ได้ '+nf(p)+'% ของเป้า'} · ${nf(x.trips)} เที่ยว</small></div><div class="val"><b>${nf(x.tons,2)}</b><small>ตัน</small><em class="${bad?'bad_':''}">${lt==null?'–':nf(lt,2)} ล./ตัน</em></div></div>`};
 box.innerHTML=`<div class="qbar"><h3 class="sub">อันดับคนขับรถตัด</h3><div class="tabs_">${['วัน','สะสม'].map(k=>`<button data-sp="${k}" class="${k==span?'on':''}">${k=='วัน'?'ประจำวัน':'สะสม'}</button>`).join('')}</div></div><div class="rank">${a.slice(0,9).map(card).join('')}</div>${a.length>9?`<details><summary>ดูอันดับ 10 ถึง ${a.length}</summary><div class="rank">${a.slice(9).map((x,n)=>card(x,n+9)).join('')}</div></details>`:''}`;
 box.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{span=b.dataset.sp;rank()})}

function otherView(s,i){const[first,...rest]=s.stats;return head(i,s,s.d?'ข้อมูลวันที่ '+th(s.d):'ยังไม่มีข้อมูล')+(s.err?`<p class="err pad">${esc(s.err)}</p>`:'')+(first?`<div class="row4">${hero(s,first[0],first[1],'',s.name,'')}${rest.map(([k,v])=>mini(s,k,v,'','',s.color,k.startsWith('เกณฑ์')?'data-lim':'')).join('')}</div>${chart_(s)}`:'')}

async function collect(sb){const td=window.KTIS_DATE||iso(Date.now()),yd=window.KTIS_DATE||iso(Date.now()-864e5);
 const get=(t,c,dc,o)=>every(()=>{let q=sb.from(t).select(c).lte(dc,yd).order(dc);if(o)q=q.order(o);return q});
 const last=a=>a.length?a[a.length-1]:[null,null],on=(a,d,dc='d')=>a.filter(r=>r[dc]==d);
 const jobs=[
 ['cane','รับอ้อย','#15803d','cane_receive.html',async()=>{const D=await get('cane_match_daily','d,weigh_rows,weigh_tons','d'),days=perDay(D,'d',r=>r.weigh_tons),[d,v]=last(days);
  const N=await every(()=>sb.from('cane_ticket').select('weigh_docc,truck_code,weigh_cane').eq('weigh_date',td).order('weigh_docc'));
    const R=await get('cane_receive_daily','work_date,tons,avg_sweet_cane','work_date'),ccs=a=>total(a,r=>r.tons)?total(a,r=>r.avg_sweet_cane*r.tons)/total(a,r=>r.tons):null;
  return{ccsAll:ccs(R),ccsDay:ccs(on(R,d,'work_date')),tonDay:v,tonAll:total(D,r=>r.weigh_tons),trips:total(on(D,d),r=>r.weigh_rows),d,days,stats:[['ประจำวัน (ตัน)',nf(v,2)],['สะสมถึงเมื่อวาน (ตัน)',nf(total(D,r=>r.weigh_tons),2)],['เที่ยวประจำวัน',nf(total(on(D,d),r=>r.weigh_rows))],['🔴 วันนี้ เรียลไทม์ (ตัน)',N.length?nf(total(N,r=>r.weigh_cane),2):'รอข้อมูล'],['🔴 รถเข้าวันนี้ (คัน)',nf(new Set(N.map(r=>r.truck_code)).size)],['🔴 เที่ยววันนี้',nf(N.length)]]}}],
 ['cutter','ยอดรถตัดอ้อย','#c2410c','index1.html',async()=>{const D=await get('cutter_day','d,cutter,trips,tons,fuel','d','cutter'),days=perDay(D,'d',r=>r.tons),[d,v]=last(days),x=on(D,d),fu=total(x,r=>r.fuel);
  const M=await every(()=>sb.from('cutter_master').select('cutter,driver,dist,daily_target,norm').order('cutter'));
  return{rows:D,master:M,d,days,stats:[['ตันประจำวัน',nf(v,2)],['ตันสะสม',nf(total(D,r=>r.tons),2)],['รถที่วิ่ง (คัน)',nf(x.filter(r=>+r.trips>0).length)],['เที่ยว',nf(total(x,r=>r.trips))],['น้ำมัน (ลิตร)',nf(fu)],['ลิตร/ตัน',v?nf(fu/v,2):'–']]}}],
 ['leaf','ใบอ้อยรวม','#4d7c0f','leaf_dashboard.html',async()=>{const D=await get('leaf_daily','d,farm_tons,canal_tons,new_left,old_left','d'),O=await get('leaf_out','d,tons,phase,lot_code','d','lot_code'),f=r=>+r.farm_tons+ +r.canal_tons,days=perDay(D,'d',f),[d,v]=last(days),x=on(D,d)[0];
  return{d,days,stats:[['รับเข้าประจำวัน (ตัน)',nf(v,2)],['รับเข้าสะสม (ตัน)',nf(total(D,f),2)],['คลองจันประจำวัน (ตัน)',nf(x?.canal_tons,2)],['จ่ายออกประจำวัน (ตัน)',nf(total(on(O,d),r=>r.tons),2)],['คงเหลือ (ตัน)',x?nf(+x.new_left+ +x.old_left,2):'–']]}}],
 ['moist','ความชื้นใบอ้อย','#0369a1','leaf_moisture_dashboard.html',async()=>{const D=await every(()=>sb.from('leaf_moist').select('d,seq,plate,moisture').lte('d',td).not('moisture','is',null).order('d').order('seq'));
  const L=limit(),over=a=>new Set(a.filter(r=>+r.moisture>L).map(r=>r.plate||r.seq)).size,x=on(D,td),days=[...new Set(D.map(r=>r.d))].map(k=>[k,over(on(D,k))]),[d]=last(days);
  return{d,days,unit:'คันเกินเกณฑ์',stats:[['วันนี้ เกินเกณฑ์ (คัน)',x.length?nf(over(x)):'รอข้อมูล'],['วันนี้ ตรวจแล้ว (คัน)',nf(new Set(x.map(r=>r.plate||r.seq)).size)],['วันนี้ เฉลี่ย %',x.length?nf(total(x,r=>r.moisture)/x.length,2):'–'],['เกณฑ์ (%) กดเพื่อแก้',nf(L,2)],...(x.length?[]:[[`ล่าสุด ${d?th(d):''} เกินเกณฑ์ (คัน)`,d?nf(over(on(D,d))):'–']])]}}],
 ['byproduct','By Product','#7c3aed','byproduct.html',async()=>{const D=await get('bp_trip','d,seq,product,trips,tons','d','seq'),days=perDay(D,'d',r=>r.tons),[d,v]=last(days),top=perDay(on(D,d),'product',r=>r.tons).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return{d,days,stats:[['ประจำวัน (ตัน)',nf(v,2)],['สะสม (ตัน)',nf(total(D,r=>r.tons),2)],['เที่ยวประจำวัน',nf(total(on(D,d),r=>r.trips))],...top.map(([n,t])=>[esc(n),nf(t,2)])]}}],
 ['env','มวลชนสัมพันธ์','#be185d','',async()=>{const D=await every(()=>sb.from('env_complaints').select('id,report_date,status,category').order('report_date').order('id')),c=s=>nf(D.filter(r=>r.status==s).length),days=perDay(D,'report_date',()=>1);
  return{d:last(days)[0],days,unit:'เรื่อง',stats:[['เรื่องทั้งหมด',nf(D.length)],['รอดำเนินการ',c('pending')],['ลงพื้นที่',c('onsite')],['ติดตามผล',c('monitoring')],['ปิดแล้ว',c('closed')],['รับแจ้งวันนี้',nf(on(D,td,'report_date').length)]]}}],
 ['power','ขายไฟฟ้า','#b77900','power.html',async()=>{const R=(await powerRows(sb)).filter(r=>r.d<=yd&&r.actual!=null),a=R.filter(r=>r.site=='RPBP'),k=R.filter(r=>r.site=='KTIS3'),days=a.map(r=>[r.d,+r.actual]),[d,v]=last(days),x=on(a,d)[0],kd=k[k.length-1];
  return{d,days,unit:'kWh',stats:[['RPBP ประจำวัน (kWh)',nf(v)],['RPBP สะสม (kWh)',nf(total(a,r=>r.actual))],['% ของเป้ารายวัน',x&&+x.plan?nf(v/x.plan*100,1)+'%':'–'],['KTIS3 ล่าสุด (kWh)',nf(kd?.actual)],['KTIS3 สะสม (kWh)',nf(total(k,r=>r.actual))]]}}],
 ['north3','อ้อยเขตเหนือ 2','#1456b8','mill.html',async()=>{const D=await get('bp_mill','d,rows','d'),tot=x=>(x.rows||[]).find(r=>r.mill?.startsWith('รวมภาค'))||{},days=D.map(x=>[x.d,+tot(x).cane||0]),[d]=last(days),t=D.length?tot(D[D.length-1]):{};
  return{d,days,stats:[['รวมภาคประจำวัน (ตัน)',nf(t.cane,2)],['รวมภาคสะสม (ตัน)',nf(t.cane_cum,2)],['CCS ประจำวัน',nf(t.ccs,2)],['CCS สะสม',nf(t.ccs_cum,2)],['% น้ำตาลสะสม',nf(t.sugar_cum,2)]]}}]];
 return Promise.all(jobs.map(async([id,name,color,file,fn])=>{const base_={id,name,color,file,img:imgs_[id]||'',stats:[],days:[]};try{return{...base_,...await fn()}}catch(e){return{...base_,err:e.message}}}))}
const link=id=>id!='env'?'#'+id:([...$('#nav').querySelectorAll('a')].find(a=>a.textContent.includes('มวลชน'))?.hash||'#home');
const prId=h=>secs.find(s=>link(s.id)=='#'+h);
function dayPop(d){const rows=secs.map(s=>[s,s.days.find(x=>x[0]==d)]).map(([s,x])=>`<p class="hist"><b style="color:${s.color}">${s.name}</b><span>${x?nf(x[1],2)+' '+(s.unit||'ตัน'):'ไม่มีข้อมูล'}</span></p>`).join('');pop('ข้อมูลทุกเมนู '+th(d),rows,null,'🔗')}
function dash(){return flight??=(async()=>{const first=!secs.length&&!!db()&&!location.hash.slice(1).replace('home','');if(first)busyOn();try{await dash_()}finally{if(first)busyOff();flight=null}})()}
async function dash_(){const sb=db(),n=++dseq;if(!sb){old.open=true;dashEl.innerHTML='<div class="box">เข้าสู่ระบบด้านล่างเพื่อดูแดชบอร์ด</div>';return}
 const r=await collect(sb);if(n!=dseq)return;secs=r;const cane_=r[0],cut=r[1],c=cane_.days.find(x=>x[0]==cut.d);
 if(c&&c[1])cut.note=`วันที่ ${th(cut.d)} อ้อยจากรถตัดคิดเป็น ${nf(cut.days.at(-1)[1]/c[1]*100,1)}% ของอ้อยเข้าชั่ง`;
 dashEl.innerHTML=`<div class="blks">${r.map(block).join('')}</div>${cutterMore(r[1])}`;
 queue();rank();
 if(!entered){entered=true;enter()}

 secs.forEach((x,i)=>photo(x.id,x.file).then(src=>{const h=dashEl.querySelectorAll('.blk header')[i];if(!src||!h)return;imgs_[x.id]=x.img=src;h.style.backgroundImage=`linear-gradient(100deg,${x.color} 40%,${x.color}88),url('${src}')`}));
dashEl.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;queue();$('#queue').scrollIntoView({behavior:'smooth'})});
 dashEl.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>dashEl.querySelectorAll('.sec')[b.dataset.j].scrollIntoView({behavior:'smooth'}));
 dashEl.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>dayPop(b.dataset.d));
 dashEl.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>run(()=>prSheet(secs[b.dataset.pr])));
 dashEl.querySelectorAll('[data-lim]').forEach(a=>a.onclick=e=>{e.preventDefault();pop('เกณฑ์ความชื้น (%)',`<input type="number" step="0.1" value="${limit()}">`,p=>{try{localStorage.setItem('ktis3_mlimit',p.querySelector('input').value)}catch(x){}dash()},'💧','บันทึก')})}
const oldReport=report;report=async()=>{const p=dash().catch(e=>dashEl.innerHTML=`<div class="box err">${esc(e.message)}</div>`);if(!db()||old.open)await oldReport();await p};
old.addEventListener('toggle',()=>{if(old.open&&db())run(oldReport)});$('#go').onclick=()=>report();

async function prSheet(s){await document.fonts.ready;const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');
 const text=(t,x,y,size,color='#10233f',w=600,max=960)=>{g.font=`${w} ${size}px Prompt,sans-serif`;g.fillStyle=color;g.fillText(t,x,y,max)};
 const unesc=t=>new DOMParser().parseFromString(String(t),'text/html').body.textContent;
 g.fillStyle='#f3f6fb';g.fillRect(0,0,1080,1350);g.fillStyle=s.color;g.fillRect(0,0,1080,460);
 if(s.img){const im=new Image();im.src=s.img;await im.decode();const k=Math.max(1080/im.width,460/im.height);g.save();g.beginPath();g.rect(0,0,1080,460);g.clip();g.drawImage(im,(1080-im.width*k)/2,(460-im.height*k)/2,im.width*k,im.height*k);g.restore();g.fillStyle=s.color+'b0';g.fillRect(0,0,1080,460)}
 text('KTIS 3',60,100,44,'#fff',700);text(s.name,60,310,76,'#fff',700);text(s.d?'ข้อมูลวันที่ '+th(s.d):'',60,390,40,'#fff',500);
 s.stats.slice(0,6).forEach(([k,v],i)=>{const x=50+(i%2)*500,y=500+Math.floor(i/2)*250;g.fillStyle='#fff';g.beginPath();g.roundRect(x,y,480,225,28);g.fill();g.fillStyle=s.color;g.fillRect(x+28,y+40,10,145);text(unesc(k).replace('🔴 ',''),x+60,y+75,32,'#5b6b85',500,400);text(unesc(v),x+60,y+165,66,s.color,700,400)});
 text('พิมพ์เมื่อ '+new Date().toLocaleString('th-TH'),60,1310,28,'#5b6b85',400);
 const url=c.toDataURL('image/png');pop('ใบ PR',`<img src="${url}" alt="ใบ PR ${s.name}" style="width:100%;border-radius:12px">`,()=>{const a=document.createElement('a');a.href=url;a.download=`PR_${s.id}_${s.d||iso(Date.now())}.png`;a.click();return false},'🖼️','บันทึกรูป',true)}
const prBtn=el('<button id="prb">🖼️ ใบ PR</button>');$('#clk').before(prBtn);
prBtn.onclick=()=>run(async()=>{if(!secs.length)await dash();const one=prId(location.hash.slice(1));if(one)return prSheet(one);
 pop('เลือกใบ PR',secs.map((s,i)=>`<p><button data-i="${i}">${s.name}</button></p>`).join(''),null,'🖼️','ปิด');document.querySelectorAll('.pop [data-i]').forEach(b=>b.onclick=()=>{b.closest('.pop').remove();run(()=>prSheet(secs[b.dataset.i]))})});


function onePage(){const h=location.hash.slice(1)||'home',v=$('#view'),frame=document.getElementById('f_'+h),target=PAGES[h]?page:frame||(h=='home'?$('#home'):null);
 [...v.children].forEach(c=>{const mine=c==page||c.id=='home'||/^f_/.test(c.id);const off=target?c!=target:mine;if(c.classList.contains('off')!=off)c.classList.toggle('off',off)})}
new MutationObserver(r=>{onePage();r.forEach(x=>x.addedNodes.forEach(f=>{if(f.tagName!='IFRAME'||f.id!='f_'+location.hash.slice(1))return;busyOn();let done=false;const end=()=>{if(!done){done=true;busyOff()}};
  f.addEventListener('load',()=>{let n=0;const t=setInterval(()=>{let wait=false;try{wait=/กำลังโหลด/.test(f.contentDocument.body.innerText)}catch(e){}if(!wait||++n>40){clearInterval(t);end()}},300)});setTimeout(end,15000)}))}).observe($('#view'),{childList:true});
addEventListener('hashchange',()=>setTimeout(onePage));new MutationObserver(()=>queueMicrotask(onePage)).observe($('#nav'),{childList:true});
document.head.append(el(`<style>#view>.off{display:none!important}
.ld{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#0b132055;backdrop-filter:blur(4px)}.ld[hidden]{display:none}
.ld>div{background:#fff;border-radius:24px;padding:22px 34px;text-align:center;box-shadow:0 20px 60px #0b132055;animation:rise .35s both}.ld b{color:#1456b8;font-size:17px}
.road{width:190px;height:52px;overflow:hidden;position:relative;border-bottom:4px dashed #c9d3e6;margin-bottom:10px}.road span{position:absolute;bottom:0;font-size:36px;animation:drive 1.5s linear infinite}.road span::after{content:''}
@keyframes drive{from{left:190px}to{left:-50px}}
.ld p{display:flex;gap:7px;justify-content:center;margin:8px 0 0}.ld i{width:10px;height:10px;border-radius:50%;background:#1456b8;animation:hop .7s ease-in-out infinite alternate}.ld i:nth-child(2){animation-delay:.15s;background:#f15a1c}.ld i:nth-child(3){animation-delay:.3s;background:#22a366}@keyframes hop{to{transform:translateY(-8px);opacity:.5}}</style>`));
sync();onePage();
})();
