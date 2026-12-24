(()=>{
const GROUP={'รถตัดอ้อย':/^(cutter|fuel)/,'ใบอ้อย':/^(leaf_(?!moist)|pile|weigh_slip)/,'ความชื้น':/moist/,'By Product':/^(bp_(?!mill)|by_product)/,'โรงงานข้างเคียง':/^bp_mill/,'อ้อย / ชั่งอ้อย':/^cane/,'มวลชนสัมพันธ์':/^(env_(?!prof)|complaints)/,'ระบบ':/./};
const DAILY={cutter:[['cutter_day','d'],['fuel_issue','d']],leaf:[['leaf_daily','d']],moist:[['leaf_moist','d']],byproduct:[['bp_report','d'],['bp_trip','d']],north3:[['bp_mill','d']]};
const PAGES={data:'จัดการข้อมูล',rpt:'รายงานพร้อมเซ็น'};
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const iso=t=>new Date(t+252e5).toISOString().slice(0,10),th=d=>new Date(d+'T00:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'});
const db=()=>{const m=MODS.find(x=>S[x.id]?.user);return m&&S[m.id].sb};
const ok=r=>{if(r.error)throw r.error;return r.data};
const run=async f=>{try{await f()}catch(e){pop('ทำรายการไม่สำเร็จ',esc(e.message),null,'!')}};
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
/* รูปพื้นหลังรายบล็อก: วางไฟล์ img/bg-1.jpg ถึง bg-8.jpg */
${[1,2,3,4,5,6,7,8].map(i=>`.stg[data-bg="${i}"]{background-image:linear-gradient(#ffffffd9,#ffffffb3),url(img/bg-${i}.jpg)!important}`).join('')}
</style>`));
function pop(title,html,act,icon='✓',label='ตกลง',wide){const p=el(`<div class="pop ${wide?'wide':''}"><div role="dialog" aria-modal="true"><div class="i">${icon}</div><h2>${title}</h2><div>${html}</div><p><button class="b">${label}</button> ${act?'<button class="x">ปิด</button>':''}</p></div></div>`);
 document.body.append(p);p.querySelector('.b').onclick=async()=>{if(!act)return p.remove();try{if(await act(p)!==false)p.remove()}catch(e){pop('ทำรายการไม่สำเร็จ',esc(e.message),null,'!')}};
 p.querySelector('.x')?.addEventListener('click',()=>p.remove())}

/* ซ่อนแท็บข้าง + ตัดแถบชื่อซ้ำในหน้าเมนูย่อย */
document.body.classList.add('hide');
$('#nav').addEventListener('click',()=>document.body.classList.add('hide'));
const dedupe=f=>{try{const m=MODS.find(x=>'f_'+x.id==f.id),doc=f.contentDocument,mail=S[m.id].user?.email;if(!mail)return;
 const go=()=>doc.querySelectorAll('span,div,small,b,p').forEach(e=>{if(e.closest('td,.pop')||e.children.length>2||e.textContent.length>70||!e.textContent.includes(mail))return;e.style.display='none';e.parentElement.querySelectorAll('button').forEach(b=>{if(/^ออก(จากระบบ)?$/.test(b.textContent.trim()))b.style.display='none'})});
 go();new MutationObserver(go).observe(doc.body,{childList:true,subtree:true})}catch(e){}};
new MutationObserver(r=>r.forEach(x=>x.addedNodes.forEach(f=>{if(f.tagName=='IFRAME')f.addEventListener('load',()=>dedupe(f))}))).observe($('#view'),{childList:true});

/* เมนูใหม่ */
const page=el('<div id="plus"></div>');$('#view').append(page);let shown='';
function sync(){const h=location.hash.slice(1),nav=$('#nav');
 for(const[k,n]of Object.entries(PAGES))if(!nav.querySelector(`[href="#${k}"]`))nav.append(el(`<a href="#${k}"><span>${n}</span></a>`));
 nav.querySelectorAll('a').forEach(a=>{const k=a.hash.slice(1);if(PAGES[k])a.classList.toggle('on',k==h);else if(PAGES[h])a.classList.remove('on')});
 page.style.display=PAGES[h]?'block':'none';
 if(PAGES[h]){$('#home').style.display='none';$('#title').textContent=PAGES[h];if(shown!=h){shown=h;run(h=='data'?dataPage:rptPage)}}else{shown='';remind(h)}}
new MutationObserver(sync).observe($('#nav'),{childList:true});addEventListener('hashchange',()=>setTimeout(sync));
new MutationObserver(()=>document.querySelectorAll('.stg:not([data-bg])').forEach((e,i)=>e.dataset.bg=[...document.querySelectorAll('.stg')].indexOf(e)+1)).observe($('#rep'),{childList:true,subtree:true});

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
async function every(q){let out=[];for(let i=0;;i+=1000){const d=ok(await q().range(i,i+999));out=out.concat(d);if(d.length<1000)return out}}
async function dataPage(){const sb=db();if(!sb){page.innerHTML='<div class="box">เข้าสู่ระบบที่หน้าหลักก่อน</div>';shown='';return}
 sc=ok(await sb.rpc('ktis3_schema'));if(!sc){page.innerHTML='<div class="box err">ใช้ได้เฉพาะผู้ใช้ admin หรือ editor</div>';return}
 const g={};sc.filter(x=>!x.t.startsWith('ktis3_')).forEach(x=>(g[Object.keys(GROUP).find(k=>GROUP[k].test(x.t))]??=[]).push(x));
 page.innerHTML=`<div class="dm"><nav class="box"><a data-t="">📁 คลังไฟล์ DBF</a>${Object.entries(g).map(([k,a])=>`<small>${k}</small>`+a.map(x=>`<a data-t="${x.t}">${esc(TB[x.t]||x.t)}</a>`).join('')).join('')}</nav><section id="dmv"></section></div>`;
 page.querySelectorAll('[data-t]').forEach(a=>a.onclick=()=>{page.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x==a));pg=0;run(a.dataset.t?()=>table(sc.find(x=>x.t==a.dataset.t)):vault)});
 await vault()}
async function table(t){T=t;const sb=db(),v=$('#dmv'),cols=t.cols.map(c=>c.n),key=t.keys[0],dc=t.cols.find(c=>/^(date|timestamp)/.test(c.type))?.n,can=c=>t.w.includes('*')||t.w.includes(c),upd=key&&can('w'),del=key&&can('d'),act=upd||del;
 v.innerHTML=`<div class="box bar"><h2>${esc(TB[t.t]||t.t)}</h2><select id="sc">${cols.map(c=>`<option>${c}</option>`).join('')}</select><input id="sq" placeholder="ค้นหา">${dc?'<input type="date" id="d1"> ถึง <input type="date" id="d2">':''}<button class="b" id="find">ค้นหา</button>${can('a')?'<button id="add">เพิ่มแถว</button>':''}${can('a')&&can('w')?'<button id="imp">นำเข้า DBF</button><input type="file" id="file" accept=".dbf" hidden>':''}${can('a')||act?'':'<span class="mu">ดูและส่งออกได้อย่างเดียว</span>'}<button id="ex">Excel</button><button id="exd">DBF</button></div><div class="tw" style="max-height:60vh"><table></table></div><p class="bar"><button id="pv">ก่อนหน้า</button><span id="info"></span><button id="nx">ถัดไป</button></p>`;
 const query=(count)=>{let q=sb.from(t.t).select('*',count?{count:'exact'}:{});const s=$('#sq').value.trim(),c=$('#sc').value;
  if(s)q=/^(char|text)[^\[]*$/.test(t.cols.find(x=>x.n==c).type)?q.ilike(c,`%${s}%`):q.eq(c,s);
  if(dc&&$('#d1').value)q=q.gte(dc,$('#d1').value);if(dc&&$('#d2').value)q=q.lte(dc,$('#d2').value+'T23:59:59');
  if(dc)q=q.order(dc,{ascending:false});(key||[]).forEach(k=>q=q.order(k));return q};
 let rows=[];
 const load=async()=>{const r=await query(true).range(pg*25,pg*25+24),d=ok(r);rows=d;
  v.querySelector('table').innerHTML=`<tr>${act?'<th></th>':''}${cols.map(c=>`<th>${c}</th>`).join('')}</tr>`+d.map((x,i)=>`<tr>${act?`<td>${upd?`<button data-e="${i}">แก้</button> `:''}${del?`<button data-x="${i}">ลบ</button>`:''}</td>`:''}${cols.map(c=>`<td>${esc(typeof x[c]=='object'&&x[c]?JSON.stringify(x[c]).slice(0,60):x[c])}</td>`).join('')}</tr>`).join('');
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
async function vault(){page.reload=null;const sb=db(),v=$('#dmv'),sets=ok(await sb.from('ktis3_dbf_set').select('*').order('dataset'));
 v.innerHTML=`<div class="box"><h2>คลังไฟล์ DBF</h2><p>เก็บไฟล์ไว้ในฐานข้อมูล คีย์ซ้ำจะอัปเดตแถวเดิม แล้วเรียกออกได้ภายหลัง</p><input type="file" id="vf" accept=".dbf"></div>${sets.map((s,i)=>`<div class="box bar"><b>${esc(s.dataset)}</b><span class="mu">คีย์ ${esc(s.keys.join(', '))}</span><button data-i="${i}" data-f="dbf">โหลด DBF</button><button data-i="${i}" data-f="xl">โหลด Excel</button></div>`).join('')}`;
 v.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>run(async()=>{const s=sets[b.dataset.i],rows=(await every(()=>sb.from('ktis3_dbf_row').select('data').eq('dataset',s.dataset).order('row_key'))).map(x=>x.data);b.dataset.f=='xl'?excel(s.dataset,rows):writeDbf(s.dataset,rows,s.fields)}));
 $('#vf').onchange=e=>run(async()=>{const file=e.target.files[0],d=readDbf(await file.arrayBuffer()),name=file.name.replace(/\.dbf$/i,'').toUpperCase(),names=d.fields.map(f=>f.n),old=sets.find(s=>s.dataset==name);e.target.value='';
  const guess=old?.keys||[['FARMR_CODE','GROUP_CODE'],['LAND_ID','GROUP_CODE']].find(a=>a.every(k=>names.includes(k)))||[names[0]];
  pop(`นำเข้า ${esc(name)}`,`<p>${num(d.rows.length)} แถว ${names.length} คอลัมน์</p><label>ชุดคอลัมน์คีย์ (คั่นด้วย ,)<input name="k" value="${guess.join(',')}"></label><p class="mu">${esc(names.join(', '))}</p>`,async p=>{
   const keys=p.querySelector('[name=k]').value.split(',').map(s=>s.trim().toUpperCase());if(!keys.every(k=>names.includes(k)))throw Error('ไม่พบคอลัมน์คีย์ในไฟล์');
   const have=new Map((await every(()=>sb.from('ktis3_dbf_row').select('row_key,data').eq('dataset',name).order('row_key'))).map(r=>[r.row_key,r.data]));
   const up=new Map();let nNew=0,nChg=0,skip=0;
   for(const r of d.rows){const id=keys.map(k=>r[k]).join('|');if(!id.replaceAll('|','')){skip++;continue}const was=up.get(id)?.data||have.get(id),data={...was};for(const[a,b]of Object.entries(r))if(b!==''||!was)data[a]=b;
    if(!was||names.some(k=>was[k]!==data[k]))up.set(id,{dataset:name,row_key:id,data,updated_at:new Date().toISOString()})}
   up.forEach((x,id)=>have.has(id)?nChg++:nNew++);
   pop('ตรวจก่อนบันทึก',`ใหม่ ${num(nNew)} แถว<br>เปลี่ยนแปลง ${num(nChg)} แถว<br>ข้ามเพราะคีย์ว่าง ${num(skip)} แถว<br><small>ช่องว่างในไฟล์ใหม่จะไม่ทับข้อมูลเดิม</small>`,async()=>{
    ok(await sb.from('ktis3_dbf_set').upsert({dataset:name,fields:d.fields,keys}));const a=[...up.values()];for(let i=0;i<a.length;i+=500)ok(await sb.from('ktis3_dbf_row').upsert(a.slice(i,i+500)));await vault();pop('บันทึกแล้ว',num(a.length)+' แถว')},'?','บันทึก')},'📁','ตรวจสอบ')})}

/* รายงานพร้อมช่องเซ็น */
function rptPage(){page.innerHTML=`<div class="box bar"><select id="rm">${MODS.filter(m=>S[m.id].user&&m.report).map(m=>`<option value="${m.id}">${m.name}</option>`).join('')}</select><input type="date" id="r1" value="${iso(Date.now())}"> ถึง <input type="date" id="r2" value="${iso(Date.now())}"><button class="b" id="mk">แสดงรายงาน</button><button id="prt">พิมพ์ / PDF</button></div><iframe id="pv_" title="ตัวอย่างรายงาน" style="position:static;height:75vh;background:#fff;display:block"></iframe>`;
 const f=$('#pv_');let ready=false;
 $('#mk').onclick=()=>run(async()=>{const m=MODS.find(x=>x.id==$('#rm').value),a=$('#r1').value,b=$('#r2').value,r=await m.report(S[m.id].sb,a,b);
  f.srcdoc=`<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;700&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:10mm;@bottom-right{content:"หน้า " counter(page) "/" counter(pages)}}body{font:12px Sarabun,sans-serif;color:#10233f}h1{color:#1456b8;font-size:19px;margin:0;border-bottom:3px solid #1456b8}h3{color:#1456b8}table{width:100%;border-collapse:collapse}th,td{border:1px solid #8aa6cf;padding:3px 5px;text-align:right}th{background:#e3edfb}td:first-child{text-align:left}tr{break-inside:avoid}.sg{display:flex;gap:30px;margin-top:40px;text-align:center;break-inside:avoid}.sg div{flex:1;line-height:2.4}</style>
  <h1>KTIS 3: รายงาน${esc(m.name)}</h1><p>ช่วงวันที่ ${th(a)} ถึง ${th(b)} | พิมพ์ ${new Date().toLocaleString('th-TH')} โดย ${esc(S[m.id].user.name)}</p><table><tr>${r.kpis.map(k=>`<th>${k[0]}</th>`).join('')}</tr><tr>${r.kpis.map(k=>`<td>${k[1]}</td>`).join('')}</tr></table>
  ${r.sheets.filter(s=>!s.noPrint).map(s=>`<h3>${s.name}</h3><table><thead><tr>${s.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${s.rows.map(x=>`<tr>${x.map(v=>`<td>${typeof v=='number'?num(v,2):esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('')}
  <div class="sg">${['ผู้จัดทำ','ผู้ตรวจสอบ','ผู้อนุมัติ'].map(x=>`<div>ลงชื่อ ................................<br>(................................)<br>${x}<br>วันที่ ....../....../......</div>`).join('')}</div>`;ready=true});
 $('#prt').onclick=()=>ready?f.contentWindow.print():pop('กดแสดงรายงานก่อน','',null,'!')}
/* ปุ่มรีเฟรชบนแถบบน + รีเฟรชอัตโนมัติ */
const rf=el('<span id="rf"><button title="ยังไม่ได้รีเฟรช">⟳ รีเฟรช</button><select aria-label="รีเฟรชอัตโนมัติ"><option value="0">ปิดออโต้</option><option value="30">30 วิ</option><option value="60" selected>1 นาที</option><option value="300">5 นาที</option></select></span>');
$('#clk').before(rf);document.head.append(el('<style>#rf{margin-left:auto;display:flex;gap:6px;white-space:nowrap}#clk{margin-left:0}@media(max-width:760px){#rf select{width:76px}#user{margin-left:6px}}</style>'));
let busy=false,at=Date.now();
const typing=d=>/^(INPUT|SELECT|TEXTAREA)$/.test(d.activeElement?.tagName);
async function refresh(manual){if(busy||(!manual&&(document.hidden||document.querySelector('.pop')||typing(document))))return;busy=true;at=Date.now();
 try{const h=location.hash.slice(1),f=document.getElementById('f_'+h);
  if(f){const d=f.contentDocument,b=[...d.querySelectorAll('button')].find(x=>x.textContent.includes('รีเฟรช')&&x.offsetParent);
   if(!manual&&typing(d))return;
   if(b)b.click();else if(!f.dataset.dirty)f.contentWindow.location.reload();else if(manual)pop('โหลดหน้านี้ใหม่หรือไม่','ข้อมูลที่กรอกค้างไว้และยังไม่บันทึกจะหาย',()=>f.contentWindow.location.reload(),'?','โหลดใหม่')}
  else if(h=='data')await page.reload?.();
  else if(!PAGES[h]){if(!manual&&[...document.querySelectorAll('#rep input')].some(i=>i.value))return;
   const home=$('#home'),y=home.scrollTop,rep=$('#rep');rep.style.minHeight=rep.offsetHeight+'px';await report();home.scrollTop=y;rep.style.minHeight=''}
  miss=null;$('#bell')?.remove();await remind(h);
  rf.firstChild.title='อัปเดตล่าสุด '+new Date().toLocaleTimeString('th-TH')}catch(e){console.warn(e)}finally{busy=false}}
rf.firstChild.onclick=()=>refresh(true);rf.lastChild.onchange=e=>{at=Date.now();e.target.blur()};
setInterval(()=>{const s=+rf.lastChild.value;if(s&&Date.now()-at>=s*1000)refresh()},5000);
new MutationObserver(r=>r.forEach(x=>x.addedNodes.forEach(f=>{if(f.tagName=='IFRAME')f.addEventListener('load',()=>{delete f.dataset.dirty;f.contentDocument.addEventListener('input',()=>f.dataset.dirty=1)})}))).observe($('#view'),{childList:true});
sync();
})();
