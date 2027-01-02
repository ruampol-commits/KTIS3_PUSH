/* กราฟเส้นรายวันแบบ SVG (วิ่งจากซ้ายไปขวา) */
window.ktisLine=(box,labels,vals,color)=>{const v=vals.filter(x=>x!=null);if(!v.length){box.innerHTML='<p>ยังไม่มีข้อมูลในช่วงนี้</p>';return}
 const W=Math.max(box.clientWidth||600,280),H=Math.max(box.clientHeight||300,200),L=62,R=14,T=22,B=26,lo=Math.min(...v),hi=Math.max(...v),pad=(hi-lo)*.1||Math.abs(hi)*.1||1,a=lo>=0?Math.max(0,lo-pad):lo-pad,b=hi+pad;
 const n=vals.length,x=i=>n<2?(L+W-R)/2:L+i*(W-L-R)/(n-1),y=q=>T+(b-q)/(b-a)*(H-T-B),fm=q=>Number(q).toLocaleString('en-US',{maximumFractionDigits:2});
 const pts=vals.map((q,i)=>q==null?null:[x(i),y(q),i]).filter(Boolean),d='M'+pts.map(q=>q[0]+' '+q[1]).join('L'),step=Math.ceil(n/Math.max(Math.floor((W-L)/62),1)),id='k'+Math.random().toString(36).slice(2,8);
 box.innerHTML=`<svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;font-size:11px;fill:var(--mu,#667085)">
 ${[0,1,2,3,4].map(i=>{const q=a+(b-a)*i/4;return`<path d="M${L} ${y(q)}H${W-R}" stroke="var(--bd,#dde1e9)"/><text x="${L-8}" y="${y(q)+4}" text-anchor="end">${fm(q)}</text>`}).join('')}
 ${labels.map((t,i)=>i%step?'':`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${t}</text>`).join('')}
 <clipPath id="${id}"><rect x="0" y="0" width="0" height="${H}"/></clipPath><g clip-path="url(#${id})"><path d="${d}L${pts.at(-1)[0]} ${H-B}L${pts[0][0]} ${H-B}Z" fill="${color}" opacity=".13"/><path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>
 ${pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="#fff" stroke="${color}" stroke-width="2"><title>${labels[q[2]]}: ${fm(vals[q[2]])}</title></circle>`).join('')}</g><text class="tip" y="13" text-anchor="middle" font-weight="700" style="fill:${color}"></text></svg>`;
 const svg=box.firstElementChild,tip=svg.querySelector('.tip'),clip=svg.querySelector('clipPath rect');
 svg.onpointermove=svg.onpointerdown=e=>{const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width,q=pts.reduce((m,k)=>Math.abs(k[0]-px)<Math.abs(m[0]-px)?k:m);tip.setAttribute('x',Math.min(Math.max(q[0],80),W-80));tip.textContent=labels[q[2]]+' : '+fm(vals[q[2]])};
 if(document.body.classList.contains('lite'))return clip.setAttribute('width',W);
 const t0=performance.now(),run=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1400));clip.setAttribute('width',W*k);if(k<1&&svg.isConnected)requestAnimationFrame(run)};requestAnimationFrame(run)};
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
 box.innerHTML=`<h3>${h(d.name)}<small>${h(d.label)}</small></h3><div class="rg">${[7,14,30].map(n=>`<button data-d="${n}" class="${n===days?'on':''}">${n} วัน</button>`).join('')}</div><div class="st">${stat.map(([t,v])=>`<div><small>${t}</small><b>${v}</b></div>`).join('')}</div><div class="cv"></div>`;
 ktisLine(box.querySelector('.cv'),x.map(v=>new Date(v).toLocaleDateString('th-TH',{day:'numeric',month:'short'})),y,'#f15a1c')}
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
 const unit=(x,y,name,art,info)=>`<g transform="translate(${x} ${y})"><g>${art}</g><text y="62" class="nm">${name}</text>${(info||[]).map(([t,st,id],i)=>`<a href="#${id}"><rect x="-70" y="${69+i*23}" width="140" height="21" rx="10" fill="#fff" stroke="${C[st]}" stroke-width="1.5"/><circle cx="-59" cy="${79.5+i*23}" r="4" fill="${C[st]}" class="${st==='ok'?'bk':''}"/><text x="6" y="${84+i*23}" class="vl">${h(t)}</text></a>`).join('')}</g>`;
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
function routes(){const d=data.find(x=>x.id==='byproduct'),rows=(d?.sheets?.find(x=>x.name==='ตามปลายทาง')?.rows||[]).slice(0,6);
 if(!rows.length)return'';const n=rows.length,H=Math.max(n*66,200),top=rows[0][2]||1,C=['#f15a1c','#16a34a','#2563eb','#7c3aed','#b45309','#0d9488'];
 return`<div class="p"><h3>เส้นทาง By Product<small>30 วันล่าสุด</small></h3><svg class="mk" viewBox="0 0 600 ${H}">${rows.map(([nm,,t],i)=>{const y=(i+.5)*H/n,q=`M90 ${H/2}C210 ${H/2} 190 ${y} 330 ${y}`;return`<path d="${q}" fill="none" stroke="${C[i]}" opacity=".25" stroke-width="${5+t/top*12}"/><path class="fl2" d="${q}" fill="none" stroke="${C[i]}" stroke-width="3"/><g><rect x="-17" y="-9" width="22" height="15" rx="2" fill="${C[i]}"/><path d="M7 6v-12h7l6 7v5z" fill="#334155"/><circle cx="-9" cy="8" r="4"/><circle cx="12" cy="8" r="4"/><animateMotion dur="${3+i*.5}s" repeatCount="indefinite" path="${q}"/></g><circle cx="338" cy="${y}" r="8" fill="${C[i]}"/><text x="354" y="${y-3}" class="rn">${h(String(nm).slice(0,30))}</text><text x="354" y="${y+17}" class="rt2">${f(t)} ตัน</text>`}).join('')}<circle cx="55" cy="${H/2}" r="42" fill="#0e1b3d"/><text x="55" y="${H/2+5}" text-anchor="middle" fill="#fff" font-size="15">โรงงาน</text></svg></div>`}
function draw(at){
 if(!data.length){el.innerHTML='<div class="p">เข้าสู่ระบบด้านล่างเพื่อแสดงห้องควบคุม</div>';return}
 el.innerHTML=`${mimic(at)}${routes()}`;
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
setInterval(()=>{if(0&&!document.hidden&&home.offsetParent){pick=(pick+1)%data.length;trend()}},7000);
setInterval(load,300000);
addEventListener('ktis-date',()=>{const t=setInterval(()=>{if(!busy){clearInterval(t);load()}},200)});
/* โหลดใหม่เมื่อสถานะล็อกอินหรือเมนูเปลี่ยน */
const check=()=>{const k=MODS.filter(m=>S[m.id]?.user).map(m=>m.id).join();if(k!==key&&!busy&&home.offsetParent&&home.querySelector('.blk')){key=k;load()}};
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
 const list=[['ข้อมูลสด',head.querySelector('#rf button')],['แจ้งเตือนวันที่ไม่มีข้อมูล',head.querySelector(':scope>button:not(#tg):not(#prb):not(#pls):not(#thm)')],[thm.textContent,thm],['ออกจากระบบ',head.querySelector('#lo')]];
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

/* บล็อกข้อมูลโทนเดียวกัน กดดูกราฟรายวัน ตัวโหลดใหม่ และลดอาการหน่วง */
(()=>{
const home=document.getElementById('home');if(!home)return;
const h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=v=>v==null?'–':Number(v).toLocaleString('en-US',{maximumFractionDigits:2});
const iso=t=>new Date(t+252e5).toISOString().slice(0,10),end=()=>window.KTIS_DATE||iso(Date.now());
const client=id=>{const m=S[id]?.user?id:MODS.find(x=>S[x.id]?.user)?.id;return m&&S[m].sb};
const memo={},cache=(k,fn)=>{const c=memo[k];if(c&&Date.now()-c.t<3e5)return c.p;const p=fn().catch(e=>{delete memo[k];throw e});memo[k]={t:Date.now(),p};return p};
/* อ้อยสด / ไฟไหม้ จากใบชั่ง (โหลดหลายหน้าพร้อมกัน) */
let major;const mix=()=>cache('mix'+end(),async()=>{const sb=client('cane'),to=end(),from=iso(Date.parse(to)-150*864e5);
 const q=(c,o)=>sb.from('cane_weigh').select(c,o).gte('weigh_date',from).lte('weigh_date',to);
 const n=await q('*',{count:'exact',head:true});if(n.error)throw n.error;
 const pages=await Promise.all([...Array(Math.ceil(n.count/1000))].map((_,i)=>q('weigh_date,cane_type,weigh_cane').order('weigh_date').order('weigh_docc').range(i*1000,i*1000+999)));
 const day={};for(const p of pages){if(p.error)throw p.error;for(const r of p.data){const k=String(r.cane_type??'').trim()||'ไม่ระบุ',o=day[r.weigh_date]??={};o[k]=(o[k]||0)+(+r.weigh_cane||0)}}const by={};for(const o of Object.values(day))for(const[c,t]of Object.entries(o))if(c!=='ไม่ระบุ')by[c]=(by[c]||0)+t;major=Object.keys(by).sort((a,b)=>by[b]-by[a])[0];return day});
const swapped=()=>{try{return localStorage.getItem('ktis_swap')==='1'}catch(e){return false}};
const kind=c=>/ไหม้/.test(c)?1:/สด/.test(c)?0:c==='ไม่ระบุ'?2:(c===major)!==swapped()?0:1;
const split=o=>{const v=[0,0,0];for(const[c,t]of Object.entries(o||{}))v[kind(c)??2]+=t;return v};
async function caneCards(b){if(!client('cane'))return;try{const day=await mix(),by={};for(const o of Object.values(day))for(const[c,t]of Object.entries(o))by[c]=(by[c]||0)+t;
 const all=split(by),tot=all[0]+all[1]+all[2],now=day[end()]&&split(day[end()]);b.querySelector('.fb')?.remove();
 const unknown=[];
 const html=unknown.length?`<div class="fb ask"><p>แตะครั้งเดียวว่ารหัสประเภทอ้อยไหนคือสดหรือไฟไหม้</p>${unknown.map(c=>`<div><span>รหัส <b>${h(c)}</b> · ${f(by[c]/tot*100)}% (${f(by[c])} ตัน)</span><button data-c="${h(c)}" data-v="0">อ้อยสด</button><button data-c="${h(c)}" data-v="1">ไฟไหม้</button></div>`).join('')}</div>`
 :`<div class="fb">${[['อ้อยสด',0,'#16a34a'],['อ้อยไฟไหม้',1,'#b45309']].map(([t,i,c])=>`<button style="--k:${c}" data-m="${t}"><span>${t}</span><b>${tot?f(all[i]/tot*100):'–'}<small>%</small></b><em>${f(all[i])} ตันสะสม</em><em>วันนี้ ${now?f(now[i]):'–'} ตัน</em><i><u style="width:${tot?all[i]/tot*100:0}%"></u></i></button>`).join('')}<a href="#" data-reset>⇄ สลับสด/ไฟไหม้</a></div>`;
 b.querySelector('.mn')?.insertAdjacentHTML('afterend',html)}catch(e){console.warn(e)}}
home.addEventListener('click',e=>{const t=e.target.closest('[data-reset]');if(!t)return;e.preventDefault();try{localStorage.setItem('ktis_swap',swapped()?0:1)}catch(x){}caneCards(t.closest('.blk'))});
const enhance=()=>home.querySelectorAll('.blk:not([data-x])').forEach(b=>{b.dataset.x=1;if(b.querySelector('i.i_cane'))caneCards(b)});
new MutationObserver(enhance).observe(home,{childList:true,subtree:true});
/* ป๊อปอัพกราฟรายวัน */
const dlg=document.createElement('dialog');dlg.id='pg';document.body.append(dlg);let ch,turn=0;
async function open(id,want,color){const m=MODS.find(x=>x.id===id),sb=client(id);if(!m||!sb)return;const me=++turn;
 dlg.style.setProperty('--c',color||'#f15a1c');dlg.innerHTML=`<header><b>${h(m.name)}</b><button data-close>✕</button></header><div class="sk"></div>`;if(!dlg.open)dlg.showModal();
 try{const to=end(),r=await cache(id+to,()=>m.report(sb,iso(Date.parse(to)-29*864e5),to));
  const sh=r.sheets.find(s=>s.name==='รายวัน'&&/^\d{4}-/.test(s.rows[0]?.[0])),series=[];
  if(sh)sh.head.forEach((t,i)=>{if(i&&sh.rows.some(x=>typeof x[i]==='number'))series.push([t,sh.rows.map(x=>[x[0],typeof x[i]==='number'?x[i]:null])])});
  if(!series.length)series.push([r.chart.label,r.chart.x.map((x,i)=>[x,r.chart.y[i]===''?null:r.chart.y[i]])]);
  if(id==='cane'){const d=await mix(),ks=Object.keys(d).sort().slice(-30);series.unshift(['อ้อยสด (ตัน)',ks.map(k=>[k,split(d[k])[0]])],['อ้อยไฟไหม้ (ตัน)',ks.map(k=>[k,split(d[k])[1]])])}
  if(me!==turn||!dlg.open)return;
  const key=want?.replace(/ *(เฉลี่ย|สะสม|ประจำวัน|\(.*\))/g,'').trim();let cur=Math.max(0,series.findIndex(s=>key&&s[0].includes(key)));
  dlg.querySelector('.sk').outerHTML=`<nav>${series.map((s,i)=>`<button data-s="${i}">${h(s[0])}</button>`).join('')}</nav><div class="st"></div><div class="cv"></div><footer><button data-play>▶ เล่นอีกครั้ง</button><a href="#${id}" data-close>เปิดเมนูนี้ →</a></footer>`;
  const draw=()=>{const[t,p]=series[cur],v=p.map(q=>q[1]).filter(x=>x!=null);
   dlg.querySelectorAll('[data-s]').forEach((b,i)=>b.classList.toggle('on',i===cur));
   dlg.querySelector('.st').innerHTML=[['ล่าสุด',v.at(-1)],['เฉลี่ย',v.length?v.reduce((a,b)=>a+b,0)/v.length:null],['สูงสุด',v.length?Math.max(...v):null],['ต่ำสุด',v.length?Math.min(...v):null]].map(([a,b])=>`<div><small>${a}</small><b>${f(b)}</b></div>`).join('');
   ktisLine(dlg.querySelector('.cv'),p.map(q=>new Date(q[0]).toLocaleDateString('th-TH',{day:'numeric',month:'short'})),p.map(q=>q[1]),getComputedStyle(dlg).getPropertyValue('--c').trim())};
  dlg.onclick=e=>{const s=e.target.closest('[data-s]');if(s){cur=+s.dataset.s;draw()}else if(e.target.closest('[data-play]'))draw();else if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()};draw();
 }catch(e){const k=dlg.querySelector('.sk');if(k){k.className='';k.textContent='โหลดไม่สำเร็จ: '+e.message}}}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
document.addEventListener('click',e=>{const t=e.target.closest('#home .blk .mn,#home .blk .cells a,#home .blk .fb:not(.ask) button');if(!t||t.hasAttribute('data-lim'))return;e.preventDefault();e.stopPropagation();
 const b=t.closest('.blk'),id=b.querySelector('header i')?.className.match(/i_(\w+)/)?.[1];open(id,t.dataset.m||t.querySelector('span')?.textContent,b.style.getPropertyValue('--c').trim())},true);
/* ตัวโหลด: ลูกหีบหมุน */
const gear=`<svg class="kl" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#f15a1c" stroke-width="7" stroke-linecap="round" stroke-dasharray="90 174"><animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="1s" repeatCount="indefinite"/></circle><circle cx="50" cy="50" r="29" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-dasharray="60 122"><animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="1s" repeatCount="indefinite"/></circle><circle cx="50" cy="50" r="9" fill="#1456b8"><animate attributeName="r" values="6;13;6" dur="1s" repeatCount="indefinite"/></circle></svg><b>กำลังโหลดข้อมูล</b>`;
document.querySelectorAll('.ld>div,#ld').forEach(x=>x.innerHTML=gear);
/* พักอนิเมชันเมื่อมองไม่เห็น */
const cr=document.getElementById('cr');if(cr)new IntersectionObserver(e=>cr.classList.toggle('idle',!e.at(-1).isIntersecting)).observe(cr);
document.head.insertAdjacentHTML('beforeend',`<style>
#cr.idle *{animation-play-state:paused!important}#prb,[data-pr]{display:none!important}
.ld{backdrop-filter:none!important}.sp3{position:relative;width:84px;height:84px;margin:0 auto 10px}.sp3 i{position:absolute;inset:0;border-radius:50%;border:5px solid transparent;border-top-color:#f15a1c;border-right-color:#f15a1c55;animation:spn .9s linear infinite}.sp3 i+i{inset:11px;border-top-color:#16a34a;border-right-color:#16a34a55;animation-direction:reverse;animation-duration:1.3s}.sp3 svg{position:absolute;inset:25px;width:34px;height:34px;fill:none;stroke:#16a34a;stroke-width:1.8}@keyframes spn{to{transform:rotate(360deg)}}
#home .blk{overflow:hidden;background:var(--card,#fff);border:1px solid var(--bd);box-shadow:0 4px 16px #0e1b3d12}#home .blk:hover{transform:translateY(-2px)}
#home .blk header{background:var(--card,#fff)!important;color:var(--tx,#172033);border-bottom:1px solid var(--bd);min-height:0;padding:10px 14px}#home .blk header :is(h2,small){color:inherit;text-shadow:none}
#home .blk header i.ic{background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c)}
#home .blk .mn{display:block;margin:12px;padding:12px 16px;border-radius:14px;color:#fff;text-decoration:none;background:linear-gradient(120deg,var(--c),color-mix(in srgb,var(--c) 68%,#000));cursor:pointer}#home .blk .mn :is(span,strong){color:#fff}
#home .blk .cells{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;padding:0 12px 12px}
#home .blk :is(.cells a,.fb button){display:block;text-align:left;font:inherit;text-decoration:none;color:var(--tx,#172033);border:1px solid var(--bd);border-top:3px solid var(--c);border-radius:12px;padding:8px 10px;background:linear-gradient(170deg,color-mix(in srgb,var(--c) 7%,transparent),transparent);transition:transform .15s}
#home .blk :is(.cells a,.fb button):active{transform:scale(.97)}
.fb{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 12px 8px}#home .blk .fb button{--c:var(--k)}.fb b{display:block;font-size:24px;color:var(--k)}.fb small{font-size:12px}.fb em{display:block;font-style:normal;font-size:11px;color:var(--mu)}.fb i{display:block;height:5px;border-radius:9px;background:var(--bd);margin-top:6px}.fb u{display:block;height:100%;border-radius:9px;background:var(--k)}
#pg{width:min(760px,94vw);max-height:90dvh;padding:0;border:0;border-radius:18px;background:var(--card,#fff);color:var(--tx,#172033)}#pg[open]{animation:pop .22s ease-out}#pg::backdrop{background:#0b122099}@keyframes pop{from{opacity:0;transform:translateY(14px) scale(.97)}}
#pg header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:var(--c);color:#fff}#pg nav{display:flex;gap:6px;overflow-x:auto;padding:10px 14px}#pg nav button{white-space:nowrap;border-radius:99px;font-size:12px}#pg nav button.on{background:var(--c);color:#fff}
#pg .st{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:0 14px}#pg .st small{display:block;color:var(--mu);font-size:11px}#pg .cv{height:min(340px,45dvh);padding:10px 14px}#pg footer{display:flex;justify-content:space-between;align-items:center;padding:0 14px 14px}#pg footer a{color:var(--c)}#pg .sk{height:300px;margin:16px;border-radius:12px;background:var(--bd);animation:sk 1s ease-in-out infinite alternate}@keyframes sk{to{opacity:.4}}

/* ========================================
   KTIS Modern UI – โทนเดิม + ทันสมัยขึ้น
   ======================================== */

:root {
  /* สีหลัก (โทนเดิม) */
  --primary: #f15a1c;
  --primary-soft: #f15a1c22;
  --primary-hover: #d94e15;
  
  --ok: #16a34a;
  --late: #e8a20c;
  --none: #9aa3b2;
  --danger: #c4161c;
  
  /* พื้นหลัง / ข้อความ (โหมดสว่าง) */
  --bg: #f4f6f9;
  --card: #ffffff;
  --tx: #172033;
  --mu: #667085;
  --bd: #e2e8f0;
  
  /* ขนาด */
  --radius: 14px;
  --radius-sm: 10px;
  --radius-full: 999px;
  --shadow: 0 4px 20px rgba(14, 27, 61, 0.06);
  --shadow-hover: 0 8px 28px rgba(14, 27, 61, 0.1);
  --transition: 0.22s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ---------- โหมดมืด ---------- */
body.dark {
  --bg: #0f1318;
  --card: #1a1f27;
  --tx: #e8ebf1;
  --mu: #9aa4b5;
  --bd: #2d3440;
  --shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  --shadow-hover: 0 8px 28px rgba(0, 0, 0, 0.35);
  background: var(--bg);
  color: var(--tx);
  color-scheme: dark;
}

body.dark :is(aside, main > header, #tabs, #pm, #home .box, #home .blk, #cr .p, #old, input, select, .jump button, #pg) {
  background: var(--card);
  color: var(--tx);
  border-color: var(--bd);
}

body.dark :is(.blk .cells > *, .kpi div, .top3, th, nav a:hover) {
  background: #232a35;
  color: var(--tx);
}

body.dark #cr .nm { fill: #e8ebf1; }
body.dark #cr .vl { fill: #cbd5e1; }

/* ---------- พื้นฐาน ---------- */
* {
  box-sizing: border-box;
}

body {
  background: var(--bg);
  color: var(--tx);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Thai", sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

/* ---------- ไอคอน ---------- */
.ki,
aside nav a svg,
#tabs svg,
.blk header i svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ki {
  width: 20px;
  height: 20px;
  flex: none;
  color: var(--primary);
}

aside nav a:not(.on) svg {
  color: #596275;
}

body aside nav a[href="#loss"] svg,
#tabs a[href="#loss"] svg {
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  background: none;
  box-shadow: none;
  stroke: currentColor;
}

.blk header i.ic {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: color-mix(in srgb, var(--c, var(--primary)) 14%, transparent);
  color: var(--c, var(--primary));
  font-size: 0;
  flex: none;
  transition: var(--transition);
}

.blk header i svg {
  width: 22px;
  height: 22px;
}

/* ---------- ห้องควบคุม (#cr) ---------- */
#cr {
  display: grid;
  gap: 14px;
  margin-bottom: 16px;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
}

#cr > *,
#cr .two > * {
  min-width: 0;
}

#cr .p {
  background: var(--card);
  border: 1px solid var(--bd);
  border-radius: var(--radius);
  padding: 16px 18px;
  box-shadow: var(--shadow);
  transition: box-shadow var(--transition), border-color var(--transition);
}

#cr .p:hover {
  box-shadow: var(--shadow-hover);
}

#cr h3 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

#cr h3 small {
  font-weight: 400;
  color: var(--mu);
  font-size: 12px;
}

#cr .kp {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}

#cr .k {
  text-align: left;
  font: inherit;
  cursor: pointer;
  border: 1px solid var(--bd);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
  background: var(--card);
  transition: var(--transition);
}

#cr .k:hover {
  border-color: color-mix(in srgb, var(--primary) 40%, var(--bd));
}

#cr .k.on {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

#cr .k span {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  color: var(--mu);
}

#cr .k b {
  display: block;
  font-size: 22px;
  font-weight: 700;
  margin-top: 2px;
  letter-spacing: -0.02em;
}

#cr .k em {
  font-style: normal;
  font-size: 12px;
}

#cr .up { color: var(--ok); }
#cr .dn { color: var(--danger); }

#cr svg.sp {
  width: 100%;
  height: 30px;
}

#cr polyline {
  fill: none;
  stroke: var(--primary);
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
}

#cr .two {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  gap: 14px;
}

/* ผังโรงงาน */
#cr .ph {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: url(ktis3_bg.jpg) center / cover;
  display: block;
  padding: 0;
}

#cr .ph > svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

#cr .fl {
  fill: none;
  stroke: var(--primary);
  stroke-width: 3;
  stroke-dasharray: 8 10;
  vector-effect: non-scaling-stroke;
  animation: cr-fl 1s linear infinite;
}

#cr .tg {
  position: absolute;
  transform: translate(-50%, -50%);
  background: color-mix(in srgb, var(--card) 94%, transparent);
  backdrop-filter: blur(8px);
  border-radius: 10px;
  padding: 5px 10px;
  font-size: 11px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  text-decoration: none;
  color: var(--tx);
  white-space: nowrap;
  border: 1px solid var(--bd);
  transition: var(--transition);
}

#cr .tg:hover {
  border-color: var(--primary);
  transform: translate(-50%, -50%) scale(1.03);
}

#cr .tg b {
  display: block;
  font-size: 14px;
}

#cr i.d {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 5px;
  background: var(--none);
}

#cr i.ok {
  background: var(--ok);
  animation: cr-bk 1.4s infinite;
}

#cr i.late {
  background: var(--late);
}

#cr .big {
  height: 220px;
  width: 100%;
}

#cr .ax {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--mu);
}

#cr table {
  width: 100%;
  font-size: 12px;
  border-collapse: collapse;
}

#cr td,
#cr th {
  padding: 6px 8px;
  position: static;
}

#cr .dnw {
  display: flex;
  gap: 18px;
  align-items: center;
  justify-content: center;
}

#cr .dnt {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

#cr .dnt b {
  width: 94px;
  height: 94px;
  border-radius: 50%;
  background: var(--card);
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
}

#cr .tk {
  overflow: hidden;
  white-space: nowrap;
  padding: 8px 0;
}

#cr .tk div {
  display: inline-block;
  animation: cr-tk 40s linear infinite;
}

#cr .tk span {
  margin: 0 18px;
  font-size: 13px;
}

#cr .mm {
  overflow-x: auto;
  touch-action: pan-x pan-y;
}

#cr .mm > svg {
  display: block;
  width: 100%;
  min-width: 760px;
}

#cr .nm {
  font-size: 15px;
  font-weight: 600;
  fill: var(--tx);
  text-anchor: middle;
}

#cr .vl {
  font-size: 13px;
  font-weight: 600;
  text-anchor: middle;
  fill: var(--tx);
}

#cr .pp {
  fill: none;
  stroke-linejoin: round;
}

#cr .ev {
  border-top: 1px solid var(--bd);
  padding: 8px 0;
  font-size: 13px;
}

#cr .ev span {
  display: block;
  color: var(--mu);
  font-size: 12px;
  margin-top: 2px;
}

#cr .mk {
  display: block;
  width: 100%;
  height: auto;
}

#cr .cp {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  margin-bottom: 12px;
  touch-action: pan-x pan-y;
  padding-bottom: 2px;
}

#cr .cp button {
  white-space: nowrap;
  border-radius: var(--radius-full);
  font-size: 12px;
  padding: 6px 14px;
  border: 1px solid var(--bd);
  background: var(--card);
  color: var(--tx);
  cursor: pointer;
  transition: var(--transition);
}

#cr .cp button:hover {
  border-color: var(--primary);
}

#cr .cp button.on {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

#fs {
  font-size: 12px;
  padding: 5px 12px;
  border-radius: var(--radius-full);
  border: 1px solid var(--bd);
  background: var(--card);
  cursor: pointer;
  transition: var(--transition);
}

#fs:hover {
  border-color: var(--primary);
  color: var(--primary);
}

#mim.full {
  position: fixed;
  inset: 0;
  z-index: 50;
  overflow: auto;
  border-radius: 0;
  background: var(--card);
  padding: 20px;
}

#mim.full .mk {
  max-height: 88vh;
}

/* Animation */
@keyframes cr-fl { to { stroke-dashoffset: -18; } }
@keyframes cr-bk { 50% { box-shadow: 0 0 0 5px #16a34a33; } }
@keyframes cr-tk { to { transform: translateX(-50%); } }
@keyframes cr-rt { to { transform: rotate(360deg); } }
@keyframes cr-lv { from { transform: scaleY(0.45); } }
@keyframes cr-op { to { opacity: 0.3; } }

#cr .fl2 {
  stroke-dasharray: 8 10;
  animation: cr-fl 0.8s linear infinite;
}

#cr .rt {
  transform-box: fill-box;
  transform-origin: center;
  animation: cr-rt 3s linear infinite;
}

#cr .lv {
  transform-box: fill-box;
  transform-origin: bottom;
  animation: cr-lv 3s ease-in-out infinite alternate;
}

#cr .bk {
  animation: cr-op 1s infinite alternate;
}

/* ---------- กราฟแนวโน้ม (#gr) ---------- */
#gr {
  min-width: 0;
  margin-bottom: 16px;
}

#gr:empty {
  display: none;
}

#gr .p {
  background: var(--card);
  border: 1px solid var(--bd);
  border-radius: var(--radius);
  padding: 16px 18px;
  box-shadow: var(--shadow);
}

#gr h3 {
  margin: 0 0 10px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
}

#gr h3 small {
  font-weight: 400;
  color: var(--mu);
}

#gr .cp,
#gr .rg {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  margin-bottom: 12px;
  touch-action: pan-x pan-y;
}

#gr button {
  white-space: nowrap;
  border-radius: var(--radius-full);
  font-size: 12px;
  padding: 6px 14px;
  border: 1px solid var(--bd);
  background: var(--card);
  color: var(--tx);
  cursor: pointer;
  transition: var(--transition);
}

#gr button:hover {
  border-color: var(--primary);
}

#gr button.on {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

#gr .st {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}

#gr .st div {
  border-left: 3px solid var(--primary);
  padding: 4px 10px;
  background: color-mix(in srgb, var(--primary) 4%, transparent);
  border-radius: 0 8px 8px 0;
}

#gr .st small {
  display: block;
  color: var(--mu);
  font-size: 11px;
}

#gr .st b {
  font-size: 16px;
  font-weight: 700;
}

#gr .cv {
  height: 320px;
  position: relative;
}

/* ---------- การ์ดข้อมูลหลัก (.blk) ---------- */
#home .blk {
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--bd);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: transform var(--transition), box-shadow var(--transition);
}

#home .blk:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}

#home .blk header {
  background: var(--card) !important;
  color: var(--tx);
  border-bottom: 1px solid var(--bd);
  min-height: 0;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

#home .blk header :is(h2, small) {
  color: inherit;
  text-shadow: none;
}

#home .blk .mn {
  display: block;
  margin: 14px;
  padding: 14px 18px;
  border-radius: 12px;
  color: #fff;
  text-decoration: none;
  background: linear-gradient(120deg, var(--c, var(--primary)), color-mix(in srgb, var(--c, var(--primary)) 70%, #000));
  cursor: pointer;
  transition: var(--transition);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--c, var(--primary)) 30%, transparent);
}

#home .blk .mn:hover {
  filter: brightness(1.05);
  transform: translateY(-1px);
}

#home .blk .mn :is(span, strong) {
  color: #fff;
}

#home .blk .cells {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 10px;
  padding: 0 14px 14px;
}

#home .blk :is(.cells a, .fb button) {
  display: block;
  text-align: left;
  font: inherit;
  text-decoration: none;
  color: var(--tx);
  border: 1px solid var(--bd);
  border-top: 3px solid var(--c, var(--primary));
  border-radius: 12px;
  padding: 10px 12px;
  background: linear-gradient(170deg, color-mix(in srgb, var(--c, var(--primary)) 7%, transparent), transparent);
  transition: transform 0.15s, border-color var(--transition);
}

#home .blk :is(.cells a, .fb button):hover {
  border-color: color-mix(in srgb, var(--c, var(--primary)) 50%, var(--bd));
}

#home .blk :is(.cells a, .fb button):active {
  transform: scale(0.97);
}

/* อ้อยสด / ไฟไหม้ */
.fb {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 0 14px 10px;
}

#home .blk .fb button {
  --c: var(--k);
}

.fb b {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: var(--k);
  letter-spacing: -0.02em;
}

.fb small {
  font-size: 12px;
}

.fb em {
  display: block;
  font-style: normal;
  font-size: 11px;
  color: var(--mu);
  margin-top: 2px;
}

.fb i {
  display: block;
  height: 5px;
  border-radius: 99px;
  background: var(--bd);
  margin-top: 8px;
  overflow: hidden;
}

.fb u {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: var(--k);
  transition: width 0.4s ease;
}

.fb.ask {
  display: block;
  padding: 0 14px 12px;
}

.fb.ask p {
  margin: 0 0 8px;
  font-size: 12px;
  color: var(--mu);
}

.fb.ask > div {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin-bottom: 8px;
  font-size: 13px;
}

.fb.ask span {
  flex: 1 1 100%;
}

.fb [data-reset] {
  grid-column: 1 / -1;
  font-size: 11px;
  text-align: right;
  color: var(--mu);
  text-decoration: none;
}

/* ---------- ป๊อปอัพกราฟ (#pg) ---------- */
#pg {
  width: min(760px, 94vw);
  max-height: 90dvh;
  padding: 0;
  border: 0;
  border-radius: 18px;
  background: var(--card);
  color: var(--tx);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
}

#pg[open] {
  animation: pop 0.22s ease-out;
}

#pg::backdrop {
  background: rgba(11, 18, 32, 0.55);
  backdrop-filter: blur(4px);
}

@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.97);
  }
}

#pg header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: var(--c, var(--primary));
  color: #fff;
  border-radius: 18px 18px 0 0;
}

#pg nav {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding: 12px 16px;
}

#pg nav button {
  white-space: nowrap;
  border-radius: var(--radius-full);
  font-size: 12px;
  padding: 6px 14px;
  border: 1px solid var(--bd);
  background: var(--card);
  cursor: pointer;
  transition: var(--transition);
}

#pg nav button.on {
  background: var(--c, var(--primary));
  color: #fff;
  border-color: transparent;
}

#pg .st {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 0 16px;
}

#pg .st small {
  display: block;
  color: var(--mu);
  font-size: 11px;
}

#pg .st b {
  font-size: 16px;
  font-weight: 700;
}

#pg .cv {
  height: min(340px, 45dvh);
  padding: 12px 16px;
}

#pg footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px 16px;
}

#pg footer a {
  color: var(--c, var(--primary));
  text-decoration: none;
  font-weight: 500;
}

#pg .sk {
  height: 300px;
  margin: 16px;
  border-radius: 12px;
  background: var(--bd);
  animation: sk 1s ease-in-out infinite alternate;
}

@keyframes sk {
  to { opacity: 0.4; }
}

/* ---------- เมนู + วันที่ + โหมด ---------- */
#dt {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 14px;
  font-size: 13px;
}

#dt input {
  width: auto;
  min-height: 42px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--bd);
  padding: 0 12px;
  background: var(--card);
  color: var(--tx);
}

#dt button {
  min-height: 42px;
  padding: 0 16px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--bd);
  background: var(--card);
  color: var(--tx);
  cursor: pointer;
  transition: var(--transition);
}

#dt button:hover {
  border-color: var(--primary);
  color: var(--primary);
}

#fold {
  margin-left: auto;
}

#pm {
  position: fixed;
  left: 10px;
  top: calc(62px + env(safe-area-inset-top));
  z-index: 45;
  width: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 10px;
  background: var(--card);
  border: 1px solid var(--bd);
  border-radius: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.18);
  max-height: calc(100dvh - 150px);
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
}

#pm[hidden] {
  display: none;
}

#pm a,
#pm button {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 6px 12px;
  border: 1px solid var(--bd);
  border-radius: 12px;
  text-decoration: none;
  color: var(--tx);
  font-size: 13px;
  background: var(--card);
  cursor: pointer;
  transition: var(--transition);
}

#pm a.on {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

#pm a svg {
  width: 20px;
  height: 20px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
}

#pls {
  touch-action: manipulation;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  font-size: 22px;
  padding: 0;
  background: var(--card);
  border: 1px solid var(--bd);
  cursor: pointer;
  transition: var(--transition);
}

#pls:hover {
  border-color: var(--primary);
  color: var(--primary);
}

/* ---------- ตัวโหลด ---------- */
.ld {
  backdrop-filter: none !important;
}

.sp3 {
  position: relative;
  width: 84px;
  height: 84px;
  margin: 0 auto 12px;
}

.sp3 i {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 5px solid transparent;
  border-top-color: var(--primary);
  border-right-color: color-mix(in srgb, var(--primary) 35%, transparent);
  animation: spn 0.9s linear infinite;
}

.sp3 i + i {
  inset: 11px;
  border-top-color: var(--ok);
  border-right-color: color-mix(in srgb, var(--ok) 35%, transparent);
  animation-direction: reverse;
  animation-duration: 1.3s;
}

@keyframes spn {
  to { transform: rotate(360deg); }
}

/* ---------- โหมดลื่น ---------- */
body.lite * {
  animation: none !important;
  transition: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  filter: none !important;
}

body.lite .ld .kl,
body.lite #ld .kl {
  display: block !important;
  width: 90px !important;
  height: 90px !important;
  margin: 0 auto 12px !important;
}

#cr.idle * {
  animation-play-state: paused !important;
}

/* ---------- Layout Desktop ---------- */
@media (min-width: 1101px) {
  #home:not([style*="none"]):not(.off) {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: auto auto 1fr auto;
    gap: 0 16px;
    align-content: start;
  }

  #home > #dt { grid-area: 1 / 1 / 2 / 3; }
  #home > #dash { grid-area: 2 / 1 / 4 / 2; }
  #home > #cr { grid-area: 2 / 2 / 3 / 3; animation: in 0.35s; }
  #home > #gr { grid-area: 3 / 2 / 4 / 3; align-self: start; }
  #home > #old { grid-area: 4 / 1 / 5 / 3; }

  body.nocr #home > #gr { grid-area: 2 / 1 / 3 / 3; }
  body.nocr #home > #dash { grid-area: 3 / 1 / 4 / 3; }
  body.nocr #home #dash .blks {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  #home #dash .blks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  #cr .two {
    grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  }
}

@keyframes in {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
}

/* ---------- มือถือ ---------- */
@media screen and (max-width: 760px) {
  #cr .kp {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  #cr .k b {
    font-size: 18px;
  }

  #cr .ph {
    aspect-ratio: auto;
    background: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  #cr .ph::before {
    content: '';
    grid-column: 1 / -1;
    aspect-ratio: 1672 / 941;
    background: url(ktis3_bg.jpg) center / cover;
    border-radius: var(--radius-sm);
  }

  #cr .ph > svg {
    display: none;
  }

  #cr .tg {
    position: static;
    transform: none;
    box-shadow: none;
    border: 1px solid var(--bd);
    white-space: normal;
  }

  main > header {
    justify-content: flex-end;
    gap: 10px;
  }

  main > header > *:not(#pls):not(#user) {
    display: none !important;
  }

  #pls {
    display: block;
    order: 2;
  }

  main > header > #user {
    margin: 0;
    border: 0;
    padding: 0;
    order: 3;
  }

  #user > div:nth-child(2),
  #user > #lo {
    display: none;
  }

  #tabs {
    overflow-x: auto;
    touch-action: pan-x;
  }

  #tabs a {
    flex: 1 0 62px;
  }

  #home:not([style*="none"]):not(.off) {
    display: flex !important;
    flex-direction: column;
  }

  #home > #dash,
  #home #dash .blks {
    display: contents;
  }

  #home > *,
  #home .blk {
    flex-shrink: 0;
  }

  #home > #dt { order: 0; }
  #home #dash .blks > .blk:has(i.i_cane) { order: 1; }
  #home > #cr { order: 2; }
  #home > #gr { order: 3; }
  #dash > *,
  #home #dash .blks > .blk { order: 4; }
  #home > #old { order: 5; }

  #gr .cv {
    height: 260px;
  }
}

@media print {
  #cr,
  #gr {
    display: none;
  }
}
</style>`);
enhance();
})();

