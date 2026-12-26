/* ===== دار لَمَى — storefront demo (vanilla JS) ===== */
'use strict';

const CURRENCY = 'ر.س';
const SHIPPING_FLAT = 25;
const FREE_SHIPPING_FROM = 300;
const COUPONS = { LAMA10: 10, WELCOME15: 15 };
const STORE = { cart: 'lama_cart_v1', coupon: 'lama_coupon_v1', orders: 'lama_orders_v1' };

const CATEGORIES = [
  { id: 'abayas',  name: 'عبايات',           img: 'img/abaya-sadeem.jpg' },
  { id: 'dresses', name: 'قفاطين وفساتين',   img: 'img/caftan-zumurrud.jpg' },
  { id: 'bags',    name: 'حقائب',            img: 'img/bag-juman.jpg' },
  { id: 'shoes',   name: 'أحذية',            img: 'img/heel-baraqa.jpg' },
  { id: 'jewelry', name: 'إكسسوارات',        img: 'img/jewel-set.jpg' }
];

const PRODUCTS = [
  { id:'abaya-razan', name:'عباية رَزان', cat:'abayas', price:690, old:850, img:'img/abaya-razan.jpg',
    badge:'خصم ١٩٪', rating:4.8, reviews:34,
    desc:'عباية سوداء بقصة كلاسيكية وتطريز ذهبي رقيق على الأكمام. قماش كريب ياباني خفيف يناسب الرياض في كل المواسم.',
    sizes:['S','M','L','XL'], colors:[['أسود','#161514'],['كحلي','#222a3a']],
    details:['قماش كريب ياباني عالي الجودة','تطريز ذهبي يدوي على الأكمام','قصة واسعة مع حزام منفصل','يُغسل يدويًا بماء بارد'] },
  { id:'abaya-noor', name:'عباية نُور', cat:'abayas', price:850, old:null, img:'img/abaya-noor.jpg',
    badge:'جديد', rating:4.9, reviews:18,
    desc:'عباية دانتيل مطرّزة على الأكمام، بقصة انسيابية تُبرز الطول. مناسبة للمناسبات والاستقبالات المسائية.',
    sizes:['S','M','L','XL'], colors:[['أسود','#141312']],
    details:['دانتيل مطرّز على الأكمام','بطانة داخلية ناعمة','طول ١٤٠ سم (مقاس M)','كيّ خفيف على حرارة منخفضة'] },
  { id:'abaya-sadeem', name:'عباية سَديم', cat:'abayas', price:740, old:null, img:'img/abaya-sadeem.jpg',
    badge:null, rating:4.7, reviews:26,
    desc:'عباية بيج بدرجة ساند ناعمة، بقصة مستقيمة وحزام يربط عند الخصر. اختيار هادئ للنهار والعمل.',
    sizes:['S','M','L','XL'], colors:[['بيج','#cbb79a'],['رمادي','#9a958d']],
    details:['قماش كريب مطفي','حزام قماشي قابل للفك','جيوب داخلية','مناسب للاستخدام اليومي'] },
  { id:'abaya-hail', name:'عباية هَيل', cat:'abayas', price:890, old:1050, img:'img/abaya-hail.jpg',
    badge:'خصم ١٥٪', rating:4.6, reviews:12,
    desc:'عباية سوداء بحاشية كريمية على الأطراف، لمسة عصرية على القصة الكلاسيكية. تُنسّق مع أي شيلة سادة.',
    sizes:['M','L','XL'], colors:[['أسود','#161514']],
    details:['حاشية كريمية على الأطراف والأكمام','قماش كريب ثقيل قليلًا','قصة مستقيمة','كيّ منخفض الحرارة'] },
  { id:'abaya-masar', name:'عباية مَسار', cat:'abayas', price:780, old:null, img:'img/abaya-masar.jpg',
    badge:null, rating:4.5, reviews:9,
    desc:'عباية تاوب بخصر محدد وأزرار خلفية، لون محايد يخدم كل الإطلالات. القصة مريحة وواسعة من الأسفل.',
    sizes:['S','M','L'], colors:[['تاوب','#a5907c'],['أسود','#161514']],
    details:['قماش تاوب مخلوط','خصر محدد بخيط مطاطي','أزرار خلفية','طول ١٣٨ سم'] },
  { id:'abaya-ofoq', name:'عباية أُفُق', cat:'abayas', price:620, old:720, img:'img/abaya-ofoq.jpg',
    badge:'خصم ١٤٪', rating:4.4, reviews:21,
    desc:'عباية يومية خفيفة مع شيلة كريمية بنفس القماش. عملية، سهلة الكيّ، ومناسبة للجامعة والخروج السريع.',
    sizes:['S','M','L','XL'], colors:[['أسود','#161514'],['بيج','#cbb79a']],
    details:['تشمل شيلة بنفس القماش','قماش خفيف سهل الكيّ','قصة واسعة مريحة','مناسبة للاستخدام اليومي'] },
  { id:'caftan-zumurrud', name:'قفطان زُمُرّد', cat:'dresses', price:1250, old:null, img:'img/caftan-zumurrud.jpg',
    badge:'جديد', rating:5.0, reviews:7,
    desc:'قفطان أخضر زمردي بحرير مطرّز يدويًا، من مجموعة المناسبات. قطعة تُلبس مرة وتُذكر طويلًا.',
    sizes:['S','M','L'], colors:[['زمردي','#2c4a34'],['كحلي','#222a3a']],
    details:['حرير مطرّز يدويًا','بطانة حريرية','إنتاج محدود — ٢٠ قطعة','يُغسل بالتنظيف الجاف'] },
  { id:'caftan-tout', name:'قفطان توت', cat:'dresses', price:980, old:null, img:'img/caftan-tout.jpg',
    badge:null, rating:4.8, reviews:15,
    desc:'قفطان أخضر زيتوني بقصة واسعة وتفاصيل بسيطة عند الرقبة. راحة كاملة مع حضور أنيق.',
    sizes:['S','M','L','XL'], colors:[['زيتي','#6d7a4f']],
    details:['قماش حرير مخلوط','قصة واسعة انسيابية','تفاصيل رقبة مطرّزة','تنظيف جاف'] },
  { id:'dress-ghusn', name:'فستان غُصن', cat:'dresses', price:1100, old:1350, img:'img/dress-ghusn.jpg',
    badge:'خصم ١٩٪', rating:4.7, reviews:11,
    desc:'فستان طويل بلون زيتوني لامع، بقصة مفتوحة من الأمام. مناسب للأعراس وحفلات الاستقبال.',
    sizes:['S','M','L'], colors:[['زيتي','#6f6a3f'],['نبيتي','#5b2431']],
    details:['قماش ساتان لامع','فتحة أمامية بقصة طويلة','بطانة كاملة','تنظيف جاف'] },
  { id:'dress-layl', name:'فستان لَيل', cat:'dresses', price:560, old:690, img:'img/dress-layl.jpg',
    badge:'خصم ١٩٪', rating:4.6, reviews:23,
    desc:'فستان أزرق ملكي بقصة كتف واحدة وتفاصيل على الكتف. سهل التنسيق مع كعب سادة وحقيبة صغيرة.',
    sizes:['S','M','L','XL'], colors:[['أزرق ملكي','#1f3a6e'],['أسود','#161514']],
    details:['قماش مطاطي مريح','قصة كتف واحدة','سحاب خلفي','يُغسل يدويًا'] },
  { id:'bag-juman', name:'حقيبة جُمان', cat:'bags', price:420, old:null, img:'img/bag-juman.jpg',
    badge:null, rating:4.8, reviews:19,
    desc:'حقيبة يد جلد طبيعي بلون بني محروق، بحزام كتف قابل للفك ومساحة داخلية واسعة.',
    sizes:[], colors:[['بني','#7b4a2b'],['أسود','#161514']],
    details:['جلد طبيعي','حزام كتف قابل للفك','جيب داخلي بسحاب','مقاس ٢٨ × ٢٠ سم'] },
  { id:'bag-ruba', name:'حقيبة رُبى', cat:'bags', price:380, old:460, img:'img/bag-ruba.jpg',
    badge:'خصم ١٧٪', rating:4.5, reviews:14,
    desc:'حقيبة كلاسيكية بلون أحمر دافئ وإغلاق معدني أمامي. حجم عملي لكل اليوم.',
    sizes:[], colors:[['أحمر','#a8352a'],['بيج','#cbb79a']],
    details:['جلد صناعي عالي الجودة','إغلاق معدني أمامي','جيب داخلي','مقاس ٢٤ × ١٨ سم'] },
  { id:'bag-lujain', name:'حقيبة لُجين', cat:'bags', price:460, old:null, img:'img/bag-lujain.jpg',
    badge:'جديد', rating:4.7, reviews:6,
    desc:'حقيبة بيج صغيرة بسلسلة ذهبية، تناسب المناسبات والإطلالات المسائية.',
    sizes:[], colors:[['بيج','#d8c3a5'],['أسود','#161514']],
    details:['سلسلة معدنية ذهبية','بطانة قماشية','مقاس ٢٠ × ١٤ سم','مناسبة للمناسبات'] },
  { id:'bag-sirb', name:'حقيبة سِرب', cat:'bags', price:350, old:null, img:'img/bag-sirb.jpg',
    badge:null, rating:4.4, reviews:8,
    desc:'حقيبة كتف صغيرة بقصة هندسية ولون بني مطفي. خفيفة، عملية، وتُلبس على الكتف أو باليد.',
    sizes:[], colors:[['بني','#8a5c3b']],
    details:['جلد صناعي مطفي','حزام كتف ثابت','إغلاق مغناطيسي','مقاس ٢٢ × ١٦ سم'] },
  { id:'heel-baraqa', name:'كعب بَرَقة', cat:'shoes', price:320, old:null, img:'img/heel-baraqa.jpg',
    badge:null, rating:4.6, reviews:16,
    desc:'كعب أبيض كلاسيكي بمقدمة مدببة وكعب ٧ سم. القطعة التي تُكمل كل إطلالة رسمية.',
    sizes:['37','38','39','40'], colors:[['أبيض','#f2ece2'],['أسود','#161514']],
    details:['جلد صناعي ناعم','كعب ٧ سم','نعل داخلي مبطن','مقاسات ٣٧–٤٠'] },
  { id:'sandal-ramal', name:'صندل رمال', cat:'shoes', price:290, old:340, img:'img/sandal-ramal.jpg',
    badge:'خصم ١٥٪', rating:4.3, reviews:12,
    desc:'صندل نود بأحزمة رفيعة وكعب متوسط. مريح لساعات طويلة ويناسب المناسبات النهارية.',
    sizes:['37','38','39','40'], colors:[['نود','#d9bfa3'],['أسود','#161514']],
    details:['أحزمة رفيعة قابلة للتعديل','كعب ٥ سم','نعل مرن','مقاسات ٣٧–٤٠'] },
  { id:'jewel-set', name:'طقم ذهب — قلادة وأقراط', cat:'jewelry', price:540, old:620, img:'img/jewel-set.jpg',
    badge:'خصم ١٣٪', rating:4.9, reviews:9,
    desc:'طقم مطلي بالذهب عيار ١٨: قلادة رقيقة وأقراط متطابقة. يأتي في علبة هدايا مخملية.',
    sizes:[], colors:[['ذهبي','#c9a25c']],
    details:['مطلي ذهب عيار ١٨','مقاوم للتأكسد مع الاستخدام العادي','يشمل علبة هدايا','قلادة بطول ٤٢ سم'] },
  { id:'jewel-hala', name:'عقد هالة', cat:'jewelry', price:260, old:null, img:'img/jewel-hala.jpg',
    badge:null, rating:4.7, reviews:14,
    desc:'عقد ذهبي مينيمال بتصميم رقيق، يُلبس وحده أو مع طبقات أخرى. خفيف ولا يشد الانتباه عن الوجه.',
    sizes:[], colors:[['ذهبي','#c9a25c']],
    details:['مطلي ذهب','طول قابل للتعديل ٤٠–٤٥ سم','إغلاق آمن','يأتي في كيس قماشي'] }
];

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const money = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
const priceHTML = (p) => `<span class="price">${money(p.price)}<small>${CURRENCY}</small></span>` +
  (p.old ? `<span class="price--old">${money(p.old)} ${CURRENCY}</span>` : '');
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || '';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const read = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } };
const write = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} };

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/></svg>';

