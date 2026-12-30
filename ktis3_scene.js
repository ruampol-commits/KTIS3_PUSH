/* KTIS 3 : ห้องควบคุมโรงงาน (สคริปต์ตัวสุดท้าย คู่กับ ktis3_bg.jpg) */
(()=>{
const home=document.getElementById('home'),head=document.querySelector('main>header');
if(!home||!head||document.getElementById('cr'))return;
const POS={cutter:[12,30],cane:[27,77],moist:[36,27],leaf:[47,52],loss:[65,37],byproduct:[75,70],power:[85,20]};
const FLOW='M12 30L27 77L47 52L65 37L85 20M47 52L75 70';
const h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=v=>v==null?'–':Number(v).toLocaleString('en-US',{maximumFractionDigits:2});
const iso=t=>new Date(t+252e5).toISOString().slice(0,10);
const icon=id=>`<svg class="ki" viewBox="0 0 24 24">${IC[id]||IC.home}</svg>`;
let data=[],pick=0,pinned=false,busy=false,key='';

document.head.insertAdjacentHTML('beforeend',`<style>
.ki,aside nav a svg,#tabs svg,.blk header i svg{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ki{width:20px;height:20px;flex:none;color:#f15a1c}
aside nav a:not(.on) svg{color:#596275}
body aside nav a[href="#loss"] svg,#tabs a[href="#loss"] svg{width:22px;height:22px;margin:0;padding:0;background:none;box-shadow:none;stroke:currentColor}
.blk header i.ic{width:38px;height:38px;display:grid;place-items:center;border-radius:11px;background:#ffffff2e;color:#fff;font-size:0;flex:none}.blk header i svg{width:22px;height:22px}
#cr{display:grid;gap:12px;margin-bottom:14px;min-width:0}#cr>*,#cr .two>*{min-width:0}
#cr .p{background:#fff;border:1px solid var(--bd);border-radius:14px;padding:12px 14px}#cr h3{margin:0 0 8px;font-size:14px;display:flex;justify-content:space-between;gap:8px}#cr h3 small{font-weight:400;color:var(--mu)}
#cr .kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px}
#cr .k{text-align:left;font:inherit;cursor:pointer}#cr .k.on{border-color:#f15a1c;box-shadow:0 0 0 2px #f15a1c33}
#cr .k span{display:flex;gap:8px;align-items:center;font-size:12px;color:var(--mu)}#cr .k b{display:block;font-size:22px}#cr .k em{font-style:normal;font-size:12px}
#cr .up{color:#15803d}#cr .dn{color:#c4161c}#cr svg.sp{width:100%;height:30px}
#cr polyline{fill:none;stroke:#f15a1c;stroke-width:2;vector-effect:non-scaling-stroke}
#cr .two{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:12px}
#cr .ph{position:relative;aspect-ratio:1672/941;border-radius:10px;overflow:hidden;background:url(ktis3_bg.jpg) center/cover}
#cr .ph>svg{position:absolute;inset:0;width:100%;height:100%}
#cr .fl{fill:none;stroke:#f15a1c;stroke-width:3;stroke-dasharray:8 10;vector-effect:non-scaling-stroke;animation:cr-fl 1s linear infinite}
#cr .tg{position:absolute;transform:translate(-50%,-50%);background:#fffffff0;border-radius:10px;padding:4px 9px;font-size:11px;box-shadow:0 4px 14px #0004;text-decoration:none;color:#172033;white-space:nowrap}#cr .tg b{display:block;font-size:14px}
#cr i.d{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;background:#9aa3b2}#cr i.ok{background:#16a34a;animation:cr-bk 1.4s infinite}#cr i.late{background:#e8a20c}
#cr .big{height:220px;width:100%}#cr .ax{display:flex;justify-content:space-between;font-size:11px;color:var(--mu)}
#cr table{width:100%;font-size:12px}#cr td,#cr th{padding:5px 6px;position:static}
#cr .dnw{display:flex;gap:18px;align-items:center;justify-content:center}#cr .dnt{width:130px;height:130px;border-radius:50%;display:grid;place-items:center}#cr .dnt b{width:94px;height:94px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:24px}
#cr .tk{overflow:hidden;white-space:nowrap;padding:8px 0}#cr .tk div{display:inline-block;animation:cr-tk 40s linear infinite}#cr .tk span{margin:0 18px;font-size:13px}
@keyframes cr-fl{to{stroke-dashoffset:-18}}@keyframes cr-bk{50%{box-shadow:0 0 0 5px #16a34a33}}@keyframes cr-tk{to{transform:translateX(-50%)}}
#pls{display:none}
@media(max-width:1100px){#cr .two{grid-template-columns:minmax(0,1fr)}}
@media screen and (max-width:760px){
#cr .kp{grid-template-columns:repeat(2,minmax(0,1fr))}#cr .k b{font-size:18px}
#cr .ph{aspect-ratio:auto;background:none;display:grid;grid-template-columns:1fr 1fr;gap:6px}
#cr .ph::before{content:'';grid-column:1/-1;aspect-ratio:1672/941;background:url(ktis3_bg.jpg) center/cover;border-radius:10px}
#cr .ph>svg{display:none}#cr .tg{position:static;transform:none;box-shadow:none;border:1px solid var(--bd);white-space:normal}
main>header{justify-content:flex-end;gap:10px}
main>header>*:not(#pls):not(#user){display:none!important}
#pls{display:block;width:44px;height:44px;border-radius:50%;font-size:24px;padding:0;background:#fff;border:1px solid var(--bd);order:2}
main>header>#user{margin:0;border:0;padding:0;order:3}#user>div:nth-child(2),#user>#lo{display:none}
main>header.open>#prb:not(#pls):not(#user),main>header.open>#rf:not(#pls):not(#user),main>header.open>button:not(#tg):not(#pls):not(#user),main>header.open #lo{display:block!important;position:fixed;right:10px;z-index:35;width:180px;min-height:44px;margin:0;background:#fff;border:1px solid var(--bd);border-radius:12px;box-shadow:0 8px 20px #0002;top:calc(62px + env(safe-area-inset-top))}
main>header.open>#prb:not(#pls):not(#user){top:calc(112px + env(safe-area-inset-top))}
main>header.open>#rf:not(#pls):not(#user){top:calc(162px + env(safe-area-inset-top))}
main>header.open #lo{top:calc(212px + env(safe-area-inset-top))}#rf button{width:100%;border:0;background:none}
#tabs{overflow-x:auto;touch-action:pan-x}#tabs a{flex:1 0 62px}
}
#cr .mm{overflow-x:auto;touch-action:pan-x pan-y}#cr .mm>svg{display:block;width:100%;min-width:760px}#cr .nm{font-size:12px;text-anchor:middle;fill:#475067}
#cr .fl2{stroke-dasharray:8 10;animation:cr-fl .8s linear infinite}#cr .rt{transform-box:fill-box;transform-origin:center;animation:cr-rt 3s linear infinite}#cr .lv{transform-box:fill-box;transform-origin:bottom;animation:cr-lv 3s ease-in-out infinite alternate}#cr .bk{animation:cr-op 1s infinite alternate}
@keyframes cr-rt{to{transform:rotate(360deg)}}@keyframes cr-lv{from{transform:scaleY(.45)}}@keyframes cr-op{to{opacity:.3}}
#cr .ph{display:block;padding:0;aspect-ratio:16/9;background:url(ktis3_bg.jpg) center/cover}
#cr{grid-template-columns:minmax(0,1fr);align-content:start}#cr .mk{display:block;width:100%;height:auto}#cr .nm{font-size:15px;font-weight:600;fill:#1e293b;text-anchor:middle}#cr .vl{font-size:13px;font-weight:600;text-anchor:middle;fill:#172033}
#cr .pp{fill:none;stroke-linejoin:round}#cr .ev{border-top:1px solid var(--bd);padding:6px 0;font-size:13px}#cr .ev span{display:block;color:var(--mu);font-size:12px}
#fs{font-size:12px;padding:4px 10px}#mim.full{position:fixed;inset:0;z-index:50;overflow:auto;border-radius:0}#mim.full .mk{max-height:88vh}
#cr .cp{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px;touch-action:pan-x pan-y}#cr .cp button{white-space:nowrap;border-radius:99px;font-size:12px;padding:5px 12px}#cr .cp button.on{background:#f15a1c;color:#fff}
@media(min-width:1101px){
#home:not([style*="none"]):not(.off){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr;gap:0 14px;align-content:start}
#home>#dash{grid-area:1/1;min-width:0}#home>#cr{grid-area:1/2}#home>#old{grid-area:2/1/3/3;align-self:start}
#home #dash .blks{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media print{#cr{display:none}}</style>`);

head.insertAdjacentHTML('beforeend','<button id="pls" aria-label="เมนูเพิ่มเติม">＋</button>');

const el=document.createElement('div');el.id='cr';home.prepend(el);setTimeout(()=>el.after(gr));

const line=(y,cls,H)=>{const v=y.filter(n=>n!=null);if(v.length<2)return`<svg class="${cls}"></svg>`;const a=Math.min(...v),b=Math.max(...v);
 return`<svg class="${cls}" viewBox="0 0 300 ${H}" preserveAspectRatio="none"><polyline points="${v.map((n,i)=>`${i*300/(v.length-1)},${H-4-(n-a)/(b-a||1)*(H-8)}`).join(' ')}"/></svg>`};
const delta=d=>d.pct==null?'':`<em class="${d.pct<0?'dn':'up'}">${d.pct<0?'▼':'▲'} ${f(Math.abs(d.pct))}%</em>`;
const gr=document.createElement('div');gr.id='gr';let chart,days=14;
function trend(){const d=data[pick],box=gr.querySelector('#tr');if(!d||!box)return;
 chart?.destroy();gr.querySelectorAll('.k').forEach((k,i)=>k.classList.toggle('on',i===pick));
 const x=d.x.slice(-days),y=d.y.slice(-days);if(!y.length){box.innerHTML=`<h3>${h(d.name)}</h3><p>ยังไม่มีข้อมูลในช่วงนี้</p>`;return}
 const sum=y.reduce((a,b)=>a+b,0),avg=sum/y.length,pct=/%|CCS/.test(d.label),last=y.at(-1),diff=y.length>1?last-y.at(-2):null;
 const stat=[['ล่าสุด',f(last)],['เทียบครั้งก่อน',diff==null?'–':(diff<0?'▼ ':'▲ ')+f(Math.abs(diff))],['เฉลี่ย',f(avg)],['สูงสุด',f(Math.max(...y))],['ต่ำสุด',f(Math.min(...y))],...(pct?[]:[['รวม',f(sum)]])];
 box.innerHTML=`<h3>${h(d.name)}<small>${h(d.label)}</small></h3><div class="rg">${[7,14,30].map(n=>`<button data-d="${n}" class="${n===days?'on':''}">${n} วัน</button>`).join('')}</div><div class="st">${stat.map(([t,v])=>`<div><small>${t}</small><b>${v}</b></div>`).join('')}</div><div class="cv"><canvas></canvas></div>`;
 const css=getComputedStyle(document.body),mu=css.getPropertyValue('--mu').trim()||'#667085',grid=css.getPropertyValue('--bd').trim()||'#dde1e9',ax={ticks:{color:mu},grid:{color:grid}};
 chart=new Chart(box.querySelector('canvas'),{type:'line',data:{labels:x.map(v=>new Date(v).toLocaleDateString('th-TH',{day:'numeric',month:'short'})),datasets:[
  {label:d.label,data:y,borderColor:'#f15a1c',backgroundColor:'#f15a1c22',fill:true,tension:.25,pointRadius:days>14?2:4,pointHoverRadius:7,pointBackgroundColor:y.map(v=>v===Math.max(...y)?'#16a34a':v===Math.min(...y)?'#c4161c':'#f15a1c')},
  {label:'ค่าเฉลี่ย',data:y.map(()=>+avg.toFixed(2)),borderColor:'#2866c4',borderDash:[6,5],borderWidth:1.5,pointRadius:0}]},
  options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{labels:{color:mu}}},scales:{x:ax,y:{...ax,grace:'8%'}}}})}
