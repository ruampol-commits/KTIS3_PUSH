/* ฉากโรงงาน KTIS 3 : วางเป็นสคริปต์ตัวสุดท้าย (ลบบรรทัดเรียกออก = กลับเป็นเหมือนเดิม) */
(()=>{
const home=document.getElementById('home');if(!home||document.getElementById('ks'))return;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const puff=(x,y,r,n=5)=>many(n,i=>`<circle class="puff" cx="${x}" cy="${y}" r="${r}" style="animation-delay:-${i*6/n}s"/>`);
const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#1d2433"/><circle class="spin" cx="${x}" cy="${y}" r="${r/2}" fill="none" stroke="#cbd2df" stroke-width="3" stroke-dasharray="4 3"/>`;
const roof=(x,y,w,h)=>`<path d="M${x} ${y}l${w/2} -26 ${w/2} 26z" fill="#8d9aab"/><rect x="${x+5}" y="${y}" width="${w-10}" height="${h}" fill="#dfe4ea"/>`;
const win=(x,y,n)=>many(n,i=>`<rect class="lamp" x="${x+i*24}" y="${y}" width="13" height="16" rx="2" style="animation-delay:-${i*.7}s"/>`);
const PATH='M70 322H1150';
const svg=`<svg viewBox="0 0 1200 340" role="img" aria-label="เส้นทางอ้อยจากไร่สู่น้ำตาลและไฟฟ้า">
<defs><linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5aa9e6"/><stop offset=".7" stop-color="#d9efff"/><stop offset="1" stop-color="#ffe3b0"/></linearGradient>
<radialGradient id="ksun"><stop stop-color="#fff6cf"/><stop offset=".35" stop-color="#ffc85a"/><stop offset="1" stop-color="#ffc85a" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="340" fill="url(#ksky)"/><circle cx="130" cy="150" r="110" fill="url(#ksun)"/>
<path d="M0 225Q200 160 420 215T850 200T1200 205V340H0z" fill="#9cc58a"/><rect y="248" width="1200" height="92" fill="#6d9f4a"/><rect y="276" width="1200" height="36" fill="#5b6270"/><path class="flow" d="M0 294H1200" stroke="#fff" stroke-width="2"/>
<g stroke="#3e8e41" stroke-width="4" fill="none">${many(17,i=>`<path class="sway" style="animation-delay:-${i*.3}s" d="M${12+i*13} 270V${208+i%3*9}q-12-8-20 4m20-4q12-14 22-2"/>`)}</g>
<g><animateTransform attributeName="transform" type="translate" dur="30s" repeatCount="indefinite" values="30 0;130 0;30 0"/>
<path d="M62 262v-30h34v-22h30l12 30v22z" fill="#2f8f4e"/><rect x="101" y="216" width="22" height="20" fill="#cfe8f5"/><path d="M62 244L28 222l10-10 36 30z" fill="#f2b63d"/>${wheel(78,266,13)}${wheel(126,266,13)}</g>
${roof(520,150,170,115)}${roof(670,125,190,140)}${roof(850,160,120,105)}
<g stroke="#1f8f7a" stroke-width="4" fill="none"><path d="M530 265v-70h150v70M530 228h150M565 195v70M645 195v70M700 160h140v105M700 210h140M735 160v105M805 160v105"/><path d="M680 180h30M840 190h60" stroke-width="9"/></g>
${win(705,135,5)}${win(858,175,4)}
<g>${[585,625].map(x=>`<circle cx="${x}" cy="248" r="17" fill="#46536b"/><circle class="spin" cx="${x}" cy="248" r="11" fill="none" stroke="#f2b63d" stroke-width="6" stroke-dasharray="6 5.5"/>`).join('')}</g>
<path d="M430 270L570 238" stroke="#2d3446" stroke-width="10"/><path class="flow" d="M430 265L570 233" stroke="#9ac23c" stroke-width="8"/>
<g transform="translate(750 228)"><path d="M0 40l8-36h30l8 36z" fill="#fff" stroke="#c3ccd8"/><path d="M50 40l8-30h26l8 30z" fill="#fff" stroke="#c3ccd8"/>${many(8,i=>`<circle class="grain" cx="${20+i%3*5}" cy="-22" r="2.5" fill="#fff" style="animation-delay:-${i*.2}s"/>`)}</g>
<rect x="972" y="55" width="30" height="210" fill="#f4f4f4"/>${many(3,i=>`<rect x="972" y="${55+i*48}" width="30" height="24" fill="#c4161c"/>`)}<g fill="#fff">${puff(987,45,13,7)}${puff(720,108,8)}</g>
<g stroke="#46536b" stroke-width="3" fill="none"><path d="M1060 265l22-130 22 130M1068 218h28M1074 180h16M1052 150h60M1150 265l16-100 16 100M1144 178h44"/></g>
<path class="flow" d="M1002 205Q1030 170 1052 150M1112 150Q1130 190 1144 178M1188 178L1200 172" stroke="#f15a1c" stroke-width="3" fill="none"/>
<path class="glow" d="M1122 92l-20 34h15l-8 28 30-40h-16l11-22z" fill="#ffc31f"/>
<g><animateMotion dur="30s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;.12;.4;1" calcMode="linear" path="M190 280H520"/>
<g><animate attributeName="opacity" dur="30s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;.1;.4;.44;1"/>
<path d="M-70 2v-26q12-14 24-6t24-4 24 2v34z" fill="#9ac23c"/><rect x="-72" y="-6" width="74" height="16" fill="#2866c4"/><path d="M6 10v-32h20l12 18v14z" fill="#f15a1c"/><rect x="12" y="-17" width="12" height="11" fill="#cfe8f5"/>${wheel(-54,14,9)}${wheel(-30,14,9)}${wheel(24,14,9)}</g></g>
<g fill="#fff6d8">${many(18,i=>`<circle class="dust" cx="${(i*137)%1200}" cy="${90+(i*53)%180}" r="${1+i%3*.7}" style="animation-delay:-${i*.5}s"/>`)}</g>
<path d="${PATH}" stroke="#ffffff55" stroke-width="4"/><path d="${PATH}" class="trail" pathLength="1" stroke="#f15a1c" stroke-width="4"/>
<circle r="8" fill="#fff" stroke="#f15a1c" stroke-width="5"><animateMotion dur="30s" repeatCount="indefinite" path="${PATH}"/></circle></svg>`;
const STEPS=[['ตัดอ้อยในไร่','cutter'],['ขนอ้อยเข้าโรงงาน','cane'],['สายพานและลูกหีบ'],['ผลิตน้ำตาล'],['ผลิตไฟฟ้าจากชีวมวล','power']];
document.head.insertAdjacentHTML('beforeend',`<style>
#ks{position:relative;margin-bottom:14px;border-radius:20px;overflow:hidden;background:#0e1b3d;box-shadow:0 14px 34px #0e1b3d33;flex:none}
#ks svg{display:block;width:100%;height:auto;max-height:360px}
#ks h2{position:absolute;left:22px;top:12px;margin:0;color:#0e1b3d;font-size:clamp(18px,2.6vw,34px);line-height:1.2}#ks h2 small{display:block;font-size:max(11px,.45em);font-weight:500}
#ks ol{display:flex;flex-wrap:wrap;margin:0;padding:6px;gap:6px;list-style:none}#ks li{flex:1 1 130px;display:flex}
#ks li>*{flex:1;text-align:center;color:#cfd8f0;text-decoration:none;font-size:13px;padding:8px 6px;border-radius:12px;animation:ks-on 30s linear infinite;animation-delay:inherit}
#ks li a:hover,#ks li a:focus-visible{outline:2px solid #f2b63d}
#ks .puff,#ks .spin,#ks .sway,#ks .glow,#ks .dust{transform-box:fill-box;transform-origin:center}
#ks .sway{transform-origin:bottom;animation:ks-sway 3s ease-in-out infinite alternate}
#ks .puff{opacity:0;animation:ks-puff 6s linear infinite}#ks .spin{animation:ks-spin 2.5s linear infinite}
#ks .flow{stroke-dasharray:12 9;animation:ks-flow 1s linear infinite}#ks .trail{stroke-dasharray:1;animation:ks-trail 30s linear infinite}
#ks .lamp{fill:#ffcf5c;animation:ks-lamp 3s ease-in-out infinite alternate}#ks .glow{animation:ks-lamp 1.2s ease-in-out infinite alternate}
#ks .grain{animation:ks-grain 1.6s linear infinite}#ks .dust{opacity:.6;animation:ks-dust 9s ease-in-out infinite alternate}
#ks.off *{animation-play-state:paused!important}
@keyframes ks-on{0%,19%{background:#f15a1c;color:#fff}21%,100%{background:transparent}}
@keyframes ks-puff{0%{opacity:0;transform:scale(.6)}15%{opacity:.95}100%{opacity:0;transform:translate(70px,-60px) scale(2.6)}}
@keyframes ks-spin{to{transform:rotate(360deg)}}@keyframes ks-sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes ks-flow{to{stroke-dashoffset:-21}}@keyframes ks-trail{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes ks-lamp{from{opacity:.45}}@keyframes ks-grain{to{transform:translateY(30px)}}@keyframes ks-dust{to{transform:translate(25px,-30px)}}
@media print{#ks{display:none}}</style>`);
const el=document.createElement('section');el.id='ks';el.className='np';
el.innerHTML=`<h2>KTIS 3<small>จากไร่อ้อย สู่น้ำตาลและพลังงาน</small></h2>${svg}<ol>${STEPS.map(([t,id],i)=>`<li style="animation-delay:${i*6}s">${id&&MODS.some(m=>m.id===id)?`<a href="#${id}">${t}</a>`:`<span>${t}</span>`}</li>`).join('')}</ol>`;
home.prepend(el);
/* หยุดเมื่อมองไม่เห็น เพื่อประหยัดเครื่อง */
const s=el.querySelector('svg'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let seen=true;
const sync=()=>{const run=seen&&!document.hidden&&!still;el.classList.toggle('off',!run);run?s.unpauseAnimations():s.pauseAnimations()};
if(still)s.setCurrentTime(9);
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;sync()}).observe(el);
document.addEventListener('visibilitychange',sync);sync();
})();