/* ---------- cart state ---------- */
let cart = read(STORE.cart, []);
let coupon = read(STORE.coupon, null);

const lineKey = (item) => [item.id, item.size || '-', item.color || '-'].join('|');
const cartCount = () => cart.reduce((n, i) => n + i.qty, 0);
const subtotal = () => cart.reduce((n, i) => n + i.price * i.qty, 0);
const discount = () => (coupon ? Math.round(subtotal() * coupon.percent / 100) : 0);
const shipping = () => (cart.length === 0 ? 0 : (subtotal() - discount() >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT));
const total = () => subtotal() - discount() + shipping();

function saveCart() {
  write(STORE.cart, cart);
  write(STORE.coupon, coupon);
  paintBadges();
}

function addToCart(product, size, color, qty) {
  const item = { id: product.id, name: product.name, price: product.price, img: product.img, size, color, qty };
  const key = lineKey(item);
  const found = cart.find((i) => lineKey(i) === key);
  if (found) found.qty += qty; else cart.push(item);
  saveCart();
}

function paintBadges() {
  const n = cartCount();
  [['#cartCount', n], ['#tabBadge', n]].forEach(([sel, val]) => {
    const el = $(sel);
    if (!el) return;
    el.textContent = money(val);
    el.hidden = val === 0;
  });
}

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

