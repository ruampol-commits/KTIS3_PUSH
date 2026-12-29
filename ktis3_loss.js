/* เมนู "มูลค่าเสียโอกาส" — โหลดหลัง ktis3_addon.js, ktis3_plus.js, ktis3_mobile.js */
(() => {
  const FILE = 'downtime.html'; // แก้ให้ตรงกับชื่อไฟล์ที่ 2 (เสียเวลาหยุดหีบ)
  const base = MODS.find(m => m.id === 'cutter');
  if (!base || MODS.some(m => m.id === 'loss')) return;

  const hrs = a => +(sum(a, r => r.minutes) / 60).toFixed(2);
  const MILL = { sugar: 'โรงงานน้ำตาล', power: 'โรงไฟฟ้า' };

  const mod = {
    id: 'loss', name: 'มูลค่าเสียโอกาส', icon: '💸', file: FILE, url: base.url, key: base.key,
    async report(sb, from, to) {
      const [days, items] = await Promise.all([
        all(sb, 'dt_day', from, to, ['d']),
        all(sb, 'dt_item', from, to, ['d', 'id'])
      ]);
      const byDay = group(items, 'd');
      const mill = (a, m) => a.filter(r => r.mill === m);
      const causes = Object.values(group(items.map(r => ({ ...r, k: [r.mill, r.dept, r.cause].join('|') })), 'k'))
        .map(a => [MILL[a[0].mill], a[0].dept, a[0].cause, a.length, hrs(a)])
        .sort((a, b) => b[4] - a[4]);
      return {
        kpis: [
          ['น้ำตาลเสียเวลา (ชม.)', num(hrs(mill(items, 'sugar')), 2)],
          ['ไฟฟ้าเสียเวลา (ชม.)', num(hrs(mill(items, 'power')), 2)],
          ['จำนวนเหตุการณ์', num(items.length)]
        ],
        chart: { label: 'ชั่วโมงเสียเวลา', x: days.map(r => r.d), y: days.map(r => hrs(byDay[r.d] || [])) },
        sheets: [
          { name: 'รายวัน', head: ['วันที่', 'น้ำตาล (ชม.)', 'ไฟฟ้า (ชม.)'],
            rows: days.map(r => [r.d, hrs(mill(byDay[r.d] || [], 'sugar')), hrs(mill(byDay[r.d] || [], 'power'))]) },
          { name: 'สาเหตุ', head: ['โรงงาน', 'หน่วยงาน', 'สาเหตุ', 'ครั้ง', 'ชม.'], rows: causes },
          { name: 'ละเอียด', noPrint: true, head: ['วันที่', 'โรงงาน', 'หน่วยงาน', 'สาเหตุ', 'ช่วงเวลา', 'นาที'],
            rows: items.map(r => [r.d, MILL[r.mill], r.dept, r.cause, r.period, +r.minutes]) }
        ]
      };
    }
  };

  /* ไอคอน: เหรียญบาทพร้อมลูกศรมูลค่าที่หายไป บนป้ายสีทอง */
  IC.loss = '<circle cx="9" cy="9" r="7"/>' +
    '<path d="M7.5 6h2.3a1.5 1.5 0 0 1 0 3H7.5h2.6a1.5 1.5 0 0 1 0 3H7.5V6M9 4.8v8.4"/>' +
    '<path d="M14 15l3 3 4 2M21 15.5V20h-4.5"/>';
  document.head.insertAdjacentHTML('beforeend', `<style>
    nav a[href="#loss"] svg{width:30px;height:30px;margin:-4px;padding:4px;border-radius:9px;
      background:linear-gradient(135deg,#f7c948,#e8590c 55%,#c4161c);stroke:#fff;
      box-shadow:0 4px 10px #e8590c55}
    nav a[href="#loss"].on svg{box-shadow:0 0 0 2px #fff}
  </style>`);

  /* ใช้การล็อกอินร่วมกับเมนูรถตัด (โปรเจกต์ Supabase เดียวกัน) */
  S.loss = { sb: S.cutter.sb, user: null };

  /* วางต่อจาก "ขายไฟ" ถ้าไม่พบจะอยู่ท้ายสุด */
  const i = MODS.findIndex(m => m.name.includes('ขายไฟ'));
  MODS.splice(i < 0 ? MODS.length : i + 1, 0, mod);

  const nav = $('#nav');
  const place = () => {
    const links = [...nav.querySelectorAll('a')];
    const me = links.find(a => a.getAttribute('href') === '#loss');
    const sell = links.find(a => a !== me && a.textContent.includes('ขายไฟ'));
    if (me && sell && sell.nextElementSibling !== me) sell.after(me);
  };
  new MutationObserver(place).observe(nav, { childList: true, subtree: true });

  let seen;
  S.cutter.sb.auth.onAuthStateChange((event, session) => {
    const uid = session?.user?.id;
    if (event === 'INITIAL_SESSION') { seen = uid; return; }
    if (uid === seen) return;
    seen = uid;
    setTimeout(async () => {
      await Promise.all([who(base), who(mod)]);
      document.getElementById('f_loss')?.remove();
      route();
    }, 0);
  });

  who(mod).catch(() => {}).then(route);
})();
