// What the page of the parents and the admin panel share: the drawings, the language,
// the wording of numbers and dates, and what the visitor changed in this tab.

// ---------- drawings ----------
// 96 by 96, lines in the colour of the text, the class f is the filled part
const PICTURES = {
    club: '<circle cx="48" cy="40" r="13" class="f"/><path d="M48 12v7M20 40h7M69 40h7M28.2 20.2l5 5M67.8 20.2l-5 5M12 66c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0M12 80c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0"/>',
    blocks: '<rect x="16" y="50" width="30" height="30" rx="4" class="f"/><rect x="50" y="50" width="30" height="30" rx="4"/><rect x="33" y="16" width="30" height="30" rx="4"/><circle cx="48" cy="31" r="6.5" class="f"/><path d="M57 71l8-13 8 13zM25 65h12"/>',
    ball: '<circle cx="48" cy="48" r="32"/><path d="M48 34l13 9.5-5 15.5H40l-5-15.5z" class="f"/><path d="M48 34V17M61 43.5l17-5M56 59l10 14M40 59L30 73M35 43.5l-17-5"/>',
    care: '<circle cx="38" cy="25" r="10" class="f"/><path d="M20 80V59c0-10 8-17 18-17s18 7 18 17"/><circle cx="67" cy="50" r="7.5" class="f"/><path d="M54 80v-8c0-7 5-11 13-11s13 4 13 11v8M14 80h68"/>',
    swim: '<circle cx="68" cy="36" r="8.5" class="f"/><path d="M18 52l22-19 18 17M12 64c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0M12 78c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0"/>',
    tent: '<path d="M48 24L14 78h68z"/><path d="M48 46L34 78h28z" class="f"/><path d="M48 24V11h13l-4 4.5 4 4.5H48"/>',
    sprout: '<path d="M48 80V46"/><path d="M48 50c0-14 10-25 28-25 0 17-10 27-28 25z" class="f"/><path d="M48 62c0-12-9-20-25-20 0 14 9 22 25 20zM26 80h44"/>',
    robot: '<rect x="22" y="34" width="52" height="40" rx="8"/><path d="M48 34V23"/><circle cx="48" cy="17" r="5.5" class="f"/><circle cx="38" cy="51" r="4.5" class="f"/><circle cx="58" cy="51" r="4.5" class="f"/><path d="M39 63h18M22 47h-8v14h8M74 47h8v14h-8"/>',
    paint: '<path d="M50 17c-20 0-36 13-36 31s15 31 32 31c6 0 7.5-4 5.5-8.5s0-9 6.5-9h8c11 0 17-6 17-15C83 30 69 17 50 17z"/><circle cx="33" cy="46" r="5" class="f"/><circle cx="45" cy="32" r="5" class="f"/><circle cx="62" cy="35" r="5" class="f"/>',
    medal: '<path d="M34 14l9 25M62 14l-9 25M34 14h28"/><circle cx="48" cy="59" r="20.5" class="f"/><path d="M48 49v20M41 53l7-4"/>',
    crown: '<path d="M16 68V32l17 15 15-24 15 24 17-15v36z" class="f"/><path d="M16 79h64"/>',
    pot: '<path d="M20 44h56v20a16 16 0 0 1-16 16H36a16 16 0 0 1-16-16z" class="f"/><path d="M13 44h70M20 55h-7M76 55h7M39 34c-4-5 4-8 0-14M56 34c-4-5 4-8 0-14"/>',
    stage: '<path d="M38 71V27l34-8v44M38 40l34-8"/><circle cx="29.5" cy="71" r="8.5" class="f"/><circle cx="63.5" cy="63" r="8.5" class="f"/>',
    bird: '<path d="M18 52c0-16 13-28 29-28 11 0 18 5 21 13l14 5-12 6c-1 17-13 26-28 26-14 0-24-8-24-22z"/><circle cx="57" cy="40" r="2.5"/><path d="M29 52c3 11 14 15 26 9-2-7-10-10-26-9z" class="f"/><path d="M41 74v8M51 74v8"/>'
};
const ICONS = {
    home: '<path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    heart: '<path d="M12 20S4 15.2 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15.2 12 20 12 20z"/>',
    calendar: '<path d="M5 6.5h14V20H5zM5 11h14M9 4v4M15 4v4"/>',
    person: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.6-4 3.6-6 7.5-6s6.9 2 7.5 6"/>',
    star: '<path class="f" d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9L6.7 20l1.1-6-4.4-4.2 6-.8z"/>',
    tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
};
const picture = (name) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', PICTURES[name] ? '0 0 96 96' : '0 0 24 24');
    svg.setAttribute('class', PICTURES[name] ? 'pic' : 'icon icon-' + name);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = PICTURES[name] || ICONS[name];
    return svg;
};

// ---------- building the page ----------
// h('p', { class: 'meta' }, 'text', otherNode): text always goes in as text
const h = (tag, props, ...kids) => {
    const node = document.createElement(tag);
    const { on = {}, value, ...rest } = props || {};
    for (const [name, v] of Object.entries(rest)) {
        if (v === false || v === null || v === undefined) continue;
        if (name in node) node[name] = v;
        else node.setAttribute(name, v === true ? '' : v);
    }
    for (const [name, f] of Object.entries(on)) node.addEventListener(name, f);
    node.append(...kids.flat().filter((kid) => kid || kid === 0));
    if (value !== undefined) node.value = value;
    return node;
};
const options = (list) => list.map(([value, text]) => h('option', { value }, text));
const field = (label, control, hint) => h('label', { class: 'field' }, h('span', {}, label), control, hint && h('small', {}, hint));