/* ผังคอนโทรลกระบวนการผลิต */
function mimic(at){
 const by=id=>data.find(d=>d.id===id),yd=window.KTIS_DATE||iso(Date.now()-864e5),loss=by('loss'),sh=n=>loss?.sheets?.find(x=>x.name===n)?.rows||[];
 const day=sh('รายวัน').find(r=>r[0]===yd),C={ok:'#16a34a',late:'#e8a20c',none:'#9aa3b2'};
 const val=(id,t)=>{const d=by(id);return[`${t} ${d?f(d.v):'–'}`,d?.st||'none',id]};
 const line=i=>day?[day[i]?`หยุด ${f(day[i])} ชม.`:'ไม่มีบันทึกหยุด',day[i]?'late':'ok','loss']:['ไม่มีข้อมูลหยุด','none','loss'];
 const body=(x,y,w,ht)=>`<path d="M${x+6} ${y+ht-4}v12M${x+w-6} ${y+ht-4}v12" stroke="#4b5563" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${w*.22}" fill="url(#mt)" stroke="#5b6678"/><path d="M${x} ${y+ht*.25}h${w}M${x} ${y+ht*.75}h${w}" stroke="#6b7789" stroke-width="2.5"/><rect x="${x+w*.22}" y="${y+6}" width="${w*.1}" height="${ht-12}" rx="2" fill="#fff" opacity=".7"/>`;
 const gauge=(x,y,ht)=>`<rect x="${x}" y="${y}" width="9" height="${ht}" rx="4" fill="#1f2937"/><rect class="lv" x="${x+2}" y="${y+2}" width="5" height="${ht-4}" rx="2" fill="#fbbf24"/>`;
 const gear=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#st)" stroke="#111827"/><circle class="rt" cx="${x}" cy="${y}" r="${r-2}" fill="none" stroke="#d1d5db" stroke-width="4" stroke-dasharray="3 4"/><circle cx="${x}" cy="${y}" r="${r*.3}" fill="url(#mt)"/>`;
 const truck=(x,y,c,load)=>`<path d="M${x-48} ${y}q8-30 24-18t22-8 20 8v18z" fill="${load}"/><path d="M${x-42} ${y}l8-20m8 20l6-24m10 24l8-22m6 22l5-16" stroke="#3f6212" stroke-width="2"/><rect x="${x-50}" y="${y}" width="66" height="22" rx="2" fill="${c}"/><path d="M${x+20} ${y+22}v-32h19l13 18v14z" fill="#ea580c"/><path d="M${x+25} ${y-6}h12l8 12h-20z" fill="#dbeafe"/>${gear(x-34,y+27,10)}${gear(x-10,y+27,10)}${gear(x+34,y+27,10)}`;
 const pipe=(d,c)=>`<path d="${d}" class="pp" stroke="#475569" stroke-width="13"/><path d="${d}" class="pp" stroke="#cbd5e1" stroke-width="9"/><path d="${d}" class="pp fl2" stroke="${c}" stroke-width="4"/>`;
 const unit=(x,y,name,art,info)=>`<g transform="translate(${x} ${y})"><g filter="url(#sd)">${art}</g><text y="62" class="nm">${name}</text>${(info||[]).map(([t,st,id],i)=>`<a href="#${id}"><rect x="-70" y="${69+i*23}" width="140" height="21" rx="10" fill="#fff" stroke="${C[st]}" stroke-width="1.5"/><circle cx="-59" cy="${79.5+i*23}" r="4" fill="${C[st]}" class="${st==='ok'?'bk':''}"/><text x="6" y="${84+i*23}" class="vl">${h(t)}</text></a>`).join('')}</g>`;
 const ev=sh('ละเอียด').slice(-4).reverse();
 return`<div class="p" id="mim"><h3>ห้องควบคุมการผลิต<button id="fs">⛶ เต็มจอ</button></h3><small class="mu">สถานะตามบันทึกของ ${yd} · อัปเดต ${at}</small><svg class="mk" viewBox="0 0 600 640">
 <defs><linearGradient id="mt"><stop stop-color="#64748b"/><stop offset=".18" stop-color="#cbd5e1"/><stop offset=".36" stop-color="#fff"/><stop offset=".65" stop-color="#a8b4c4"/><stop offset="1" stop-color="#475569"/></linearGradient><radialGradient id="st" cx=".35" cy=".3"><stop stop-color="#9ca3af"/><stop offset="1" stop-color="#1f2937"/></radialGradient><filter id="sd" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dy="5" stdDeviation="3" flood-opacity=".25"/></filter></defs>
 ${pipe('M75 60H525','#65a30d')}${pipe('M525 60V270H225','#ea580c')}${pipe('M375 90V165H75V270','#7c3aed')}${pipe('M225 90H150V480H225','#92400e')}${pipe('M75 500H225','#65a30d')}${pipe('M225 480H525','#2563eb')}
 ${unit(75,50,'รับอ้อย / เทอ้อย',truck(0,-8,'#1d4ed8','#84a327'),[val('cane','รับอ้อย'),val('cutter','รถตัด')])}
 ${unit(225,60,'ชุดลูกหีบ',`<rect x="-52" y="-34" width="104" height="70" rx="6" fill="url(#mt)" stroke="#475569"/>`+[-32,0,32].map(x=>gear(x,-14,15)+gear(x,18,13)).join(''),[line(1)])}
 ${unit(375,60,'ถังพักใส',body(-32,-42,64,78)+gauge(6,-28,48))}
 ${unit(525,60,'หม้อต้ม',[-48,-15,18].map(x=>body(x,-46,30,82)+gauge(x+14,-26,42)).join(''))}
 ${unit(525,270,'หม้อเคี่ยว',`<path d="M-14 -44v-12h28v12" fill="url(#mt)"/>`+body(-34,-44,68,80)+gauge(8,-24,44))}
 ${unit(375,270,'หม้อปั่น',body(-40,-30,80,66)+gear(0,2,26))}
 ${unit(225,270,'น้ำตาล',[[-22,8],[22,8],[0,-24]].map(([x,y])=>`<path d="M${x-20} ${y+28}l4-34q16-10 32 0l4 34z" fill="#f8fafc" stroke="#94a3b8"/><path d="M${x-12} ${y+10}h24" stroke="#ea580c" stroke-width="6"/>`).join(''))}
 ${unit(75,270,'ผลพลอยได้',truck(0,-4,'#6d28d9','#78716c'),[val('byproduct','ตัน')])}
 ${unit(75,480,'ลานใบอ้อย',`<path d="M-55 36q25-60 45-50q20-22 40 8q20 8 25 42z" fill="#84a327"/><path d="M-35 30l20-30m0 30l18-40m4 40l16-30" stroke="#3f6212" stroke-width="3"/>`,[val('leaf','ใบอ้อย'),val('moist','ชื้น %')])}
 ${unit(225,480,'หม้อน้ำ',body(-36,-46,72,84)+`<rect x="-20" y="6" width="40" height="24" rx="4" fill="#1f2937"/><path class="bk" d="M-14 28q4-22 12-12q4-14 8 2q8-6 8 10z" fill="#f97316"/>`,[line(2)])}
 ${unit(375,480,'กังหัน + เครื่องกำเนิดไฟฟ้า',`<path d="M-58 -16l42-16v58l-42-16z" fill="url(#mt)" stroke="#475569"/>`+body(-10,-26,62,56)+gear(21,2,19))}
 ${unit(525,480,'สายส่งไฟฟ้า',`<path d="M-28 38L0-46 28 38M-28-24H28M-20-6H20M-16 8L12 24M16 8L-12 24" fill="none" stroke="#334155" stroke-width="4"/>`,[val('power','kWh')])}
 </svg><h3>เหตุหยุดล่าสุด</h3>${ev.map(r=>`<div class="ev"><b>${h(r[2])} · ${f(r[5])} นาที</b><span>${h(r[0])} ${h(r[1])} — ${h(r[3])}</span></div>`).join('')||'<div class="ev">ไม่มีบันทึกในช่วง 14 วัน</div>'}</div>`}
