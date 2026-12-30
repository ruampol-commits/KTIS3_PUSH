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
@media print{#cr{display:none}}</style>`);

head.insertAdjacentHTML('beforeend','<button id="pls" aria-label="เมนูเพิ่มเติม">＋</button>');
document.addEventListener('click',e=>{if(e.target.closest('#pls'))head.classList.toggle('open');else head.classList.remove('open')},true);
const el=document.createElement('div');el.id='cr';home.prepend(el);

const line=(y,cls,H)=>{const v=y.filter(n=>n!=null);if(v.length<2)return`<svg class="${cls}"></svg>`;const a=Math.min(...v),b=Math.max(...v);
 return`<svg class="${cls}" viewBox="0 0 300 ${H}" preserveAspectRatio="none"><polyline points="${v.map((n,i)=>`${i*300/(v.length-1)},${H-4-(n-a)/(b-a||1)*(H-8)}`).join(' ')}"/></svg>`};
const delta=d=>d.pct==null?'':`<em class="${d.pct<0?'dn':'up'}">${d.pct<0?'▼':'▲'} ${f(Math.abs(d.pct))}%</em>`;
function trend(){const d=data[pick],box=el.querySelector('#tr');if(!d||!box)return;
 box.innerHTML=`<h3>${h(d.name)}<small>${h(d.label)} · 14 วัน</small></h3>${line(d.y,'big',220)}<div class="ax"><span>${h(d.x[0])}</span><span>ต่ำสุด ${f(d.min)} · สูงสุด ${f(d.max)}</span><span>${h(d.x.at(-1))}</span></div>`;
 el.querySelectorAll('.k').forEach((k,i)=>k.classList.toggle('on',i===pick))}
function draw(at){
 if(!data.length){el.innerHTML='<div class="p">เข้าสู่ระบบด้านล่างเพื่อแสดงห้องควบคุม</div>';return}
 const c=['ok','late','none'].map(s=>data.filter(d=>d.st===s).length),n=data.length,a=c[0]/n*360,b=a+c[1]/n*360;
 const tick=data.map(d=>`<span>${h(d.name)} <b>${f(d.v)}</b> ${delta(d)}</span>`).join('');
 el.innerHTML=`<div class="p tk"><div>${tick}${tick}</div></div>
 <div class="kp">${data.map((d,i)=>`<button class="p k" data-i="${i}"><span>${icon(d.id)}${h(d.name)}</span><b>${f(d.v)}</b><span>${h(d.label)} ${delta(d)}</span>${line(d.y,'sp',30)}</button>`).join('')}</div>
 <div class="two"><div class="p"><h3>ผังการผลิต<small>อัปเดต ${at}</small></h3><div class="ph"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="fl" d="${FLOW}"/></svg>${data.filter(d=>POS[d.id]).map(d=>`<a class="tg" href="#${d.id}" style="left:${POS[d.id][0]}%;top:${POS[d.id][1]}%"><i class="d ${d.st}"></i>${h(d.name)}<b>${f(d.v)}</b></a>`).join('')}</div></div>
 <div class="p" id="tr"></div></div>
 <div class="two"><div class="p"><h3>สถานะข้อมูลแต่ละระบบ</h3><table><thead><tr><th>ระบบ</th><th>สถานะ</th><th>ข้อมูลล่าสุด</th><th>ค่าล่าสุด</th></tr></thead><tbody>${data.map(d=>`<tr><td>${h(d.name)}</td><td><i class="d ${d.st}"></i>${d.err?'โหลดไม่สำเร็จ':{ok:'เป็นปัจจุบัน',late:'ล่าช้า',none:'ไม่มีข้อมูล'}[d.st]}</td><td>${h(d.date||'–')}</td><td>${f(d.v)}</td></tr>`).join('')}</tbody></table></div>
 <div class="p"><h3>ความครบของข้อมูล</h3><div class="dnw"><div class="dnt" style="background:conic-gradient(#16a34a 0 ${a}deg,#e8a20c 0 ${b}deg,#c9ced8 0)"><b>${c[0]}/${n}</b></div><div>${['เป็นปัจจุบัน','ล่าช้า','ไม่มีข้อมูล'].map((t,i)=>`<div><i class="d ${['ok','late',''][i]}"></i>${t} ${c[i]}</div>`).join('')}</div></div></div></div>`;
 pick=Math.min(pick,n-1);trend()}
async function load(){
 if(busy||document.hidden||!home.offsetParent)return;busy=true;
 const to=iso(Date.now()-864e5),from=iso(Date.now()-14*864e5);
 data=await Promise.all(MODS.filter(m=>S[m.id]?.user&&m.report).map(async m=>{const o={id:m.id,name:m.name,label:'',x:[],y:[],st:'none'};
  try{const{chart:c}=await m.report(S[m.id].sb,from,to);o.label=c.label;
   const p=c.x.map((x,i)=>[x,c.y[i]===''||c.y[i]==null?null:+c.y[i]]).filter(p=>p[1]!=null);
   if(p.length){o.x=p.map(q=>q[0]);o.y=p.map(q=>q[1]);o.v=o.y.at(-1);o.date=o.x.at(-1);o.min=Math.min(...o.y);o.max=Math.max(...o.y);o.st=o.date>=to?'ok':'late';const prev=o.y.at(-2);if(prev)o.pct=(o.v-prev)/Math.abs(prev)*100}
  }catch(e){o.err=true}return o}));
 draw(new Date().toLocaleTimeString('th-TH'));busy=false}
el.addEventListener('click',e=>{const k=e.target.closest('.k');if(k){pick=+k.dataset.i;pinned=true;trend()}});
setInterval(()=>{if(!pinned&&data.length&&!document.hidden&&home.offsetParent){pick=(pick+1)%data.length;trend()}},7000);
setInterval(load,120000);
/* โหลดใหม่เมื่อสถานะล็อกอินหรือเมนูเปลี่ยน */
const check=()=>{const k=MODS.filter(m=>S[m.id]?.user).map(m=>m.id).join();if(k!==key&&!busy&&home.offsetParent){key=k;load()}};
setInterval(check,1500);
const icons=()=>home.querySelectorAll('.blk header i.ic:not([data-k])').forEach(i=>{const id=i.className.match(/i_(\w+)/)?.[1];i.dataset.k=1;if(IC[id])i.innerHTML=`<svg viewBox="0 0 24 24">${IC[id]}</svg>`});
new MutationObserver(()=>{if(el.parentNode!==home||home.firstChild!==el)home.prepend(el);icons()}).observe(home,{childList:true,subtree:true});
draw();
})();
