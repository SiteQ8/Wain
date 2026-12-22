// The admin panel: eight sections over the same sample data the parents see.
// What is changed here is kept in this tab, so the page of the parents shows it.
const part = document.getElementById('part');

// ---------- parts used in more than one section ----------
// columns are [ar, en]; the first cell of a row leads it on a phone, the others carry the name of their column
function table(columns, rows) {
    const names = columns.map(([ar, en]) => say(ar, en));
    return h('table', { class: 'rows' },
        h('thead', {}, h('tr', {}, names.map((name) => h('th', { scope: 'col' }, name)))),
        h('tbody', {}, rows.map((cells) => h('tr', {}, cells.map((cell, i) => h('td', { class: i ? '' : 'lead', 'data-label': names[i] }, cell))))));
}
const intro = (title, text) => h('div', { class: 'intro' }, h('h1', { tabindex: '-1' }, title), text && h('p', {}, text));
const turn = (label, on, change) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: on, on: { change: (e) => { change(e.target.checked); keep(); } } }), label);
const stateText = (state, names) => h('span', { class: `state state-${state}` }, word(names[state]));
const act = (label, f, line) => h('button', { type: 'button', class: `btn small${line ? ' line' : ''}`, on: { click: () => { f(); keep(); draw(); part.querySelector('h1').focus({ preventScroll: true }); } } }, label);
const nothing = (text) => h('p', { class: 'none' }, text);
const childOf = (b) => kidsOf(b.parent)[b.kid];
const withChild = (b) => pair(word(childOf(b)), age(childOf(b).age));
const over = (first, second) => h('div', {}, first, h('div', { class: 'none' }, second));

const decide = (b) => h('div', { class: 'acts' },
    act(say('قبول', 'Approve'), () => { memory.states[b.no] = 'confirmed'; toast(say(`قبلت الحجز ${b.no}`, `Booking ${b.no} is approved`)); }),
    act(say('رفض', 'Reject'), () => { memory.states[b.no] = 'rejected'; toast(say(`رفضت الحجز ${b.no}`, `Booking ${b.no} is rejected`)); }, true));

// one hue, bars from the starting edge, the value at the tip
function bars(rows, show) {
    const top = Math.max(...rows.map((r) => r.value), 1);
    const sum = rows.reduce((all, r) => all + r.value, 0) || 1;
    return h('table', { class: 'bars' }, h('tbody', {}, [...rows].sort((a, b) => b.value - a.value).map((r) => {
        const bar = h('i', { 'aria-hidden': 'true' });
        bar.style.width = `calc((100% - 92px) * ${r.value / top})`;
        return h('tr', { title: say(`${Math.round((r.value / sum) * 100)}% من المجموع`, `${Math.round((r.value / sum) * 100)}% of the total`) }, h('th', { scope: 'row' }, r.name), h('td', {}, h('div', {}, bar, h('span', {}, show(r.value)))));
    })));
}