/* ===== เมนูข้าง บล็อก และแถบบนมือถือ ===== */
(()=>{
const home=document.getElementById('home'),ks=document.getElementById('ks'),head=document.querySelector('main>header');
if(!home||!head)return;
if(ks)new MutationObserver(()=>{if(ks.parentNode!==home)home.prepend(ks)}).observe(home,{childList:true});
document.head.insertAdjacentHTML('beforeend',`<style>
body aside{background:linear-gradient(180deg,#0e1b3d,#15275a);color:#fff;border:0}
aside .logo small{color:#aebbdc}
aside nav a{color:#cfd8f0}aside nav a:hover{background:#ffffff17;color:#fff}aside nav a.on{color:#fff}
#home .box,#home .blk{border:0;border-radius:20px;box-shadow:0 8px 24px #0e1b3d17}
#home .blk{transition:transform .25s,box-shadow .25s}
#home .blk:hover{transform:translateY(-4px);box-shadow:0 16px 34px #0e1b3d29}
#home .big{border-radius:16px}
@media screen and (max-width:760px){
body aside{display:flex;position:fixed;top:0;bottom:0;left:0;z-index:40;width:min(82vw,300px);overflow:auto}
body.hide aside{margin-left:-310px;box-shadow:none}
aside nav{overflow:visible;padding-bottom:30px}
main>header{gap:10px;justify-content:space-between}
main>header>*:not(#tg):not(#user){display:none!important}
main>header>#tg{display:block;width:44px;height:44px;flex:none}
main>header>#user{margin:0 0 0 auto;border:0;padding:0;flex:none}
#user>div:nth-child(2),#user>#lo{display:none}
#user .av{cursor:pointer}
main>header.open>#prb:not(#tg):not(#user),main>header.open>#rf:not(#tg):not(#user),main>header.open>button:not(#tg):not(#user):not(#x),main>header.open #lo{display:block!important;position:fixed;right:10px;z-index:35;width:170px;min-height:44px;margin:0;background:#fff;color:#172033;border:1px solid var(--bd);border-radius:12px;box-shadow:0 8px 20px #0e1b3d33;top:calc(62px + env(safe-area-inset-top))}
main>header.open>#prb{top:calc(112px + env(safe-area-inset-top))!important}
main>header.open>#rf{top:calc(162px + env(safe-area-inset-top))!important}
main>header.open #lo{top:calc(212px + env(safe-area-inset-top))}
#rf button{width:100%;border:0;background:none}
}</style>`);
document.addEventListener('click',e=>{
  if(innerWidth>760)return;
  if(e.target.closest('#user .av'))head.classList.toggle('open');else head.classList.remove('open');
  if(!e.target.closest('#tg')&&(e.target.closest('aside a')||!e.target.closest('aside')))document.body.classList.add('hide');
},true);
})();