/* ---------- shared markup ---------- */
function cardHTML(p) {
  const badge = p.badge ? `<span class="badge ${p.badge === 'جديد' ? 'badge--new' : ''}">${esc(p.badge)}</span>` : '';
  return `
  <article class="card">
    <a class="card__media" href="#/p/${p.id}" aria-label="${esc(p.name)}">
      <img src="${p.img}" alt="${esc(p.name)}" loading="lazy" width="1000" height="1333">
      ${badge}
      <span class="card__quick" data-quick="${p.id}" role="button" tabindex="0" aria-label="أضيفي ${esc(p.name)} للسلة">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
      </span>
    </a>
    <div class="card__body">
      <span class="card__cat">${esc(catName(p.cat))}</span>
      <a class="card__name" href="#/p/${p.id}">${esc(p.name)}</a>
      <span class="rating">${STAR}${p.rating} <em style="font-style:normal">(${money(p.reviews)})</em></span>
      <div class="card__price">${priceHTML(p)}</div>
    </div>
  </article>`;
}

function gridHTML(list) {
  if (!list.length) return `<div class="empty"><h2>ما فيه نتائج</h2><p>جرّبي كلمة بحث ثانية أو تصفّحي كل المنتجات.</p><a class="btn btn--primary" href="#/c/all">كل المنتجات</a></div>`;
  return `<div class="grid">${list.map(cardHTML).join('')}</div>`;
}