function draw(at){
 if(!data.length){el.innerHTML='<div class="p">เข้าสู่ระบบด้านล่างเพื่อแสดงห้องควบคุม</div>';return}
 el.innerHTML=`${mimic(at)}<div class="p ph"></div>`;
 gr.innerHTML=`<div class="p"><div class="cp">${data.map((d,i)=>`<button class="k" data-i="${i}">${h(d.name)}</button>`).join('')}</div><div id="tr"></div></div>`;
 pick=Math.min(pick,data.length-1);trend()}
async function load(){
 if(busy||document.hidden||!home.offsetParent)return;busy=true;
 const to=window.KTIS_DATE||iso(Date.now()-864e5),from=iso(Date.parse(to)-29*864e5);
 const any=MODS.find(m=>S[m.id]?.user);
 data=await Promise.all(MODS.filter(m=>any&&m.report).map(async m=>{const o={id:m.id,name:m.name,label:'',x:[],y:[],st:'none'};
  try{const{chart:c,sheets}=await m.report((S[m.id].user?S[m.id]:S[any.id]).sb,from,to);o.label=c.label;o.sheets=sheets;
   const p=c.x.map((x,i)=>[x,c.y[i]===''||c.y[i]==null?null:+c.y[i]]).filter(p=>p[1]!=null);
   if(p.length){o.x=p.map(q=>q[0]);o.y=p.map(q=>q[1]);o.v=o.y.at(-1);o.date=o.x.at(-1);o.min=Math.min(...o.y);o.max=Math.max(...o.y);o.st=o.date>=to?'ok':'late';const prev=o.y.at(-2);if(prev)o.pct=(o.v-prev)/Math.abs(prev)*100}
  }catch(e){o.err=true}return o}));
 draw(new Date().toLocaleTimeString('th-TH'));busy=false}