// ---------- the sections ----------
function overview() {
    const all = allBookings();
    const counted = all.filter((b) => !['cancelled', 'rejected'].includes(b.state));
    const waiting = all.filter((b) => b.state === 'waiting');
    const figure = (name, value) => h('div', {}, h('dt', {}, name), h('dd', {}, value));
    const best = [...LISTINGS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 5);
    return [
        intro(say('نظرة عامة', 'Overview'), say('بيانات وهمية للتجربة، وما تغيره هنا يظهر في صفحة الأهالي داخل هذا التبويب ويزول حين تغلقه.', 'Made-up data to try the panel with. What you change here shows on the parents’ page in this tab, and goes when you close it.')),
        h('dl', { class: 'figures' },
            figure(say('الحجوزات', 'Bookings'), String(all.length)), figure(say('بانتظار الموافقة', 'Waiting for approval'), String(waiting.length)),
            figure(say('قيمتها دون الملغى والمرفوض', 'Value without the cancelled and rejected'), money(Math.round(counted.reduce((sum, b) => sum + amount(b), 0) * 1000) / 1000)),
            figure(say('الأماكن المعروضة', 'Places on show'), String(shownListings().length))),
        h('section', {}, h('h2', {}, say('طلبات بانتظار الموافقة', 'Requests waiting for approval')),
            waiting.length ? table([['المكان', 'Place'], ['ولي الأمر', 'Parent'], ['الطفل', 'Child'], ['البداية', 'Starts'], ['المبلغ', 'Amount'], ['القرار', 'Decision']],
                waiting.map((b) => [h('strong', {}, word(listing(b.listing))), word(PARENTS[b.parent]), withChild(b), day(b.date), money(amount(b)), decide(b)])) : nothing(say('لا يوجد طلب ينتظر.', 'No request is waiting.'))),
        h('div', { class: 'charts' },
            h('section', {}, h('h2', {}, say('الحجوزات بحسب المنطقة', 'Bookings by area')), bars(Object.entries(AREAS).map(([key, a]) => ({ name: word(a), value: all.filter((b) => listing(b.listing).area === key).length })), String)),
            h('section', {}, h('h2', {}, say('القيمة بحسب النوع', 'Value by type')), bars(Object.entries(TYPES).map(([key, t]) => ({ name: word(t.many), value: Math.round(counted.filter((b) => listing(b.listing).type === key).reduce((sum, b) => sum + amount(b), 0) * 1000) / 1000 })), money))),
        h('section', {}, h('h2', {}, say('الأعلى تقييما', 'Highest rated')),
            table([['المكان', 'Place'], ['النوع', 'Type'], ['التقييم', 'Rating'], ['الآراء', 'Reviews']], best.map((l) => [h('strong', {}, word(l)), word(TYPES[l.type]), String(l.rating), String(l.reviews)])))
    ];
}

function places() {
    return [intro(say('الأماكن', 'Places'), say('المكان المميز يظهر في الصفحة الأولى عند الأهالي، والمخفي لا يظهر لهم.', 'Featured places are on the first page the parents see. Hidden ones do not show there.')),
        table([['المكان', 'Place'], ['النوع', 'Type'], ['المنطقة', 'Area'], ['السعر', 'Price'], ['التقييم', 'Rating'], ['مميز', 'Featured'], ['معروض', 'On show']],
            LISTINGS.map((l) => [h('strong', {}, word(l)), word(TYPES[l.type]), word(AREAS[l.area]), price(l.packs[0]), String(l.rating),
                turn(h('span', { class: 'sr' }, say(`${word(l)} مميز`, `${word(l)} is featured`)), isFeatured(l), (on) => { memory.featured[l.id] = on; }),
                turn(h('span', { class: 'sr' }, say(`${word(l)} معروض`, `${word(l)} is on show`)), !memory.hidden[l.id], (on) => { memory.hidden[l.id] = !on; })]))];
}

let only = '';
function bookings() {
    const all = allBookings();
    const states = Object.entries(STATES).map(([key, s]) => [key, `${word(s)} (${all.filter((b) => b.state === key).length})`]);
    const list = all.filter((b) => !only || b.state === only);
    return [intro(say('الحجوزات', 'Bookings')),
        h('div', { class: 'filter' }, field(say('الحالة', 'State'), h('select', { value: only, on: { change: (e) => { only = e.target.value; draw(); part.querySelector('select').focus(); } } }, options([['', say(`كل الحالات (${all.length})`, `All states (${all.length})`)], ...states])))),
        list.length ? table([['المكان', 'Place'], ['الرقم', 'Number'], ['ولي الأمر والطفل', 'Parent and child'], ['البداية', 'Starts'], ['المبلغ', 'Amount'], ['الحالة', 'State']],
            list.map((b) => [over(h('strong', {}, word(listing(b.listing))), word(listing(b.listing).packs[b.pick])), String(b.no), over(word(PARENTS[b.parent]), withChild(b)), day(b.date), over(money(amount(b)), word(PAYMENTS[b.pay])),
                b.state === 'waiting' ? decide(b) : stateText(b.state, STATES)])) : nothing(say('لا حجوزات بهذه الحالة.', 'No bookings in this state.'))];
}

