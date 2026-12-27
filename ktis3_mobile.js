/* KTIS 3 PUSH : ชุดปรับหน้าจอมือถือ (ใส่เป็นสคริปต์ตัวสุดท้ายก่อน </body>) */
(()=>{
const q=s=>document.querySelector(s),mq=matchMedia('(max-width:760px)'),VP='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
q('meta[name=viewport]').content=VP;

/* สไตล์ */
document.head.insertAdjacentHTML('beforeend',`<style>
#tabs{display:none}
#ld{position:absolute;inset:0;z-index:5;display:none;place-content:center;justify-items:center;gap:10px;background:#f4f6f1}
#ld.on{display:grid}#ld svg{width:min(88vw,360px)}#ld b{color:#235c35}
.bar2{width:200px;height:12px;border-radius:9px;background:#dfe6d3;overflow:hidden}
.bar2 i{display:block;height:100%;width:200%;background:repeating-linear-gradient(90deg,#6c9a2b 0 22px,#3f641b 22px 25px);animation:slide 1s linear infinite}
@keyframes slide{from{transform:translateX(-25px)}to{transform:none}}
.cane{animation:cane .7s linear infinite}@keyframes cane{to{transform:translateX(-22px)}}
.trk{stroke-dasharray:6 5;animation:trk .5s linear infinite}@keyframes trk{to{stroke-dashoffset:11}}
.hv{animation:hv .35s ease-in-out infinite alternate}@keyframes hv{to{transform:translateY(1.5px)}}
.bl{opacity:0;animation:bl .9s linear infinite}@keyframes bl{0%{opacity:1;transform:translate(0,0)}50%{opacity:1;transform:translate(-18px,-6px) rotate(120deg)}100%{opacity:1;transform:translate(-30px,52px) rotate(300deg)}}
.hi{display:inline-block;width:1.4em;height:1.4em;vertical-align:-.3em}.hi svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}
#pop{position:fixed;inset:0;z-index:30;display:flex;align-items:flex-end;justify-content:center;background:#0b1a1066}
#pop>div{width:min(100%,420px);background:#fff;border-radius:22px 22px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));text-align:center;animation:up2 .25s ease-out}
#pop button{width:100%;min-height:46px;margin-top:14px}@keyframes up2{from{transform:translateY(100%)}}
.more{display:none}
@media screen and (max-width:760px){
html,body{width:100%;overflow:hidden;overscroll-behavior:none;touch-action:pan-y}
body{height:100dvh;background:#f4f6f1}main{width:100%}
#home{overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;padding:12px 12px 24px;-webkit-overflow-scrolling:touch}
#view{margin-bottom:calc(62px + env(safe-area-inset-bottom))}
header{padding:calc(8px + env(safe-area-inset-top)) 12px 8px}
input{font-size:16px;width:100%;min-width:0}
.box{border-radius:14px;padding:12px;box-shadow:none;min-width:0}
.box.bar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.box.bar label{grid-column:span 2;font-size:13px}
.box.bar button{min-height:44px;padding:6px}
.box.bar [data-n].sel{background:#235c35;color:#fff}
#go{grid-column:1/-1;min-height:50px!important;font-weight:600}#xl,#pr{grid-column:span 2}
.kpi,.hero{grid-template-columns:repeat(2,minmax(0,1fr))}.kpi b{font-size:19px}.hero b{font-size:24px}.hero>div{padding:12px}
.duo,.g3{grid-template-columns:minmax(0,1fr)}
.map{min-width:0}.rw{grid-template-columns:minmax(0,1fr) 60px 74px}
.tw{max-height:none;overflow:visible;border:0}
.tw table,.tw tbody,.tw tr{display:block}.tw thead{display:none}
.tw tr{border:1px solid var(--bd);border-radius:12px;padding:6px 0;margin-bottom:8px}
.tw td{display:flex;justify-content:space-between;gap:12px;border:0;padding:2px 12px;white-space:normal;text-align:right;overflow-wrap:anywhere}
.tw td::before{content:attr(data-l);color:var(--mu);text-align:left}
.tw td:first-child{font-weight:600;text-align:right}
.tw:not(.all) tr:nth-child(n+9){display:none}
.more{display:block;width:100%;min-height:44px}
#tg,aside{display:none}
.stg,.stg .ico,.stg::after,.map .fl,.sp polyline,.rw i,.zone,.pile i{animation:none!important}.map text[font-size="22"]{display:none}
.rv{transform:none;transition:opacity .3s}
#tabs{display:flex;position:fixed;z-index:8;left:0;right:0;bottom:0;background:#fff;border-top:1px solid var(--bd);padding:4px 2px env(safe-area-inset-bottom)}
#tabs a{flex:1 1 0;min-width:0;height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-decoration:none;color:#6b7468;font-size:10px;white-space:nowrap;border-radius:12px;-webkit-tap-highlight-color:transparent}
#tabs svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#tabs a.on{color:#235c35;background:#e7f0dc;font-weight:600}#tabs a:active{transform:scale(.94)}
}</style>`);

/* ไอคอนรถตัดอ้อย + แถบเมนูล่าง */
const ICON='<path d="M5 17v-4h8V8h4l1 5v4M8 13L3 4h4M3 4L1 7M18 21l2.5-10L23 21z"/><rect x="3" y="17" width="13" height="4" rx="2"/>';
IC.cutter=ICON;
const SHORT={home:'หน้าหลัก',cutter:'รถตัด',leaf:'ใบอ้อย',moist:'ความชื้น',byproduct:'By Product',north3:'เขตเหนือ 2'};
document.body.insertAdjacentHTML('beforeend','<div id="tabs"></div>');
/* 4 เมนูแรกอยู่ล่าง ที่เหลืออยู่ใต้ปุ่มบวกมุมขวาบน */
q('header').insertAdjacentHTML('beforeend','<button id="gear" aria-label="เมนูเพิ่มเติม" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>');
document.body.insertAdjacentHTML('beforeend','<div id="gm" hidden></div>');
const gm=open=>{q('#gm').hidden=!open;q('#gear').setAttribute('aria-expanded',open)};
function tabs(){const all=[...document.querySelectorAll('#nav a')],inGear=a=>all.indexOf(a)>=4;
 const fill=(box,list)=>{box.innerHTML='';list.forEach(a=>{const c=document.createElement('a'),s=a.querySelector('svg'),h=a.getAttribute('href')||'#';c.href=h;c.className=a.className;
  c.innerHTML=(s?s.outerHTML:'')+'<span></span>';c.lastChild.textContent=SHORT[h.slice(1)]||a.querySelector('span')?.textContent||a.textContent;
  c.onclick=e=>{e.preventDefault();gm(false);a.click()};box.append(c)})};
 fill(q('#tabs'),all.filter(a=>!inGear(a)));fill(q('#gm'),all.filter(inGear));q('#gear').classList.toggle('on',!!q('#gm a.on'))}
new MutationObserver(tabs).observe(q('#nav'),{childList:true,subtree:true,attributes:true});paint();tabs();
q('#gear').onclick=e=>{e.stopPropagation();gm(q('#gm').hidden)};
document.addEventListener('click',e=>{if(!q('#gm').contains(e.target))gm(false)});addEventListener('hashchange',()=>gm(false));
['apple-mobile-web-app-capable','mobile-web-app-capable'].forEach(n=>document.head.insertAdjacentHTML('beforeend',`<meta name="${n}" content="yes">`));

/* เมนูล่าง 2 แถวมีเส้นแบ่ง และเผื่อรอยบาก / Dynamic Island */
document.head.insertAdjacentHTML('beforeend',`<style>
#gear,#gm{display:none}
@media screen and (max-width:760px){
#tabs{flex-wrap:wrap;gap:1px;padding:1px env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);background:#dfe4da;border:0}
#tabs a{flex:1 0 calc(20% - 1px);height:54px;border-radius:0;background:#fff;font-size:11px;overflow:hidden}
#tabs a.on{background:#e7f0dc}
#view{margin-bottom:calc(110px + env(safe-area-inset-bottom))}
header{gap:8px;padding:calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 8px calc(12px + env(safe-area-inset-left))}
#home{padding-left:calc(12px + env(safe-area-inset-left));padding-right:calc(12px + env(safe-area-inset-right))}
#user{flex:1;margin-left:0}#user>div:nth-child(2){flex:1}
#gear{display:grid;place-items:center;flex:none;margin-left:auto;width:44px;height:44px;padding:0;border-radius:50%;background:#fff;border:1px solid var(--bd)}
#gear.on{background:#e7f0dc;color:#235c35}
#gear svg,#gm svg{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#gm:not([hidden]){display:block;position:fixed;z-index:20;top:calc(62px + env(safe-area-inset-top));right:calc(10px + env(safe-area-inset-right));min-width:230px;background:#fff;border:1px solid var(--bd);border-radius:14px;box-shadow:0 12px 32px #0003;overflow:hidden}
#gm a{display:flex;align-items:center;gap:12px;min-height:54px;padding:0 16px;color:var(--tx);text-decoration:none}
#gm a+a{border-top:1px solid var(--bd)}#gm a.on{background:#e7f0dc;color:#235c35}
}</style>`);
document.head.insertAdjacentHTML('beforeend',`<style>
@media screen and (max-width:760px){
body{position:fixed;inset:0;width:auto;height:auto;margin:0}
#tabs{flex-wrap:nowrap;gap:0;background:#fff;border-top:1px solid #dfe4da;padding-bottom:max(calc(env(safe-area-inset-bottom) - 14px),0px)}
#tabs a{flex:1 1 0;height:62px;font-size:13px}#tabs a+a{border-left:1px solid #e6eae2}#tabs svg{width:28px;height:28px}
#view{margin-bottom:calc(63px + max(calc(env(safe-area-inset-bottom) - 14px),0px))}
#gear,#gear.on{background:linear-gradient(135deg,#3b8c4a,#1f5c31);color:#fff;border:0;box-shadow:0 5px 14px #235c3566}
#gear svg{width:26px;height:26px;stroke-width:2.6;transition:transform .25s}#gear[aria-expanded=true] svg{transform:rotate(45deg)}
#gm:not([hidden]){max-height:70dvh;overflow-y:auto;overscroll-behavior:contain}
}</style>`);

/* อนิเมชันรอโหลด */
let canes='';for(let x=176;x<290;x+=22)canes+=`<path d="M${x} 126V62" stroke="#6c9a2b" stroke-width="5"/><path d="M${x} 108h0M${x} 90h0M${x} 74h0" stroke="#3f641b" stroke-width="7" stroke-linecap="square"/><path d="M${x} 64q-12-18-18-8M${x} 64q10-22 17-10M${x} 66V42" stroke="#83b53a" stroke-width="3" fill="none"/>`;
let bills='';for(let i=0;i<4;i++)bills+=`<rect class="bl" style="animation-delay:${i*.22}s" x="62" y="38" width="10" height="4" rx="1" fill="#7fa832"/>`;
q('#view').insertAdjacentHTML('beforeend',`<div id="ld" role="status"><svg viewBox="0 0 260 145">
<clipPath id="cl"><rect x="172" width="90" height="145"/></clipPath><g clip-path="url(#cl)"><g class="cane">${canes}</g></g>
<path d="M0 132H260" stroke="#8a6238" stroke-width="4"/>
<path d="M8 96h54l-5 24H13z" fill="#5d6b73"/><path d="M13 96q22-14 44 0z" fill="#7fa832"/><circle cx="22" cy="124" r="8"/><circle cx="49" cy="124" r="8"/>
<g class="hv"><path d="M121 93L68 36l10-8 56 57z" fill="#2f7d46"/><path d="M58 44q2-20 24-16l-4 10z" fill="#235c35"/>
<path d="M105 111V84h36V60h26l8 30v21z" fill="#f15a1c"/><path d="M145 65h18l5 22h-23z" fill="#cfe8f5"/>
<path d="M168 126l12-46 12 46z" fill="#f2b63d"/><path d="M172 112l13-6M175 99l9-5M178 88l5-3" stroke="#8a5a08" stroke-width="3"/></g>
<rect x="100" y="110" width="68" height="21" rx="10" fill="#27302a"/><rect class="trk" x="104" y="114" width="60" height="13" rx="6" fill="none" stroke="#aab4ac" stroke-width="3"/>${bills}</svg>
<b>กำลังโหลดข้อมูลอ้อย</b><div class="bar2"><i></i></div></div>`);
let timer;const load=on=>{clearTimeout(timer);q('#ld').classList.toggle('on',on);if(on)timer=setTimeout(()=>load(false),20000)};

/* ตารางเป็นการ์ด + ไอคอนในรายงาน */
function tidy(){const rep=q('#rep');
 rep.querySelectorAll('.tw').forEach(w=>{const h=[...w.querySelectorAll('th')].map(t=>t.textContent),rows=w.querySelectorAll('tbody tr');
  rows.forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=c.colSpan>1?'':h[i]));
  if(rows.length>8&&!w.nextElementSibling){const b=document.createElement('button');b.className='more np';b.textContent=`ดูทั้งหมด ${rows.length} รายการ`;b.onclick=()=>b.textContent=w.classList.toggle('all')?'ย่อรายการ':`ดูทั้งหมด ${rows.length} รายการ`;w.after(b)}});
 const it=document.createTreeWalker(rep,NodeFilter.SHOW_TEXT),f=[];while(it.nextNode())if(it.currentNode.data.includes('🚜'))f.push(it.currentNode);
 f.forEach(n=>{const s=document.createElement('span');s.className='hi';s.innerHTML=`<svg viewBox="0 0 24 24">${ICON}</svg>`;n.data=n.data.replace('🚜','');n.before(s)})}