gr.addEventListener('click',e=>{const k=e.target.closest('.k'),r=e.target.closest('[data-d]');if(k){pick=+k.dataset.i;pinned=true;trend()}if(r){days=+r.dataset.d;pinned=true;trend()}});
gr.addEventListener('pointerdown',()=>pinned=true);
el.addEventListener('click',e=>{if(e.target.closest('#fs')){const m=el.querySelector('#mim');e.target.textContent=m.classList.toggle('full')?'✕ ปิด':'⛶ เต็มจอ';return}
 const k=e.target.closest('.k');if(k){pick=+k.dataset.i;pinned=true;trend()}});
setInterval(()=>{if(!pinned&&data.length&&!document.hidden&&home.offsetParent){pick=(pick+1)%data.length;trend()}},7000);
setInterval(load,120000);
addEventListener('ktis-date',()=>{const t=setInterval(()=>{if(!busy){clearInterval(t);load()}},200)});
/* โหลดใหม่เมื่อสถานะล็อกอินหรือเมนูเปลี่ยน */
const check=()=>{const k=MODS.filter(m=>S[m.id]?.user).map(m=>m.id).join();if(k!==key&&!busy&&home.offsetParent){key=k;load()}};
setInterval(check,1500);
const icons=()=>home.querySelectorAll('.blk header i.ic:not([data-k])').forEach(i=>{const id=i.className.match(/i_(\w+)/)?.[1];i.dataset.k=1;if(IC[id])i.innerHTML=`<svg viewBox="0 0 24 24">${IC[id]}</svg>`});
new MutationObserver(()=>{if(el.parentNode!==home)home.prepend(el);icons()}).observe(home,{childList:true,subtree:true});
draw();
})();