// ---------- language ----------
let lang = 'ar';
try { if (localStorage.getItem('wain-lang') === 'en') lang = 'en'; } catch { /* storage is off */ }
const say = (ar, en) => (lang === 'ar' ? ar : en);
const word = (entry) => entry[lang];
const pair = (a, b) => a + say('، ', ', ') + b;

function dress() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = say('rtl', 'ltr');
    for (const node of document.querySelectorAll('[data-ar]')) node.textContent = node.dataset[lang];
    for (const node of document.querySelectorAll('[data-label-ar]')) node.setAttribute('aria-label', lang === 'ar' ? node.dataset.labelAr : node.dataset.labelEn);
    const button = document.getElementById('lang-btn');
    button.textContent = say('English', 'العربية');
    button.lang = say('en', 'ar');
}
function switchLanguage(draw) {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('wain-lang', lang); } catch { /* storage is off */ }
    dress();
    draw();
}

// ---------- numbers, ages, prices and dates ----------
const rules = { ar: new Intl.PluralRules('ar'), en: new Intl.PluralRules('en') };
const COUNTED = {
    place: { ar: { zero: 'لا أماكن', one: 'مكان واحد', two: 'مكانان', few: '# أماكن', many: '# مكانا', other: '# مكان' }, en: { one: 'one place', other: '# places' } },
    sitter: { ar: { zero: 'لا مربيات', one: 'مربية واحدة', two: 'مربيتان', few: '# مربيات', many: '# مربية', other: '# مربية' }, en: { one: 'one babysitter', other: '# babysitters' } },
    review: { ar: { zero: 'لا آراء', one: 'رأي واحد', two: 'رأيان', few: '# آراء', many: '# رأيا', other: '# رأي' }, en: { one: 'one review', other: '# reviews' } },
    booking: { ar: { zero: 'لا حجوزات', one: 'حجز واحد', two: 'حجزان', few: '# حجوزات', many: '# حجزا', other: '# حجز' }, en: { one: 'one booking', other: '# bookings' } },
    year: { ar: { zero: 'أقل من سنة', one: 'سنة', two: 'سنتان', few: '# سنوات', many: '# سنة', other: '# سنة' }, en: { one: 'one year', other: '# years' } }
};
const count = (n, what) => COUNTED[what][lang][rules[lang].select(n)].replace('#', n.toLocaleString('en'));
const age = (n) => (n < 1 ? say('أقل من سنة', 'under one year') : count(n, 'year'));

function ages({ ages: [from, to] }) {
    if (!from) return say('حتى ', 'Up to ') + count(to, 'year');
    if (from < 1) return say(`من ${from * 12} أشهر إلى ${count(to, 'year')}`, `${from * 12} months to ${count(to, 'year')}`);
    return say(`من ${from === 1 ? 'سنة' : from} إلى ${count(to, 'year')}`, `${from} to ${count(to, 'year')}`);
}

const money = (n) => {
    const sum = Number.isInteger(n) ? n.toLocaleString('en') : n.toFixed(3);
    return say(`${sum} د.ك`, `${sum} KD`);
};
const price = (p) => `${money(p.price)} ${word(UNITS[p.unit])}`;

const inDays = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromIso = (text) => new Date(text + 'T12:00:00');
const day = (d) => new Intl.DateTimeFormat(say('ar-KW-u-ca-gregory-nu-latn', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' }).format(d);

// ---------- what the visitor changed ----------
// It stays in this tab, so both pages see it, and it goes when the tab is closed.
const memory = {
    signed: false, saved: [], kids: [], bookings: [], states: {}, reviews: [], verdicts: {},
    featured: {}, hidden: {}, codes: [], codeOn: {}, blocked: {}, notices: [], cash: true
};
try { Object.assign(memory, JSON.parse(sessionStorage.getItem('wain'))); } catch { /* nothing kept yet */ }
const keep = () => { try { sessionStorage.setItem('wain', JSON.stringify(memory)); } catch { /* storage is off */ } };

const listing = (id) => LISTINGS.find((l) => l.id === Number(id));
const shownListings = () => LISTINGS.filter((l) => !memory.hidden[l.id]);
const isFeatured = (l) => memory.featured[l.id] ?? Boolean(l.featured);
const isActive = (i) => !(memory.blocked[i] ?? !PARENTS[i].on);
const kidsOf = (i) => [...PARENTS[i].kids, ...(i === 0 ? memory.kids : [])];

const allBookings = () => [
    ...memory.bookings.map((b) => ({ ...b, date: fromIso(b.start) })),
    ...BOOKINGS.map((b) => ({ ...b, date: inDays(b.days), off: 0 }))
].map((b) => ({ ...b, state: memory.states[b.no] || b.state }));
const amount = (b) => Math.round(listing(b.listing).packs[b.pick].price * (100 - b.off) * 10) / 1000;

const allCodes = () => [...memory.codes.map((c) => ({ ...c, ar: 'خصم أضيف من لوحة الإدارة', en: 'Added in the admin panel', used: 0, on: true })), ...COUPONS]
    .map((c) => ({ ...c, on: memory.codeOn[c.code] ?? c.on, used: c.used + memory.bookings.filter((b) => b.code === c.code).length }));

const allReviews = () => [...memory.reviews.map((r) => ({ ...r, ar: r.text, en: r.text, state: 'waiting' })), ...REVIEWS]
    .map((r) => { const id = `${r.parent}-${r.listing}`; return { ...r, id, state: memory.verdicts[id] || r.state }; });

const allNotices = () => [...memory.notices.map((text) => ({ ar: text, en: text, days: 0, unread: true })), ...NOTICES];

// ---------- a short message at the foot of the page ----------
let toastTimer;
function toast(text) {
    const node = document.getElementById('toast');
    node.textContent = text;
    node.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('on'), 4000);
}