new MutationObserver(()=>{const busy=q('#rep').textContent.trim()==='กำลังโหลดข้อมูล...';if(cur==='home')load(busy);if(!busy)tidy()}).observe(q('#rep'),{childList:true});

/* หน้าย่อยใน iframe: โหลดสวย ไม่ซูม ไม่เลื่อนทั้งหน้าไปข้าง */
const noZoom=d=>['gesturestart','gesturechange'].forEach(e=>d.addEventListener(e,v=>v.preventDefault(),{passive:false}));noZoom(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(f=>{if(f.tagName!=='IFRAME')return;load(true);
 f.addEventListener('load',()=>{load(false);try{const d=f.contentDocument;let v=d.querySelector('meta[name=viewport]');if(!v){v=d.createElement('meta');v.name='viewport';d.head.append(v)}v.content=VP;noZoom(d);
  d.head.insertAdjacentHTML('beforeend','<style>@media(max-width:760px){html,body{overflow-x:hidden;max-width:100%;overscroll-behavior:none;touch-action:pan-y}input,select{font-size:16px}.tw,div:has(>table){overflow-x:auto;touch-action:pan-x pan-y}}</style>')}catch(e){}})}))).observe(q('#view'),{childList:true});
addEventListener('hashchange',()=>{const f=q('#f_'+location.hash.slice(1));if(!f)return;load(false)});

/* ป๊อปอัพ */
window.alert=t=>{q('#pop')?.remove();const p=document.createElement('div');p.id='pop';p.innerHTML='<div role="alertdialog"><p></p><button class="r">ตกลง</button></div>';p.querySelector('p').textContent=t;p.querySelector('button').onclick=()=>p.remove();document.body.append(p)};

/* ปุ่มช่วงวันที่ที่เลือก */
const sel=b=>document.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('sel',x===b));
document.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>sel(b)));sel(q('[data-n="30"]'));
['#from','#to'].forEach(i=>q(i).addEventListener('change',()=>sel()));
if(window.Chart){Chart.defaults.devicePixelRatio=Math.min(devicePixelRatio,2);if(mq.matches)Chart.defaults.animation.duration=400}
load(true);
})();