/* ---------- views ---------- */
function viewHome() {
  const featured = PRODUCTS.filter((p) => ['abaya-noor', 'caftan-zumurrud', 'bag-lujain', 'dress-layl', 'jewel-set', 'heel-baraqa', 'abaya-sadeem', 'abaya-hail'].includes(p.id));
  const offers = PRODUCTS.filter((p) => p.old).slice(0, 4);
  return `
  <section class="hero">
    <img class="hero__img" src="img/hero.jpg" alt="من مجموعة دار لَمَى الجديدة" width="1600" height="2133">
    <div class="hero__body">
      <span class="hero__kicker">مجموعة شتاء ٢٠٢٦</span>
      <h1 class="hero__title">هدوء اللون،<br>وحضور لا يُنسى</h1>
      <p class="hero__text">عبّايات وقفاطين تُصمَّم وتُطرَّز في الرياض، بقصّات مريحة وأقمشة مختارة بعناية.</p>
      <div class="hero__cta">
        <a class="btn btn--gold" href="#/c/abayas">تسوّقي المجموعة</a>
        <a class="btn btn--ghost" style="color:#fdf8f1;border-color:rgba(255,255,255,.55)" href="#/c/all">كل المنتجات</a>
      </div>
    </div>
  </section>

  <div class="trust">
    <div class="trust__item"><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg><span>توصيل خلال ٢–٤ أيام</span></div>
    <div class="trust__item"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg><span>دفع آمن ١٠٠٪</span></div>
    <div class="trust__item"><svg viewBox="0 0 24 24"><path d="M4 9h16v10H4z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>استبدال ١٤ يوم</span></div>
    <div class="trust__item"><svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z"/><path d="M8 10h8M8 14h5"/></svg><span>دعم على واتساب</span></div>
  </div>

  <section class="section">
    <div class="section__head"><h2 class="section__title">تسوّقي حسب <span>القسم</span></h2><a class="section__link" href="#/c/all">عرض الكل</a></div>
    <div class="cats">
      ${CATEGORIES.map((c) => `<a class="cat" href="#/c/${c.id}"><div class="cat__img"><img src="${c.img}" alt="${esc(c.name)}" loading="lazy"></div><div class="cat__name">${esc(c.name)}</div></a>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section__head"><h2 class="section__title">عروض <span>مختارة</span></h2><a class="section__link" href="#/c/all">كل العروض</a></div>
    <div class="grid">${offers.map(cardHTML).join('')}</div>
  </section>

  <section class="section">
    <div class="promos">
      <a class="promo" href="#/c/abayas">
        <img src="img/collection.jpg" alt="" loading="lazy">
        <div class="promo__body"><span class="promo__tag">المجموعة الجديدة</span><h3>خطّ القفاطين</h3><p>حرير مطرّز يدويًا — إصدار محدود</p></div>
      </a>
      <a class="promo" href="#/c/dresses">
        <img src="img/atelier.jpg" alt="" loading="lazy">
        <div class="promo__body"><span class="promo__tag">من الأتيليه</span><h3>تطريز يدوي</h3><p>كل قطعة تُطرَّز في الرياض على مدى أيام</p></div>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section__head"><h2 class="section__title">الأكثر <span>مبيعًا</span></h2><a class="section__link" href="#/c/all">عرض الكل</a></div>
    ${gridHTML(featured)}
  </section>`;
}

function viewCategory(cat, sort, q) {
  let list = cat === 'all' ? PRODUCTS.slice() : PRODUCTS.filter((p) => p.cat === cat);
  if (q) list = list.filter((p) => (p.name + ' ' + p.desc + ' ' + catName(p.cat)).includes(q));
  if (sort === 'low') list.sort((a, b) => a.price - b.price);
  if (sort === 'high') list.sort((a, b) => b.price - a.price);
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  const title = q ? `نتائج البحث عن «${esc(q)}»` : (cat === 'all' ? 'كل المنتجات' : catName(cat));
  return `
  <div class="pagehead">
    <div class="crumbs"><a href="#/">الرئيسية</a><span>/</span><span>${esc(title)}</span></div>
    <h1>${esc(title)}</h1>
    <p>${cat === 'all' ? 'كل قطع دار لَمَى في مكان واحد.' : 'قطع مختارة بعناية، تُشحن من الرياض.'}</p>
  </div>
  <div class="chips">
    <a class="chip" href="#/c/all" ${cat === 'all' && !q ? 'aria-current="true"' : ''}>الكل</a>
    ${CATEGORIES.map((c) => `<a class="chip" href="#/c/${c.id}" ${cat === c.id ? 'aria-current="true"' : ''}>${esc(c.name)}</a>`).join('')}
  </div>
  <div class="toolbar">
    <span class="count">${money(list.length)} منتج</span>
    <label class="sort">ترتيب:
      <select id="sortSelect">
        <option value="featured" ${sort === 'featured' ? 'selected' : ''}>المميزة</option>
        <option value="low" ${sort === 'low' ? 'selected' : ''}>الأقل سعرًا</option>
        <option value="high" ${sort === 'high' ? 'selected' : ''}>الأعلى سعرًا</option>
        <option value="rating" ${sort === 'rating' ? 'selected' : ''}>الأعلى تقييمًا</option>
      </select>
    </label>
  </div>
  ${gridHTML(list)}`;
}

const GALLERY_VIEWS = [
  { label: 'الصورة الأساسية', style: 'object-position:50% 30%;transform:none' },
  { label: 'تفاصيل القماش', style: 'object-position:50% 70%;transform:scale(1.45)' },
  { label: 'القصة الكاملة', style: 'object-position:50% 8%;transform:scale(1.2)' }
];

function viewProduct(p) {
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const sizes = p.sizes.length
    ? `<div class="opt"><div class="opt__label">المقاس <span>دليل المقاسات</span></div>
        <div class="sizes" id="sizeOpts">${p.sizes.map((s, i) => `<button class="size" data-size="${esc(s)}" aria-pressed="${i === 0}">${esc(s)}</button>`).join('')}</div></div>`
    : '';
  const colors = `<div class="opt"><div class="opt__label">اللون <span id="colorName">${esc(p.colors[0][0])}</span></div>
      <div class="swatches" id="colorOpts">${p.colors.map(([n, hex], i) => `<button class="swatch" data-color="${esc(n)}" aria-pressed="${i === 0}"><i style="background:${hex}"></i>${esc(n)}</button>`).join('')}</div></div>`;
  return `
  <div class="pdp">
    <div class="gallery">
      <div class="gallery__main"><img id="mainImg" src="${p.img}" alt="${esc(p.name)}" style="${GALLERY_VIEWS[0].style}"></div>
      <div class="gallery__thumbs" id="thumbs">
        ${GALLERY_VIEWS.map((v, i) => `<button data-view="${i}" aria-current="${i === 0}" aria-label="${esc(v.label)}"><img src="${p.img}" alt="" style="${v.style}"></button>`).join('')}
      </div>
    </div>
    <div class="pdp__info">
      <div class="crumbs"><a href="#/">الرئيسية</a><span>/</span><a href="#/c/${p.cat}">${esc(catName(p.cat))}</a><span>/</span><span>${esc(p.name)}</span></div>
      <h1>${esc(p.name)}</h1>
      <div class="pdp__sub">${esc(catName(p.cat))} · تقييم ${p.rating} من ${money(p.reviews)} مراجعة</div>
      <div class="pdp__price">${priceHTML(p)}${p.old ? `<span class="pdp__save">وفّري ${money(p.old - p.price)} ${CURRENCY}</span>` : ''}</div>
      <p class="pdp__desc">${esc(p.desc)}</p>
      ${sizes}
      ${colors}
      <div class="opt"><div class="opt__label">الكمية</div>
        <div class="qty" id="pdpQty"><button type="button" data-step="-1" aria-label="تقليل">−</button><input id="qtyInput" value="1" inputmode="numeric" aria-label="الكمية"><button type="button" data-step="1" aria-label="زيادة">+</button></div>
      </div>
      <div class="buyrow">
        <button class="btn btn--primary" id="addBtn">أضيفي للسلة</button>
        <button class="btn btn--gold" id="buyBtn">اشتري الآن</button>
      </div>
      <p class="note">توصيل مجاني للطلبات فوق ${money(FREE_SHIPPING_FROM)} ${CURRENCY} · استبدال خلال ١٤ يوم · الدفع عند الاستلام متاح</p>
      <div class="acc">
        <details open><summary>تفاصيل المنتج</summary><ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>
        <details><summary>الشحن والاستبدال</summary><ul><li>الشحن من الرياض خلال ٢–٤ أيام عمل.</li><li>الاستبدال مجاني خلال ١٤ يوم بشرط عدم الاستخدام.</li><li>الأسعار شاملة ضريبة القيمة المضافة.</li></ul></details>
        <details><summary>العناية بالقطعة</summary><ul><li>يُغسل يدويًا بماء بارد أو تنظيف جاف.</li><li>الكيّ على حرارة منخفضة من الداخل.</li></ul></details>
      </div>
    </div>
  </div>
  <section class="section"><div class="section__head"><h2 class="section__title">قد يعجبك <span>أيضًا</span></h2><a class="section__link" href="#/c/${p.cat}">كل ${esc(catName(p.cat))}</a></div>${gridHTML(related)}</section>`;
}

function viewCart() {
  if (!cart.length) {
    return `<div class="pagehead"><div class="crumbs"><a href="#/">الرئيسية</a><span>/</span><span>السلة</span></div><h1>سلة التسوق</h1></div>
    <div class="empty"><h2>سلتك فاضية</h2><p>ابدئي من المجموعة الجديدة — عندنا قطع مختارة تناسب كل مناسبة.</p><a class="btn btn--primary" href="#/c/all">تسوّقي الآن</a></div>`;
  }
  const rows = cart.map((i) => `
    <div class="line" data-key="${esc(lineKey(i))}">
      <div class="line__img"><img src="${i.img}" alt="${esc(i.name)}"></div>
      <div>
        <div class="line__name">${esc(i.name)}</div>
        <div class="line__meta">${i.size ? 'مقاس ' + esc(i.size) : ''}${i.size && i.color ? ' · ' : ''}${i.color ? esc(i.color) : ''}</div>
        <div class="line__row">
          <div class="qty qty--sm"><button type="button" data-line-step="-1" aria-label="تقليل">−</button><input value="${i.qty}" readonly aria-label="الكمية"><button type="button" data-line-step="1" aria-label="زيادة">+</button></div>
          <button class="line__remove" data-remove>حذف</button>
        </div>
      </div>
      <div class="line__price">${money(i.price * i.qty)} <small style="font-weight:400;color:#7d7365">${CURRENCY}</small></div>
    </div>`).join('');

  return `
  <div class="pagehead"><div class="crumbs"><a href="#/">الرئيسية</a><span>/</span><span>السلة</span></div><h1>سلة التسوق <span style="font-size:15px;color:#7d7365;font-weight:400">(${money(cartCount())} قطعة)</span></h1></div>
  <div class="cart">
    <div>
      <div class="lines">${rows}</div>
      <p class="note">سياسة الاستبدال: ١٤ يوم من تاريخ الاستلام، بشرط أن تكون القطعة بحالتها الأصلية.</p>
      <a class="btn btn--ghost btn--sm" style="margin-top:12px" href="#/c/all">متابعة التسوق</a>
    </div>
    <form class="summary checkout" id="checkoutForm" novalidate>
      <h2>ملخص الطلب</h2>
      <div class="sumrow"><span>المجموع الفرعي</span><span>${money(subtotal())} ${CURRENCY}</span></div>
      ${coupon ? `<div class="sumrow sumrow--free"><span>خصم ${esc(coupon.code)} (${coupon.percent}٪)</span><span>− ${money(discount())} ${CURRENCY}</span></div>` : ''}
      <div class="sumrow ${shipping() === 0 ? 'sumrow--free' : ''}"><span>الشحن</span><span>${shipping() === 0 ? 'مجاني' : money(shipping()) + ' ' + CURRENCY}</span></div>
      <div class="sumrow"><span>ضريبة القيمة المضافة</span><span>مشمولة</span></div>
      <div class="sumrow sumrow--total"><span>الإجمالي</span><span>${money(total())} ${CURRENCY}</span></div>

      <div class="coupon">
        <input id="couponInput" placeholder="كود الخصم (جرّبي LAMA10)" aria-label="كود الخصم" value="${coupon ? esc(coupon.code) : ''}">
        <button class="btn btn--ghost" type="button" id="couponBtn">تطبيق</button>
      </div>
      <div id="couponMsg" class="coupon__msg ${coupon ? 'coupon__msg--ok' : ''}">${coupon ? 'تم تطبيق الكود بنجاح.' : ''}</div>

      <h2 style="margin-top:18px">بيانات التوصيل</h2>
      <div class="field"><label for="fName">الاسم الكامل</label><input id="fName" name="name" autocomplete="name" placeholder="مثال: نورة العبدالله"></div>
      <div class="field"><label for="fPhone">رقم الجوال</label><input id="fPhone" name="phone" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx"></div>
      <div class="field field--half">
        <div><label for="fCity">المدينة</label><select id="fCity" name="city"><option>الرياض</option><option>جدة</option><option>الدمام</option><option>مكة المكرمة</option><option>المدينة المنورة</option><option>الخبر</option></select></div>
        <div><label for="fArea">الحي</label><input id="fArea" name="area" placeholder="الياسمين"></div>
      </div>
      <div class="field"><label for="fNotes">ملاحظات على الطلب (اختياري)</label><textarea id="fNotes" name="notes" placeholder="وقت التوصيل المناسب، علامة مميزة…"></textarea></div>

      <h2 style="margin-top:6px">طريقة الدفع</h2>
      <div class="pays">
        <label class="pay"><input type="radio" name="pay" value="cod" checked> الدفع عند الاستلام <span class="pay__tag">متاح</span></label>
        <label class="pay"><input type="radio" name="pay" value="mada"> مدى / فيزا <span class="pay__tag">تجريبي</span></label>
        <label class="pay pay--off"><input type="radio" name="pay" value="tabby" disabled> تابي — ٤ أقساط <span class="pay__tag">قريبًا</span></label>
      </div>
      <button class="btn btn--primary btn--block" type="submit" style="margin-top:16px">إتمام الطلب</button>
      <p class="note">هذا متجر تجريبي للعرض — لا يوجد دفع حقيقي ولن يُرسل أي طلب.</p>
    </form>
  </div>`;
}

function viewDone(order) {
  return `
  <div class="done">
    <div class="done__tick"><svg viewBox="0 0 24 24"><path d="m5 13 4.5 4.5L19 7"/></svg></div>
    <h1>تم استلام طلبك</h1>
    <p>شكرًا ${esc(order.name || 'لك')} — وصلنا طلبك وسيتواصل معك فريقنا على واتساب لتأكيد التوصيل.</p>
    <div class="done__box">
      <div><span>رقم الطلب</span><strong>${esc(order.no)}</strong></div>
      <div><span>الإجمالي</span><strong>${money(order.total)} ${CURRENCY}</strong></div>
      <div><span>طريقة الدفع</span><span>${order.pay === 'cod' ? 'الدفع عند الاستلام' : 'مدى / فيزا (تجريبي)'}</span></div>
      <div><span>التوصيل إلى</span><span>${esc(order.city)} — ${esc(order.area || '')}</span></div>
    </div>
    <p class="note" style="margin-top:16px">نسخة تجريبية من AMS Designs — الطلب محفوظ على جهازك فقط.</p>
    <a class="btn btn--primary" href="#/c/all" style="margin-top:18px">متابعة التسوق</a>
  </div>`;
}

function viewAccount() {
  const orders = read(STORE.orders, []);
  return `
  <div class="pagehead"><h1>حسابي</h1><p>مساحة تجريبية — لا يوجد تسجيل دخول حقيقي في هذا النموذج.</p></div>
  <div class="acct">
    <div class="acct__row">طلباتي <span>${money(orders.length)} طلب</span></div>
    <div class="acct__row">العناوين المحفوظة <span>عنوان واحد</span></div>
    <div class="acct__row">المفضلة <span>قريبًا</span></div>
    <div class="acct__row">تواصلي معنا على واتساب <span>‎+966 55 000 1234</span></div>
  </div>
  ${orders.length ? `<div class="section"><h2 class="section__title">آخر الطلبات</h2><div class="acct" style="margin-top:12px">${orders.slice(-3).reverse().map((o) => `<div class="acct__row">${esc(o.no)}<span>${money(o.total)} ${CURRENCY}</span></div>`).join('')}</div></div>` : ''}`;
}

/* ---------- router ---------- */
const main = $('#main');
let sortMode = 'featured';
let searchTerm = '';
let lastOrder = null;

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, query: new URLSearchParams(query || '') };
}

function render() {
  const { parts } = parseHash();
  const route = parts[0] || 'home';
  let html = '';

  if (route === 'home') html = viewHome();
  else if (route === 'c') html = viewCategory(parts[1] || 'all', sortMode, searchTerm);
  else if (route === 'q') { searchTerm = decodeURIComponent(parts.slice(1).join('/')); html = viewCategory('all', sortMode, searchTerm); }
  else if (route === 'p') {
    const p = byId(parts[1]);
    html = p ? viewProduct(p) : `<div class="empty"><h2>المنتج غير موجود</h2><p>يمكن الرابط قديم أو المنتج اتشال.</p><a class="btn btn--primary" href="#/c/all">كل المنتجات</a></div>`;
  }
  else if (route === 'cart') html = viewCart();
  else if (route === 'done' && lastOrder) html = viewDone(lastOrder);
  else if (route === 'account') html = viewAccount();
  else html = `<div class="empty"><h2>الصفحة غير موجودة</h2><p>جرّبي الرجوع للرئيسية.</p><a class="btn btn--primary" href="#/">الرئيسية</a></div>`;

  main.innerHTML = `<div class="wrap">${html}</div>`;
  window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  paintBadges();
  paintTabs(route);
}

function paintTabs(route) {
  const map = { '': 'home', c: 'shop', q: 'shop', p: 'shop', cart: 'cart', account: 'account', done: 'shop' };
  const active = map[route] || 'home';
  $$('.tabbar a').forEach((a) => {
    if (a.dataset.tab === active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  $$('.header__nav a').forEach((a) => a.removeAttribute('aria-current'));
}

/* ---------- interactions ---------- */
function selectedFromGroup(groupSel) {
  const el = $(`${groupSel} [aria-pressed="true"]`);
  return el ? (el.dataset.size || el.dataset.color) : null;
}

function currentProduct() {
  const { parts } = parseHash();
  return byId(parts[1]);
}

main.addEventListener('click', (e) => {
  const quick = e.target.closest('[data-quick]');
  if (quick) {
    e.preventDefault();
    const p = byId(quick.dataset.quick);
    if (p) {
      addToCart(p, p.sizes[0] || null, p.colors[0][0], 1);
      toast(`تمت إضافة «${p.name}» للسلة`);
    }
    return;
  }

  const sizeBtn = e.target.closest('#sizeOpts .size');
  if (sizeBtn) {
    $$('#sizeOpts .size').forEach((b) => b.setAttribute('aria-pressed', String(b === sizeBtn)));
    return;
  }
  const colorBtn = e.target.closest('#colorOpts .swatch');
  if (colorBtn) {
    $$('#colorOpts .swatch').forEach((b) => b.setAttribute('aria-pressed', String(b === colorBtn)));
    const label = $('#colorName');
    if (label) label.textContent = colorBtn.dataset.color;
    return;
  }
  const thumb = e.target.closest('#thumbs button');
  if (thumb) {
    const view = GALLERY_VIEWS[Number(thumb.dataset.view)];
    $('#mainImg').setAttribute('style', view.style);
    $$('#thumbs button').forEach((b) => b.setAttribute('aria-current', String(b === thumb)));
    return;
  }
  const step = e.target.closest('#pdpQty [data-step]');
  if (step) {
    const input = $('#qtyInput');
    input.value = Math.max(1, Math.min(20, Number(input.value || 1) + Number(step.dataset.step)));
    return;
  }
  if (e.target.closest('#addBtn') || e.target.closest('#buyBtn')) {
    const p = currentProduct();
    if (!p) return;
    const size = p.sizes.length ? selectedFromGroup('#sizeOpts') : null;
    const color = selectedFromGroup('#colorOpts');
    const qty = Math.max(1, Number($('#qtyInput').value || 1));
    if (p.sizes.length && !size) { toast('اختاري المقاس أولًا'); return; }
    addToCart(p, size, color, qty);
    if (e.target.closest('#buyBtn')) location.hash = '#/cart';
    else toast(`تمت إضافة «${p.name}» للسلة`);
    return;
  }

  const lineStep = e.target.closest('[data-line-step]');
  if (lineStep) {
    const key = lineStep.closest('.line').dataset.key;
    const item = cart.find((i) => lineKey(i) === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + Number(lineStep.dataset.lineStep));
    saveCart(); render();
    return;
  }
  const removeBtn = e.target.closest('[data-remove]');
  if (removeBtn) {
    const key = removeBtn.closest('.line').dataset.key;
    cart = cart.filter((i) => lineKey(i) !== key);
    saveCart(); render();
    toast('تم حذف القطعة من السلة');
    return;
  }
  if (e.target.closest('#couponBtn')) {
    const code = ($('#couponInput').value || '').trim().toUpperCase();
    const msg = $('#couponMsg');
    if (COUPONS[code]) {
      coupon = { code, percent: COUPONS[code] };
      saveCart(); render();
      const again = $('#couponMsg');
      if (again) { again.textContent = `تم تطبيق كود ${code} — خصم ${COUPONS[code]}٪`; again.className = 'coupon__msg coupon__msg--ok'; }
    } else {
      coupon = null; saveCart();
      if (msg) { msg.textContent = 'الكود غير صحيح أو منتهي. جرّبي LAMA10'; msg.className = 'coupon__msg coupon__msg--err'; }
    }
    return;
  }
});

main.addEventListener('change', (e) => {
  if (e.target.id === 'sortSelect') {
    sortMode = e.target.value;
    render();
  }
});

main.addEventListener('submit', (e) => {
  if (e.target.id !== 'checkoutForm') return;
  e.preventDefault();
  const name = $('#fName').value.trim();
  const phone = $('#fPhone').value.trim();
  if (!name) { toast('اكتبي الاسم الكامل'); $('#fName').focus(); return; }
  if (!/^0?5\d{8}$/.test(phone.replace(/\s/g, ''))) { toast('رقم الجوال لازم يبدأ بـ 05 ويكون ١٠ أرقام'); $('#fPhone').focus(); return; }
  const order = {
    no: 'LM-' + String(Date.now()).slice(-6),
    name, phone,
    city: $('#fCity').value,
    area: $('#fArea').value.trim(),
    pay: (e.target.querySelector('input[name="pay"]:checked') || {}).value || 'cod',
    total: total(),
    items: cart.map((i) => ({ name: i.name, qty: i.qty, size: i.size, color: i.color }))
  };
  const orders = read(STORE.orders, []);
  orders.push(order);
  write(STORE.orders, orders);
  lastOrder = order;
  cart = []; coupon = null; saveCart();
  location.hash = '#/done';
});

/* ---------- search ---------- */
const searchInput = $('#searchInput');
let searchTimer;
searchInput.addEventListener('input', () => {
  const v = searchInput.value.trim();
  $('#searchClear').hidden = v.length === 0;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    if (v.length >= 2) { searchTerm = v; location.hash = '#/q/' + encodeURIComponent(v); }
    else if (searchTerm) { searchTerm = ''; if (location.hash.startsWith('#/q/')) location.hash = '#/c/all'; }
  }, 260);
});
$('#searchClear').addEventListener('click', () => {
  searchInput.value = ''; searchTerm = ''; $('#searchClear').hidden = true;
  if (location.hash.startsWith('#/q/')) location.hash = '#/c/all';
  searchInput.focus();
});

/* ---------- drawer ---------- */
const drawer = $('#drawer');
const openDrawer = (open) => {
  drawer.hidden = !open;
  $('#menuBtn').setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
$('#menuBtn').addEventListener('click', () => openDrawer(true));
$('#drawerClose').addEventListener('click', () => openDrawer(false));
drawer.addEventListener('click', (e) => { if (e.target === drawer) openDrawer(false); });
drawer.addEventListener('click', (e) => { if (e.target.closest('a')) openDrawer(false); });

/* ---------- boot ---------- */
window.addEventListener('hashchange', render);
if (!location.hash) location.hash = '#/';
render();
paintBadges();