/* โหมดลื่น: ปรับตามสเปกเครื่อง */
(()=>{
const dt=document.getElementById('dt');if(!dt)return;
const weak=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4;
let v;try{v=localStorage.getItem('ktis_lite')}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<style>body.lite *{animation:none!important;transition:none!important;box-shadow:none!important;backdrop-filter:none!important;filter:none!important}
.ld .kl,#ld .kl{display:block!important;width:90px!important;height:90px!important;margin:0 auto 12px!important}#cr .rn{font-size:15px;font-weight:600;fill:var(--tx,#172033)}#cr .rt2{font-size:14px;fill:var(--mu,#667085)}
.fb.ask{display:block}.fb.ask p{margin:0 0 6px;font-size:12px}.fb.ask>div{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px;font-size:13px}.fb.ask span{flex:1 1 100%}.fb [data-reset]{grid-column:1/-1;font-size:11px;text-align:right;color:var(--mu)}</style>`);
const btn=document.createElement('button');dt.append(btn);let on=v==null?weak:v==='1';
const svgs=()=>document.querySelectorAll('#cr svg').forEach(s=>{if(on){s.setCurrentTime(2);s.pauseAnimations()}else s.unpauseAnimations()});
const set=()=>{document.body.classList.toggle('lite',on);btn.textContent=on?'⚡ โหมดลื่น: เปิด':'⚡ โหมดลื่น: ปิด';svgs()};
btn.onclick=()=>{on=!on;try{localStorage.setItem('ktis_lite',on?1:0)}catch(e){}set()};
const cr=document.getElementById('cr');if(cr)new MutationObserver(svgs).observe(cr,{childList:true});set();
})();