function parents() {
    const all = allBookings();
    return [intro(say('الأهالي', 'Parents'), say('الحساب الموقوف يدخل صاحبه ولا يحجز.', 'A blocked account can still sign in, but cannot book.')),
        table([['ولي الأمر', 'Parent'], ['الأطفال', 'Children'], ['الحجوزات', 'Bookings'], ['الحساب', 'Account']],
            PARENTS.map((p, i) => [h('strong', {}, word(p)), kidsOf(i).map((kid) => word(kid)).join(say(' و', ' and ')), String(all.filter((b) => b.parent === i).length),
                turn(say('نشط', 'Active'), isActive(i), (on) => { memory.blocked[i] = !on; })]))];
}

const VERDICTS = { waiting: { ar: 'بانتظار الموافقة', en: 'Waiting for approval' }, shown: { ar: 'معروض', en: 'Shown' }, hidden: { ar: 'مخفي', en: 'Hidden' } };
function reviews() {
    return [intro(say('الآراء', 'Reviews'), say('لا يظهر الرأي في صفحة المكان إلا بعد الموافقة عليه.', 'A review shows on the page of its place only after it is approved.')),
        h('ul', { class: 'reviews' }, allReviews().map((r) => h('li', {},
            h('div', {}, h('p', {}, word(r)), h('p', { class: 'meta' }, say(`${word(PARENTS[r.parent])} عن ${word(listing(r.listing))}، ${r.stars} من 5`, `${word(PARENTS[r.parent])} on ${word(listing(r.listing))}, ${r.stars} out of 5`)), h('p', {}, stateText(r.state, VERDICTS))),
            h('div', { class: 'acts' }, r.state !== 'shown' && act(say('عرض', 'Show'), () => { memory.verdicts[r.id] = 'shown'; }), r.state !== 'hidden' && act(say('إخفاء', 'Hide'), () => { memory.verdicts[r.id] = 'hidden'; }, true)))))];
}

function codes() {
    const code = h('input', { type: 'text', required: true, pattern: '[A-Za-z0-9]{4,12}', maxLength: 12, autocomplete: 'off', dir: 'ltr', title: say('من 4 إلى 12 حرفا لاتينيا أو رقما', '4 to 12 letters or digits') });
    const off = h('input', { type: 'number', required: true, min: 1, max: 90, value: '15' });
    const add = (e) => {
        e.preventDefault();
        const name = code.value.toUpperCase();
        if (allCodes().some((c) => c.code === name)) { toast(say(`الرمز ${name} موجود من قبل`, `The code ${name} already exists`)); return; }
        memory.codes.unshift({ code: name, off: Number(off.value) });
        keep();
        draw();
        toast(say(`أضفت الرمز ${name}، وجربه الآن في صفحة الأهالي`, `The code ${name} is added. Try it on the parents’ page`));
    };
    return [intro(say('رموز الخصم', 'Discount codes')),
        h('form', { class: 'new', on: { submit: add } }, field(say('الرمز', 'Code'), code), field(say('الخصم %', 'Discount %'), off), h('button', { class: 'btn' }, say('أضف الرمز', 'Add the code'))),
        table([['الرمز', 'Code'], ['الخصم', 'Discount'], ['وصفه', 'What it is for'], ['مرات استعماله', 'Times used'], ['يعمل', 'On']],
            allCodes().map((c) => [h('strong', {}, c.code), `${c.off}%`, word(c), String(c.used), turn(h('span', { class: 'sr' }, say(`الرمز ${c.code} يعمل`, `${c.code} is on`)), c.on, (on) => { memory.codeOn[c.code] = on; })]))];
}

