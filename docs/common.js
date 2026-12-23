// What the page of the parents and the admin panel share: the drawings, the language,
// the wording of numbers and dates, and what the visitor changed in this tab.

// ---------- drawings ----------
// 24 by 24, lines in the colour of the text, the class f is a filled part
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
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'icon icon-' + name);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ICONS[name];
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