/* เลือกวันที่ โหมดมืด/สว่าง และเมนู ＋ */
(()=>{
const home=document.getElementById('home'),head=document.querySelector('main>header'),pls=document.getElementById('pls');if(!pls)return;
const today=()=>new Date(Date.now()+252e5).toISOString().slice(0,10);
document.head.insertAdjacentHTML('beforeend',`<style>
#dt{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px;font-size:13px}#dt input{width:auto;min-height:40px}#dt button{min-height:40px}
#pm{position:fixed;right:10px;top:calc(62px + env(safe-area-inset-top));z-index:45;width:210px;display:grid;gap:6px;padding:8px;background:#fff;border:1px solid var(--bd);border-radius:14px;box-shadow:0 12px 30px #0004}#pm[hidden]{display:none}#pm button{min-height:44px;text-align:left}
#pls{touch-action:manipulation}
#pm{left:10px;width:auto;grid-template-columns:1fr 1fr;max-height:calc(100dvh - 150px);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y}
#pm a{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 10px;border:1px solid var(--bd);border-radius:12px;text-decoration:none;color:var(--tx,#172033);font-size:13px}
#pm a.on{background:#f15a1c;color:#fff}#pm a svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7}
body.dark #pm a:not(.on){color:var(--tx)}
@media(min-width:1101px){#home:not([style*="none"]):not(.off){grid-template-rows:auto auto 1fr}#home>#dt{grid-area:1/1/2/3}#home>#dash{grid-area:2/1}#home>#cr{grid-area:2/2}#home>#old{grid-area:3/1/4/3}}
@media screen and (max-width:760px){
#home:not([style*="none"]):not(.off){display:flex!important;flex-direction:column}
#home>#dash,#home #dash .blks{display:contents}#home>*,#home .blk{flex-shrink:0}
#home>#dt{order:0}#home #dash .blks>.blk:has(i.i_cane){order:1}#home>#cr{order:2}#dash>*,#home #dash .blks>.blk{order:3}#home>#old{order:4}}
body.dark{--bg:#101318;--card:#1a1f27;--tx:#e8ebf1;--mu:#9aa4b5;--bd:#2d3440;background:var(--bg);color:var(--tx);color-scheme:dark}
body.dark :is(aside,main>header,#tabs,#pm,#home .box,#home .blk,#cr .p,#old,input,select,.jump button){background:var(--card);color:var(--tx);border-color:var(--bd)}
body.dark :is(.blk .cells>*,.kpi div,.top3,th,nav a:hover){background:#232a35;color:var(--tx)}
body.dark :is(.blk .cells b,aside nav a:not(.on),#user b,#tabs a,#pm button){color:var(--tx)}
body.dark #cr .nm{fill:#e8ebf1}
</style>`);
home.insertAdjacentHTML('afterbegin','<div id="dt" class="np"><label>ดูข้อมูลวันที่ <input type="date" id="dd"></label><button id="dy">ล่าสุด</button></div>');
const dd=document.getElementById('dd');dd.max=today();
const go=v=>{window.KTIS_DATE=v&&v<today()?v:'';dd.value=window.KTIS_DATE;if(window.KTIS_DATE)document.getElementById('to').value=v;report();window.dispatchEvent(new Event('ktis-date'))};
dd.onchange=()=>go(dd.value);document.getElementById('dy').onclick=()=>go('');
const thm=document.createElement('button');thm.id='thm';document.getElementById('clk')?.before(thm);
const theme=d=>{document.body.classList.toggle('dark',d);thm.textContent=d?'☀️ โหมดสว่าง':'🌙 โหมดมืด';try{localStorage.setItem('ktis_dark',d?1:0)}catch(e){}};
let saved;try{saved=localStorage.getItem('ktis_dark')}catch(e){}theme(saved==='1');
thm.onclick=()=>theme(!document.body.classList.contains('dark'));
const pm=document.createElement('div');pm.id='pm';pm.hidden=true;document.body.append(pm);
pls.onclick=e=>{e.stopPropagation();if(!pm.hidden){pm.hidden=true;return}
 const list=[['ข้อมูลสด',head.querySelector('#rf button')],['ใบ PR',head.querySelector('#prb')],['แจ้งเตือนวันที่ไม่มีข้อมูล',head.querySelector(':scope>button:not(#tg):not(#prb):not(#pls):not(#thm)')],[thm.textContent,thm],['ออกจากระบบ',head.querySelector('#lo')]];
 const links=[...document.querySelectorAll('#nav a')].map(a=>{const c=a.cloneNode(true);c.querySelector('s')?.remove();c.onclick=()=>pm.hidden=true;return c});
 pm.replaceChildren(...links,...list.filter(x=>x[1]).map(([t,src])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{pm.hidden=true;src.click()};return b}));pm.hidden=false};
document.addEventListener('click',e=>{if(!e.target.closest('#pm'))pm.hidden=true});
})();