function notices() {
    const text = h('input', { type: 'text', required: true, maxLength: 120, autocomplete: 'off' });
    const add = (e) => { e.preventDefault(); memory.notices.unshift(text.value.trim()); keep(); draw(); toast(say('أضفت الإشعار إلى حساب الأهالي', 'The notice is in the account of the parents')); };
    return [intro(say('الإشعارات', 'Notices'), say('يظهر الإشعار في صفحة الحساب عند الأهالي، ولا ترسل منه رسالة.', 'A notice shows on the account page of the parents. No message is sent.')),
        h('form', { class: 'new wide', on: { submit: add } }, field(say('نص الإشعار', 'Text of the notice'), text), h('button', { class: 'btn' }, say('أضف', 'Add'))),
        h('ul', { class: 'list' }, allNotices().map((n) => h('li', {}, h('span', {}, word(n)), h('span', { class: 'meta' }, day(inDays(n.days))))))];
}

// who may do what, as written in firebase/firestore-rules/firestore.rules
const ROLES = [
    [['تعديل الأماكن', 'Edit the places'], 1, 1, 1], [['قراءة الحجوزات', 'Read the bookings'], 1, 1, 1], [['قبول الحجوزات ورفضها', 'Approve and reject bookings'], 1, 1, 0],
    [['رموز الخصم', 'Discount codes'], 1, 1, 0], [['الإشعارات', 'Notices'], 1, 0, 0], [['حسابات الإدارة', 'Accounts of the panel'], 1, 0, 0]
];
function settings() {
    const mark = (yes) => (yes ? say('نعم', 'Yes') : say('لا', 'No'));
    return [intro(say('الإعدادات', 'Settings')),
        h('section', {}, h('h2', {}, say('الدفع', 'Payment')), turn(say('اسمح بالدفع نقدا عند الوصول', 'Allow cash on arrival'), memory.cash, (on) => { memory.cash = on; })),
        h('section', {}, h('h2', {}, say('الصلاحيات في قواعد قاعدة البيانات', 'What each role may do in the database rules')),
            table([['العمل', 'Task'], ['مدير', 'Admin'], ['مشرف', 'Sub-admin'], ['صاحب مكان', 'Owner of a place']], ROLES.map(([[ar, en], ...who]) => [h('strong', {}, say(ar, en)), ...who.map(mark)])))];
}

// ---------- drawing the panel ----------
const SECTIONS = [
    ['overview', overview, 'نظرة عامة', 'Overview'], ['places', places, 'الأماكن', 'Places'], ['bookings', bookings, 'الحجوزات', 'Bookings'], ['parents', parents, 'الأهالي', 'Parents'],
    ['reviews', reviews, 'الآراء', 'Reviews'], ['codes', codes, 'رموز الخصم', 'Discount codes'], ['notices', notices, 'الإشعارات', 'Notices'], ['settings', settings, 'الإعدادات', 'Settings']
];
const pick = document.getElementById('pick');
function draw() {
    const [name, section, ar, en] = SECTIONS.find(([key]) => key === location.hash.slice(1)) || SECTIONS[0];
    part.replaceChildren(...section().filter(Boolean));
    document.querySelector('.side-nav').replaceChildren(...SECTIONS.map(([key, , a, b]) => h('a', { href: `#${key}`, 'aria-current': key === name ? 'page' : null }, say(a, b))));
    pick.replaceChildren(...options(SECTIONS.map(([key, , a, b]) => [key, say(a, b)])));
    pick.value = name;
    document.title = say(`${ar} | لوحة إدارة وين`, `${en} | Wain admin panel`);
}
pick.addEventListener('change', () => { location.hash = pick.value; });
addEventListener('hashchange', () => { draw(); scrollTo(0, 0); if (document.activeElement !== pick) part.querySelector('h1').focus({ preventScroll: true }); });
document.getElementById('lang-btn').addEventListener('click', () => switchLanguage(draw));
dress();
draw();
