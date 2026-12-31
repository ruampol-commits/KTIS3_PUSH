/* มูลค่าความเสียหายจากการหยุดหีบ: วาง <script src="dt-loss.js"></script> ก่อน </body> */
(()=>{
let L=[];
const TARGET=250e6; // เป้าหมายกำไร KTIS3+RPBP (บาท) แก้ตัวเลขตรงนี้
const baht=n=>Math.round(n).toLocaleString('th-TH'),total=(a,k)=>a.reduce((s,x)=>s+Number(x[k]),0);
const span=x=>x.plant=='RPBP'||x.d_from==x.d_to?th(x.d_from):`${+x.d_from.slice(8)}–${th(x.d_to)}`;
const hm=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`,money=n=>Number(n).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
const st=document.createElement('style');
st.textContent=`.money{color:#b42318}#a4 .kp .money{float:right;text-align:right;font-size:10.5px;white-space:nowrap}#a4 .kp .money b{font-size:21px}
.gt{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;background:#0b2a3c;color:#fff;border-radius:12px;padding:8px 16px;margin:8px 0}.gt>span{line-height:1.35}.gt b{display:inline;font-size:28px;color:#ffd45a}.gt>span:last-child{text-align:right}.gt>span:last-child b{font-size:19px;color:#fff}
.ls .r{text-align:right;white-space:nowrap}.ls caption{text-align:left;font-weight:700;color:#fff;background:#0f766e;padding:2px 8px}.ls.p caption{background:#9a6b00}
#a4 .ph{min-height:96px;padding:16px 26px}#a4 .pb{padding:8px 22px}#a4 .sm{margin:6px 0;padding:6px 10px}#a4 h4{margin:5px 0 2px;font-size:13px}#a4 svg{max-height:none}#a4 table.ls:first-of-type{margin-top:18px}#a4 .sg{padding:8px 0 16px}
#a4 table td{padding:1px 5px;line-height:1.3}#a4 table small{font-size:9.5px}#a4 table.ls{font-size:10px;margin-bottom:5px}#a4 table.ls :is(td,th){padding:1px 5px;line-height:1.3}
#a4 .ph{display:flex;justify-content:space-between;align-items:center;gap:14px}
#a4 .tg{flex:none;background:rgba(3,24,28,.88);color:#fff;border-radius:10px;padding:4px 12px 5px;text-align:right;font-weight:700;font-size:14.5px;line-height:1.25;text-shadow:0 1px 2px #000}#a4 .tg b{font-size:36px;font-weight:900;-webkit-text-stroke:.6px #ffe033;color:#ffe033;text-shadow:0 2px 3px #000,0 0 6px rgba(255,190,0,.6)}
#a4 .gt{display:grid;grid-template-columns:1fr 162px;align-items:stretch;gap:0;padding:0;margin:8px 0 6px;background:#fff6d6;color:#0b2a3c;border:1.5px solid #e0a100;border-left-width:7px;border-radius:8px;line-height:1.3}
#a4 .gt .lf{display:grid;grid-template-columns:auto 1fr;align-items:center}
#a4 .gt .lf>span{padding:5px 12px;align-self:stretch;display:flex;align-items:center}#a4 .gt .lf>.v:not(.hl){justify-content:center;gap:5px}
#a4 .gt .lf>.hl{border-top:1px solid #f0d58a;font-weight:700}
#a4 .gt b{font-size:26px;color:#b42318}#a4 .gt b.t{font-size:20px;color:#0b2a3c}
#a4 .gt .rm{border-left:2px solid #e0a100;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;text-align:right;padding:5px 8px;font-size:12px;font-weight:700;color:#00a83e;background:#ffd85c;border-radius:0 7px 7px 0}#a4 .gt .rm b{font-size:30px;color:#00a83e}#a4 .gt .rm{text-shadow:-2px 0px 0 #fff,2px 0px 0 #fff,0px -2px 0 #fff,0px 2px 0 #fff,-1.5px -1.5px 0 #fff,1.5px -1.5px 0 #fff,-1.5px 1.5px 0 #fff,1.5px 1.5px 0 #fff,0 4px 4px rgba(60,40,0,.45)}#a4 .gt .rm>div,#a4 .gt .rm b{color:#008a35;white-space:nowrap;font-weight:900}#a4 .gt .rm>span{color:#065f2c;font-size:12.5px;text-shadow:-1px 0 0 #fff,1px 0 0 #fff,0 -1px 0 #fff,0 1px 0 #fff}#a4 .gt .rm>div b{font-size:32px}
#a4 .gt .lf>.v:not(.hl){text-shadow:-2px 0px 0 #fff,2px 0px 0 #fff,0px -2px 0 #fff,0px 2px 0 #fff,-1.5px -1.5px 0 #fff,1.5px -1.5px 0 #fff,-1.5px 1.5px 0 #fff,1.5px 1.5px 0 #fff,0 5px 5px rgba(60,40,0,.5)}#a4 .gt .rm>div{text-shadow:-2px 0px 0 #fff,2px 0px 0 #fff,0px -2px 0 #fff,0px 2px 0 #fff,-1.5px -1.5px 0 #fff,1.5px -1.5px 0 #fff,-1.5px 1.5px 0 #fff,1.5px 1.5px 0 #fff,0 5px 5px rgba(60,40,0,.5)}#a4 .gt .rm>div b{text-shadow:inherit}
#a4 .gt .lf>.v:not(.hl) b,#a4 .gt .rm>div b{font-size:32px;font-weight:900}#a4 .gt .lf>.v:not(.hl) em,#a4 .gt .rm>div em{font-style:normal;font-size:15px;font-weight:900}#a4 .gt .lf>.v:not(.hl) em{color:#b42318}#a4 .gt .lf>.v:not(.hl){align-items:baseline}#a4 .gt .lf>.v.hl{justify-content:center}
#a4 .ls.p caption{background:#f4bd2a;color:#3d2f05}#a4 table.ls.p th{background:#fff6d6}`;
document.head.append(st);

async function loadLoss(){const r=await sb.from('dt_loss').select('*').order('no');if(r.error){console.warn(r.error.message);return false}L=(r.data||[]).map(x=>({...x,plant:x.no>1000?'RPBP':'KTIS3'}));return true}

const P={KTIS3:'sugar',RPBP:'power'};
const of_=p=>L.filter(x=>x.plant==p).sort((a,b)=>a.no-b.no);
// ตารางเดียวกับใบปะหน้าของแต่ละโรง
const covers=()=>Object.entries(P).map(([p,m])=>{const a=of_(p);return a.length?`<table class="ls ${p=='RPBP'?'p':''}"><caption>${M[m]} (ใบปะหน้า ${p=='RPBP'?'RPBP':'KTIS 3'})</caption><tr><th>ครั้งที่</th><th>แผนก</th><th>วันที่</th><th>สาเหตุ</th><th class="r">เสียเวลา (ชม.)</th><th class="r">มูลค่าเสียโอกาสทำรายได้ (บาท)</th></tr>${a.map(x=>`<tr><td>${x.no%1000}</td><td>${esc(x.dept)}</td><td>${span(x)}</td><td>${esc(x.cause)}</td><td class="r">${hm(x.minutes)}</td><td class="r">${money(x.baht)}</td></tr>`).join('')}<tr><th colspan="4">รวม</th><th class="r">${hm(total(a,'minutes'))}</th><th class="r">${money(total(a,'baht'))}</th></tr></table>`:''}).join('');
const grand=()=>`<div class="gt"><span>มูลค่าเสียโอกาสทำรายได้ (บาท)<br>รวมทั้ง 2 โรง</span><span><b>${baht(total(L,'baht'))}</b> บาท</span><span>ชั่วโมงรวม<br><b>${h(total(L,'minutes'))}</b></span></div>`;

const prGrand=d=>{const lost=Math.round(total(L,'baht'));return`<div class="gt"><div class="lf"><span>มูลค่าเสียโอกาสทำรายได้<br>รวมทั้ง 2 โรง</span><span class="v"><b>${(lost/1e6).toFixed(2)}</b><em>MB</em></span><span class="hl">ชั่วโมงรวมทั้ง 2 โรง</span><span class="v hl"><b class="t">${h(total(L,'minutes'))}</b></span></div><div class="rm"><span>เป้าหมายกำไร ${TARGET/1e6} ล้าน<br>ณ ตอนนี้ลดลงเหลือ</span><div><b>${(Math.floor((TARGET-lost)/1e4)/100).toFixed(2)}</b> <em>MB</em></div><span>(${th(d)})</span></div></div>`};

const dash0=dash;
dash=c=>{dash0(c);
$('.hero h2').textContent='ชั่วโมงเสียเวลาตามใบปะหน้า';
for(const[p,m]of Object.entries(P)){const card=$(`[data-hero="${m}"]`),b=document.createElement('b');b.textContent=h(total(of_(p),'minutes'));card.querySelector('b').replaceWith(b);
card.firstChild.textContent=M[m];card.querySelector('small').textContent=`กดดูรายงานรายวันสะสม ${h(c.end['cum_'+m])}`}
if(!L.length)return;
for(const[p,m]of Object.entries(P))$(`[data-hero="${m}"] small`).insertAdjacentHTML('beforebegin',`<span>มูลค่าเสียโอกาสทำรายได้ ${baht(total(of_(p),'baht'))} บาท</span>`);
$('#m .c').insertAdjacentHTML('beforebegin',`<div class="c">${grand()}<h3>มูลค่าเสียโอกาสทำรายได้ตามใบปะหน้า</h3><div class="tw">${covers()}</div>
<h3>สาเหตุและการแก้ไข</h3>${Object.keys(P).flatMap(of_).map(x=>`<details><summary>${span(x)} · ${x.plant=='RPBP'?'RPBP':'KTIS 3'} · ${esc(x.dept)} · ${esc(x.cause)} · ${baht(x.baht)} บาท</summary><b>การแก้ไข:</b> ${esc(x.fix||'-')}<br><b>ป้องกันเกิดซ้ำ:</b> ${esc(x.prevent||'-')}</details>`).join('')}</div>`)};

const pr0=pr;
pr=c=>{pr0(c);const box=document.querySelectorAll('#a4 .kp');
Object.entries(P).forEach(([p,m],i)=>{const k=box[i],b=k.querySelector('b');
k.firstChild.textContent=M[m]+(p=='RPBP'?' RPBP':' KTIS-3');b.textContent=h(total(of_(p),'minutes'));
b.nextSibling.textContent=`รายวันสะสม ${h(c.end['cum_'+m])}`;
k.insertAdjacentHTML('afterbegin',`<div class="money">มูลค่าเสียโอกาส<br>ทำรายได้สะสม<br><b>${baht(total(of_(p),'baht'))}</b> บาท</div>`)});
$('#a4 .sg').innerHTML='<span>ทบทวนโดย ....................</span><span>อนุมัติโดย ....................</span>';
$('#a4 .ph').innerHTML=`<div>${$('#a4 .ph').innerHTML}</div><div class="tg">เป้าหมายกำไร KTIS3+RPBP<br><b>${TARGET/1e6}</b> ล้านบาท</div>`;
if(!L.length)return;
const pb=$('#a4 .pb'),ev=[...pb.querySelectorAll('h4')].find(e=>e.textContent.startsWith('เหตุการณ์'));
while(ev.nextElementSibling&&!ev.nextElementSibling.matches('.sm'))ev.nextElementSibling.remove();ev.remove();
// 5 สาเหตุหลักและประโยคสรุปยึดตามใบปะหน้า เพื่อให้ MBC กับ ESP แยกข้อกัน
const top=[...L].sort((x,y)=>y.minutes-x.minutes).slice(0,5),h5=[...pb.querySelectorAll('h4')].find(e=>e.textContent.startsWith('5 สาเหตุ'));
h5.textContent='5 สาเหตุหลักที่หยุดหีบ';
pb.querySelector('.sm').remove();
pb.querySelector('.two').insertAdjacentHTML('afterend',prGrand(c.end.d));
// 5 สาเหตุหลักแสดงเป็นบล็อกทั้งหมด เรียงตามเวลาหยุด (ซ้ายไปขวา บนลงล่าง) บล็อกสุดท้ายที่เป็นเลขคี่กว้างเต็มแถว
const card5=(x,i,a)=>`<div style="border:1.5px solid ${CL[P[x.plant]]};border-left-width:7px;border-radius:8px;padding:1px 10px;line-height:1.3${a.length%2&&i==a.length-1?';grid-column:1/-1':''}"><div style="display:flex;justify-content:space-between;gap:6px;font-weight:700"><span>${esc(x.cause.includes('MBC')?'MBC · '+x.cause:x.cause)}</span><span class="money" style="white-space:nowrap">${baht(x.baht)} บาท</span></div><small>${M[P[x.plant]]} · ${esc(x.dept)} · ครั้งที่ ${x.no%1000} · ${x.plant=='RPBP'?'เริ่ม ':''}${span(x)} · เสียเวลา <b>${h(x.minutes)}</b></small></div>`;
h5.nextElementSibling.remove();
h5.insertAdjacentHTML('afterend',`<div class="two" style="gap:4px 14px;margin-bottom:5px;font-size:11.5px">${top.map(card5).join('')}</div>`);
pb.insertAdjacentHTML('beforeend',covers().replaceAll('ใบปะหน้า ',''))};

const MON=['มค','กพ','มีค','เมย','พค','มิย','กค','สค','กย','ตค','พย','ธค'];
function dates(s){const m=String(s).replace(/\./g,'').match(/(\d{1,2})\s*(?:-\s*(\d{1,2}))?\s*([ก-๙]+)\s*(\d\d)/),mo=m?MON.indexOf(m[3])+1:0;
if(!mo)return null;const f=d=>`${1957+ +m[4]}-${String(mo).padStart(2,'0')}-${d.padStart(2,'0')}`;return[f(m[1]),f(m[2]||m[1])]}

function parseLoss(w){const read=n=>XLSX.utils.sheet_to_json(w.Sheets[n],{header:1,defval:'',raw:true});
const name=w.SheetNames.find(n=>n.includes('ปะหน้า'));if(!name)throw new Error('ไม่พบชีต "ปะหน้ารวม"');
const a=read(name),hi=a.findIndex(r=>r.some(v=>String(v).includes('มูลค่าความเสียหาย')));if(hi<0)throw new Error('ไม่พบหัวตารางมูลค่าความเสียหาย');
const power=a.slice(0,hi).some(r=>r.some(v=>String(v).includes('RPBP'))),base=power?1000:0; // ไฟล์ RPBP ใช้เลขครั้ง 1000+ ไม่ให้ชนกับ KTIS 3
const col=k=>a[hi].findIndex(v=>String(v).includes(k)),C=['ครั้งที่','แผนก','วันที่','สาเหตุ','เสียเวลา','มูลค่า'].map(col);
const rows=[],warn=[],seen={};
for(const r of a.slice(hi+1)){const[no,dept,date,cause,time,money]=C.map(i=>r[i]);if(!Number(no))continue;
const d=dates(date);if(!d){warn.push(`ครั้งที่ ${no}: อ่านวันที่ไม่ได้ (${date})`);continue}
const minutes=Math.round(Number(time)*1440),b=Number(money);
if(!power&&Math.abs(minutes*194000/60-b)>1)warn.push(`ครั้งที่ ${no}: เงินไม่ตรงกับ เวลา × 194,000 บาท/ชม.`);
const x={no:base+ +no,dept:S(dept),d_from:d[0],d_to:d[1],cause:S(cause),minutes,baht:b,fix:'',prevent:'',plant:power?'RPBP':'KTIS3',days:[]};
const sn=w.SheetNames.find(n=>n.match(/ครั้งที่\s*(\d+)/)?.[1]==no);
if(!sn&&!S(cause).includes('ขาดราง'))warn.push(`ครั้งที่ ${no}: ไม่พบชีตรายละเอียด จึงไม่มีวิธีแก้ไข`);
if(sn){const t=read(sn);const sumRow=t.find(r=>S(r[0]).startsWith('รวมเป็นมูลค่า')),sv=sumRow?.slice(1).find(v=>typeof v=='number');
if(sv!=null&&Math.abs(sv-b)>1)warn.push(`ครั้งที่ ${no}: ยอดในชีตรายละเอียด ${baht(sv)} ไม่ตรงกับใบปะหน้า ${baht(b)}`);
const i=t.findIndex(r=>String(r[0]).startsWith('1. สาเหตุ'));if(i>=0){x.fix=S(t[i+1]?.[1]);x.prevent=S(t[i+1]?.[2]);
if(x.fix){if(seen[x.fix])warn.push(`ครั้งที่ ${no}: ข้อความการแก้ไขซ้ำกับครั้งที่ ${seen[x.fix]} (อาจคัดลอกมาแล้วยังไม่แก้)`);else seen[x.fix]=no}}}
rows.push(x)}
const tr=a.slice(hi+1).find(r=>r.some(v=>S(v)=='รวม'));
if(tr){if(Math.abs(Math.round(Number(tr[C[4]])*1440)-total(rows,'minutes'))>1)warn.push('ชั่วโมงรวมไม่ตรงกับใบปะหน้า');
if(Math.abs(Number(tr[C[5]])-total(rows,'baht'))>1)warn.push('ยอดเงินรวมไม่ตรงกับใบปะหน้า')}
if(!rows.length)throw new Error('ไม่พบรายการมูลค่าความเสียหาย');return{rows,warn,power}}

const imp0=imp;
imp=()=>{imp0();if(!$('#fi'))return;
$('#m').insertAdjacentHTML('afterbegin','<div class="c"><h3>นำเข้าไฟล์มูลค่าเสียโอกาสทำรายได้ KTIS 3 และ RPBP (เลือกพร้อมกัน 2 ไฟล์ได้)</h3><p>แทนที่เฉพาะข้อมูลของไฟล์ที่เลือก อีกไฟล์ยังอยู่</p><input type="file" id="fl" accept=".xlsx,.xls" multiple><div id="pl"></div></div>');
$('#fl').onchange=async e=>{try{const rows=[],warn=[],kinds=new Set;
for(const file of e.target.files){const r=parseLoss(XLSX.read(await file.arrayBuffer())),n=r.power?'RPBP':'KTIS 3';
if(kinds.has(r.power))throw new Error('เลือกไฟล์ '+n+' ซ้ำกัน 2 ไฟล์');kinds.add(r.power);rows.push(...r.rows);warn.push(...r.warn.map(t=>n+' '+t))}
const merged=()=>[...L.filter(y=>!kinds.has(y.no>1000)),...rows];
const table=a=>`<table><tr><th>โรง</th><th>รายการ</th><th>เวลา</th><th>มูลค่า (บาท)</th></tr>${Object.entries(P).map(([p,m])=>{const v=a.filter(r=>r.plant==p);return`<tr><td>${M[m]}</td><td>${v.length}</td><td>${h(total(v,'minutes'))}</td><td>${baht(total(v,'baht'))}</td></tr>`}).join('')}<tr><th>รวม 2 โรง</th><th>${a.length}</th><th>${h(total(a,'minutes'))}</th><th>${baht(total(a,'baht'))}</th></tr></table>`;
await loadLoss();
$('#pl').innerHTML=`<p>ไฟล์ที่เลือก: ${[...kinds].map(k=>`${k?'RPBP':'KTIS 3'} ${baht(total(rows.filter(r=>(r.no>1000)==k),'baht'))} บาท`).join(' · ')}</p><p>ยอดในระบบหลังบันทึก</p>${table(merged())}${warn.length?`<p class="money">ควรตรวจก่อนบันทึก<br>${warn.map(esc).join('<br>')}</p>`:''}<button id="sl">บันทึกมูลค่า</button>`;
$('#sl').onclick=async ev=>{ev.target.disabled=true;
if(!await loadLoss()){alert('อ่านข้อมูลเดิมไม่ได้ ยังไม่บันทึก');ev.target.disabled=false;return}
const r=await sb.rpc('dt_loss_save',{p:merged()});if(r.error){alert(r.error.message);ev.target.disabled=false;return}await loadLoss();
if(rows.some(x=>x.plant=='RPBP'&&!L.some(y=>+y.no==x.no&&y.plant=='RPBP')))alert('บันทึกแล้ว แต่ฐานข้อมูลไม่ได้เก็บชื่อโรง ให้รัน dt_loss_fix.sql ใน Supabase แล้วนำเข้าไฟล์ใหม่');V='dash';render()}}catch(x){$('#pl').textContent=x.message}}};

const imp1=imp;
imp=()=>{imp1();if(!$('#fl'))return;
const files=[[false,'KTIS 3'],[true,'RPBP']].map(([k,n])=>({k,n,a:L.filter(x=>(x.no>1000)==k)})).filter(f=>f.a.length);
$('#fl').closest('.c').insertAdjacentHTML('afterend',`<div class="c"><h3>ไฟล์มูลค่าที่บันทึกแล้ว</h3><table>${files.map(f=>`<tr><td>${f.n}</td><td>${f.a.length} รายการ</td><td>${h(total(f.a,'minutes'))}</td><td>${baht(total(f.a,'baht'))} บาท</td><td><button data-dl="${f.k?1:0}">ลบ</button></td></tr>`).join('')||'<tr><td>ยังไม่มีข้อมูลมูลค่า</td></tr>'}</table></div>`);
document.querySelectorAll('[data-dl]').forEach(b=>b.onclick=async()=>{const k=b.dataset.dl=='1';
if(!confirm('ลบข้อมูลมูลค่าของไฟล์ '+(k?'RPBP':'KTIS 3')+' ?'))return;b.disabled=true;
if(!await loadLoss()){alert('อ่านข้อมูลเดิมไม่ได้ ยังไม่ลบ');b.disabled=false;return}
const r=await sb.rpc('dt_loss_save',{p:L.filter(x=>(x.no>1000)!=k)});if(r.error)alert(r.error.message);
await loadLoss();render()})};

const load0=load;
load=async()=>{await loadLoss();await load0()};
loadLoss().then(()=>{if(D.length)render()});


  // ให้วันที่บนใบ PR ตามช่อง "จาก / ถึง" ที่เลือก
const pr1=pr;
pr=c=>{pr1(c);const from=$('#a').value,to=$('#b').value;
$('#a4 .ph p').textContent=`${th(from)} – ${th(to)}`;
const d=$('#a4 .gt .rm>span:last-child');
if(d)d.textContent=`(${th(to)})`};

  /* ส่วนเสริม: บล็อก "เพิ่มล่าสุด" ของแต่ละโรง + บีบใบ PR ให้พอดี A4 (วางหลัง dt-loss.js) */
(()=>{
const baht=n=>Math.round(n).toLocaleString('th-TH'),sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};

// ตอนบันทึกไฟล์ปะหน้า: เทียบกับข้อมูลเดิมของโรงนั้น แล้วจำส่วนที่เพิ่ม/ลดไว้ในช่อง days
const rpc0=sb.rpc.bind(sb);
sb.rpc=async(name,args)=>{if(name!='dt_loss_save')return rpc0(name,args);
const r=await sb.from('dt_loss').select('*');if(r.error)return r;
for(const power of[false,true]){const is=x=>(x.no>1000)==power,old=r.data.filter(is),rows=args.p.filter(is);if(!old.length||!rows.length)continue;
const diff=rows.map(x=>{const o=old.find(y=>+y.no==+x.no);return{x,o,m:x.minutes-(o?o.minutes:0),b:x.baht-(o?Number(o.baht):0)}});
const changed=diff.some(q=>q.m||Math.abs(q.b)>.5);
for(const q of diff)q.x.days=!changed?(q.o?.days||[]):(q.m||Math.abs(q.b)>.5)?[{t:today(),m:q.m,b:q.b}]:[]}
return rpc0(name,args)};

const st=document.createElement('style');
st.textContent=`#a4 .nw{clear:both;margin-top:3px;border-radius:7px;padding:2px 8px;font-size:10px;line-height:1.35;background:#fdecea;border:1px solid #e9a19a;color:#7a1a12}#a4 .nw b{display:inline;font-size:12px}#a4 .nw.dn{background:#e8f6ec;border-color:#9fd3ae;color:#14532d}#a4 .nw div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#a4 table.ls td:nth-child(-n+3){white-space:nowrap}`;
document.head.append(st);

// บีบกราฟและตารางทีละขั้นจนช่องลงชื่ออยู่ในกระดาษ
function fit(a4){const over=()=>a4.scrollHeight>a4.clientHeight+1;
const steps=[[170,10,1.3],[150,10,1.25],[130,9.5,1.2],[115,9.5,1.15],[100,9,1.1],[85,8.5,1.05],[70,8,1]];
for(const[svg,font,lh]of steps){a4.querySelectorAll('svg').forEach(e=>e.style.setProperty('max-height',svg+'px','important'));
a4.querySelectorAll('table.ls').forEach(t=>{t.style.setProperty('font-size',font+'px','important');t.querySelectorAll('td,th').forEach(c=>c.style.setProperty('line-height',lh,'important'))});
if(!over())break}
const sg=a4.querySelector('.sg');if(over())sg.style.padding='4px 0 8px'}

const pr1=pr;
pr=c=>{pr1(c);const a4=$('#a4'),to=$('#b').value;
a4.querySelector('.ph p').textContent=`${th($('#a').value)} – ${th(to)}`;
const d=a4.querySelector('.gt .rm>span:last-child');if(d)d.textContent=`(${th(to)})`;
fit(a4);
sb.from('dt_loss').select('*').then(r=>{if(r.error||!a4.isConnected)return;
a4.querySelectorAll('.kp').forEach((k,i)=>{const a=r.data.filter(x=>(x.no>1000)==(i==1)&&x.days?.[0]?.t).sort((p,q)=>q.days[0].b-p.days[0].b);if(!a.length)return;
const m=sum(a,x=>x.days[0].m),b=sum(a,x=>x.days[0].b),up=b>=0,sg=n=>n<0?'−':'+',hm=n=>`${sg(n)}${h(Math.abs(n))}`,money=n=>`${sg(n)}${baht(Math.abs(n))}`;
k.querySelector('.nw')?.remove();
k.insertAdjacentHTML('beforeend',`<div class="nw${up?'':' dn'}"><b>${up?'▲':'▼'} ${money(b)} บาท</b> · ${hm(m)} <span>(อัปเดต ${th(a[0].days[0].t)})</span>${a.slice(0,2).map(x=>`<div>• ${esc(x.cause)}: ${hm(x.days[0].m)} · ${money(x.days[0].b)}</div>`).join('')}${a.length>2?`<div>และอีก ${a.length-2} รายการ</div>`:''}</div>`)});
fit(a4);document.fonts.ready.then(()=>a4.isConnected&&fit(a4))})};
})();
})();