/* พับห้องควบคุม และจัดบล็อกให้เต็มจอ */
(()=>{
const home=document.getElementById('home'),dt=document.getElementById('dt');if(!dt)return;
document.head.insertAdjacentHTML('beforeend',`<style>
#gr{min-width:0;margin-bottom:14px}#gr:empty{display:none}#gr .p{background:var(--card,#fff);border:1px solid var(--bd);border-radius:14px;padding:12px 14px}
#gr h3{margin:0 0 8px;display:flex;justify-content:space-between;gap:8px;font-size:15px}#gr h3 small{font-weight:400;color:var(--mu)}
#gr .cp,#gr .rg{display:flex;gap:6px;overflow-x:auto;margin-bottom:8px;touch-action:pan-x pan-y}#gr button{white-space:nowrap;border-radius:99px;font-size:12px;padding:5px 12px}#gr button.on{background:#f15a1c;color:#fff}
#gr .st{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:6px;margin-bottom:8px}#gr .st div{border-left:3px solid #f15a1c;padding:2px 8px}#gr .st small{display:block;color:var(--mu);font-size:11px}#gr .st b{font-size:16px}
#gr .cv{height:320px;position:relative}
#fold{margin-left:auto}
body.nocr #cr{display:none!important}
@media(min-width:1101px){
#home:not([style*="none"]):not(.off){grid-template-rows:auto auto 1fr auto}
#home>#dt{grid-area:1/1/2/3}#home>#dash{grid-area:2/1/4/2}#home>#cr{grid-area:2/2/3/3;animation:in .35s}#home>#gr{grid-area:3/2/4/3;align-self:start}#home>#old{grid-area:4/1/5/3}
body.nocr #home>#gr{grid-area:2/1/3/3}body.nocr #home>#dash{grid-area:3/1/4/3}
body.nocr #home #dash .blks{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media screen and (max-width:760px){#home>#gr{order:3}#home #dash .blks>.blk,#dash>*{order:4}#home #dash .blks>.blk:has(i.i_cane){order:1}#home>#old{order:5}#gr .cv{height:260px}}
@keyframes in{from{opacity:0;transform:translateX(40px)}}
@media print{#gr{display:none}}</style>`);
dt.insertAdjacentHTML('beforeend','<button id="fold"></button>');
const b=dt.querySelector('#fold');
const set=v=>{document.body.classList.toggle('nocr',v);b.textContent=v?'◀ แสดงห้องควบคุม':'พับห้องควบคุม ▶';try{localStorage.setItem('ktis_fold',v?1:0)}catch(e){}};
let v;try{v=localStorage.getItem('ktis_fold')}catch(e){}set(v==='1');
b.onclick=()=>set(!document.body.classList.contains('nocr'));
})();
