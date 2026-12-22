// The page of the parents. The address after # says which part is shown:
// #home, #places, #places/club, #place/1, #book/1, #booked/1013, #saved, #bookings, #account
const view = document.getElementById('view');
const go = (to) => { location.hash = to; };
const TABS = [
    ['home', 'home', 'الرئيسية', 'Home'], ['places', 'search', 'الأماكن', 'Places'], ['saved', 'heart', 'المحفوظة', 'Saved'],
    ['bookings', 'calendar', 'حجوزاتي', 'Bookings'], ['account', 'person', 'حسابي', 'Account']
];
const tabOf = { place: 'places', book: 'places', booked: 'bookings' };

// ---------- parts used in more than one place ----------
const pictureBox = (l) => h('div', { class: `pic-box tint-${l.type}` }, picture(l.pic));
const rating = (l) => h('p', { class: 'rating' }, picture('star'), h('strong', {}, String(l.rating)), h('span', { class: 'meta' }, count(l.reviews, 'review')));
const where = (l) => pair(word(TYPES[l.type]), word(AREAS[l.area]));
const toPlace = (l) => h('a', { href: `#place/${l.id}` }, word(l));
const heading = (text) => h('h1', { tabindex: '-1' }, text);
const empty = (text, label, to) => h('div', { class: 'empty' }, h('p', {}, text), h('a', { class: 'btn', href: to }, label));

const isSaved = (l) => memory.saved.includes(l.id);
function saveButton(l) {
    const press = () => {
        memory.saved = isSaved(l) ? memory.saved.filter((id) => id !== l.id) : [...memory.saved, l.id];
        keep();
        button.setAttribute('aria-pressed', isSaved(l));
        toast(isSaved(l) ? say(`حفظنا ${word(l)}`, `${word(l)} is saved`) : say(`أزلنا ${word(l)} من المحفوظة`, `${word(l)} is no longer saved`));
        if (location.hash === '#saved') draw();
    };
    const button = h('button', { type: 'button', class: 'save', 'aria-label': say(`احفظ ${word(l)}`, `Save ${word(l)}`), 'aria-pressed': String(isSaved(l)), on: { click: press } }, picture('heart'));
    return button;
}
const row = (l) => h('li', { class: 'row' }, pictureBox(l),
    h('div', {}, h('h2', {}, toPlace(l)), h('p', { class: 'meta' }, where(l)), h('p', { class: 'meta' }, ages(l))),
    h('div', { class: 'side' }, h('p', { class: 'price' }, price(l.packs[0])), rating(l)),
    saveButton(l));

// ---------- home ----------
const filter = { text: '', type: '', area: '', age: '', bus: false, sort: 'featured' };
const typeOptions = () => options([['', say('كل الأنواع', 'All types')], ...Object.entries(TYPES).map(([k, t]) => [k, word(t.many)])]);
const areaOptions = () => options([['', say('كل المناطق', 'All areas')], ...Object.entries(AREAS).map(([k, a]) => [k, word(a)])]);
const ageOptions = () => options([['', say('أي عمر', 'Any age')], ...Array.from({ length: 17 }, (_, n) => [String(n), age(n)])]);

function home() {
    const type = h('select', { value: '' }, typeOptions());
    const area = h('select', { value: '' }, areaOptions());
    const years = h('select', { value: '' }, ageOptions());
    const search = (e) => {
        e.preventDefault();
        Object.assign(filter, { text: '', type: type.value, area: area.value, age: years.value, bus: false });
        go('places');
    };
    const featured = shownListings().filter(isFeatured);
    return [
        h('div', { class: 'hero' },
            h('div', {},
                heading(say('وين تبي تروح؟', 'Where do you want to go?')),
                h('p', { class: 'lead' }, say('حضانات ونواد صيفية وأنشطة ومربيات في الكويت، تقارن بينها ثم تحجز لطفلك.', 'Nurseries, summer clubs, activities and babysitters in Kuwait. Compare them, then book for your child.')),
                h('form', { class: 'finder', on: { submit: search } },
                    field(say('النوع', 'Type'), type), field(say('المنطقة', 'Area'), area), field(say('عمر الطفل', 'Age of the child'), years),
                    h('button', { class: 'btn' }, say('ابحث', 'Search')))),
            h('ul', { class: 'kinds' }, Object.entries(TYPES).map(([key, t]) => h('li', {},
                h('a', { href: `#places/${key}`, class: `tint-${key}` }, picture(t.pic),
                    h('span', {}, h('strong', {}, word(t.many)), h('small', {}, count(shownListings().filter((l) => l.type === key).length, key === 'sitter' ? 'sitter' : 'place')))))))),
        featured.length > 0 && h('section', { class: 'featured' },
            h('div', { class: 'head' }, h('h2', {}, say('أماكن مميزة', 'Featured places')), h('a', { href: '#places' }, say('كل الأماكن', 'All places'))),
            h('div', { class: 'tiles' }, featured.map((l) => h('article', { class: 'tile' }, pictureBox(l),
                h('div', {}, h('h3', {}, toPlace(l)), h('p', { class: 'meta' }, where(l)), h('p', { class: 'price' }, price(l.packs[0])), rating(l)))))),
        h('div', { class: 'offer' },
            h('div', {}, h('h2', {}, say('خصم 25% على النوادي الصيفية', '25% off the summer clubs')),
                h('p', {}, say('اكتب الرمز SUMMER25 في صفحة الحجز ليحسب لك الخصم.', 'Enter the code SUMMER25 when you book, and it comes off the price.'))),
            h('a', { class: 'btn', href: '#places/club' }, say('شاهد النوادي الصيفية', 'See the summer clubs')))
    ];
}

// ---------- the list of places ----------
const fits = (l) => (!filter.type || l.type === filter.type) && (!filter.area || l.area === filter.area) && (!filter.bus || l.has.includes('bus'))
    && (filter.age === '' || (Number(filter.age) >= Math.floor(l.ages[0]) && Number(filter.age) <= l.ages[1]))
    && (!filter.text || `${l.ar} ${l.en}`.toLowerCase().includes(filter.text.trim().toLowerCase()));
const ORDER = {
    featured: (a, b) => isFeatured(b) - isFeatured(a),
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    low: (a, b) => a.packs[0].price - b.packs[0].price,
    high: (a, b) => b.packs[0].price - a.packs[0].price
};

function places(type) {
    if (Object.hasOwn(TYPES, type || '')) {
        Object.assign(filter, { text: '', type, area: '', age: '', bus: false });
        history.replaceState(null, '', '#places');
    }
    const total = h('p', { class: 'meta', role: 'status' });
    const results = h('div', {});
    const update = () => {
        const found = shownListings().filter(fits).sort(ORDER[filter.sort]);
        total.textContent = found.length ? count(found.length, filter.type === 'sitter' ? 'sitter' : 'place') : '';
        results.replaceChildren(found.length ? h('ul', {}, found.map(row)) : h('div', { class: 'empty' },
            h('p', {}, say('لا يوجد مكان بهذه الشروط، فجرب منطقة أخرى أو عمرا آخر.', 'No place matches. Try another area or another age.')),
            h('button', { type: 'button', class: 'btn', on: { click: () => { Object.assign(filter, { text: '', type: '', area: '', age: '', bus: false }); draw(); } } }, say('امسح الشروط', 'Clear the filters'))));
    };
    const control = (tag, key, props, ...kids) => h(tag, { value: filter[key], ...props, on: { input: (e) => { filter[key] = e.target.value; update(); } } }, ...kids);
    const form = h('form', { class: 'filters', 'aria-label': say('شروط البحث', 'Filters'), on: { submit: (e) => e.preventDefault() } },
        h('div', { class: 'wide' }, field(say('ابحث بالاسم', 'Search by name'), control('input', 'text', { type: 'search' }))),
        field(say('النوع', 'Type'), control('select', 'type', {}, typeOptions())),
        field(say('المنطقة', 'Area'), control('select', 'area', {}, areaOptions())),
        field(say('عمر الطفل', 'Age of the child'), control('select', 'age', {}, ageOptions())),
        field(say('الترتيب', 'Order'), control('select', 'sort', {}, options([['featured', say('المميزة أولا', 'Featured first')], ['rating', say('الأعلى تقييما', 'Highest rated')], ['low', say('الأقل سعرا', 'Lowest price')], ['high', say('الأعلى سعرا', 'Highest price')]]))),
        h('label', { class: 'check wide' }, h('input', { type: 'checkbox', checked: filter.bus, on: { change: (e) => { filter.bus = e.target.checked; update(); } } }), say('فيها توصيل', 'With transport')));
    update();
    return [h('div', { class: 'head' }, heading(say('الأماكن', 'Places')), total), h('div', { class: 'shelf' }, form, results)];
}

function saved() {
    const list = shownListings().filter(isSaved);
    return [h('div', { class: 'head' }, heading(say('المحفوظة', 'Saved places'))),
        list.length ? h('ul', {}, list.map(row)) : empty(say('لم تحفظ مكانا بعد، فاضغط القلب بجانب المكان الذي يعجبك لتجده هنا.', 'Nothing saved yet. Press the heart beside a place you like and you will find it here.'), say('شاهد الأماكن', 'See the places'), '#places')];
}

// ---------- one place ----------
const HOURS = {
    nursery: { ar: 'من الأحد إلى الخميس، من 7:30 صباحا إلى 2:00 ظهرا', en: 'Sunday to Thursday, 7:30 am to 2:00 pm' },
    club: { ar: 'من الأحد إلى الخميس، من 8:00 صباحا إلى 1:00 ظهرا', en: 'Sunday to Thursday, 8:00 am to 1:00 pm' },
    activity: { ar: 'من الأحد إلى الخميس، من 4:00 عصرا إلى 8:00 مساء', en: 'Sunday to Thursday, 4:00 pm to 8:00 pm' },
    sitter: { ar: 'في الموعد الذي تتفقان عليه', en: 'At the time you agree on' }
};
const missing = () => [heading(say('لا يوجد مكان بهذا الرقم', 'There is no place with this number')), empty(say('ربما أخفي من لوحة الإدارة.', 'It may have been hidden in the admin panel.'), say('كل الأماكن', 'All places'), '#places')];

function place(id) {
    const l = shownListings().find((x) => x.id === Number(id));
    if (!l) return missing();
    const said = allReviews().filter((r) => r.listing === l.id && r.state === 'shown');
    return [
        h('a', { class: 'back', href: '#places' }, say('رجوع إلى الأماكن', 'Back to the places')),
        h('div', { class: 'split' },
            h('div', {}, pictureBox(l),
                h('div', { class: 'head' }, h('div', {}, heading(word(l)), h('p', { class: 'meta' }, where(l)), rating(l)), saveButton(l)),
                h('section', {}, h('p', {}, word(l.about))),
                h('section', {}, h('dl', { class: 'facts' },
                    h('dt', {}, say('الأعمار', 'Ages')), h('dd', {}, ages(l)),
                    h('dt', {}, say('العنوان', 'Address')), h('dd', {}, word(l.place)),
                    h('dt', {}, say('المواعيد', 'Hours')), h('dd', {}, word(HOURS[l.type])))),
                h('section', {}, h('h2', {}, l.type === 'sitter' ? say('ما تقدمه', 'What she offers') : say('المرافق', 'Facilities')),
                    h('ul', { class: 'ticks' }, l.has.map((key) => h('li', {}, picture('tick'), l.type === 'sitter' && key === 'inside' ? say('رعاية في المنزل', 'Care at home') : word(FACILITIES[key]))))),
                said.length > 0 && h('section', {}, h('h2', {}, say('آراء الأهالي', 'Reviews by parents')),
                    said.map((r) => h('div', { class: 'quote' }, h('p', {}, word(r)), h('p', { class: 'rating' }, picture('star'), h('strong', {}, String(r.stars)), h('span', { class: 'meta' }, word(PARENTS[r.parent]))))))),
            h('aside', { class: 'panel' }, h('h2', {}, say('الأسعار', 'Prices')),
                h('dl', { class: 'lines' }, l.packs.map((p) => h('div', {}, h('dt', {}, word(p)), h('dd', {}, price(p))))),
                h('button', { type: 'button', class: 'btn', on: { click: () => withAccount(() => go(`book/${l.id}`)) } }, say('احجز', 'Book')),
                h('button', { type: 'button', class: 'btn line', on: { click: () => toast(say('المكان وهمي، فلا يوجد رقم للتواصل معه.', 'The place is made up, so there is no number to call.')) } }, say('تواصل', 'Contact'))))
    ];
}

// ---------- booking ----------
let draft = {};
function book(id) {
    const l = shownListings().find((x) => x.id === Number(id));
    if (!l) return missing();
    if (!memory.signed) return [heading(say('الحجز', 'Booking')), signFirst(say('ادخل إلى حسابك حتى تحجز.', 'Sign in to book.'))];
    if (draft.listing !== l.id) draft = { listing: l.id, pick: 0, kid: 0, start: isoDay(inDays(7)), code: '', off: 0, typed: '', pay: 'debit' };

    const kids = kidsOf(0);
    const cost = h('dl', { class: 'lines' });
    const note = h('small', { role: 'status' });
    const problem = h('p', { class: 'error', role: 'alert' });
    const tooOld = () => { const kid = kids[draft.kid]; return kid.age < Math.floor(l.ages[0]) || kid.age > l.ages[1]; };
    const update = () => {
        const full = l.packs[draft.pick].price;
        const total = amount({ ...draft, listing: l.id });
        const line = (name, value) => h('div', {}, h('dt', {}, name), h('dd', {}, value));
        cost.replaceChildren(line(say('السعر', 'Price'), money(full)), ...(draft.off ? [line(say(`خصم ${draft.off}%`, `${draft.off}% off`), money(Math.round((full - total) * 1000) / 1000))] : []), line(say('المجموع', 'Total'), money(total)));
        const kid = kids[draft.kid];
        problem.textContent = tooOld() ? say(`عمر ${word(kid)} ${age(kid.age)}، والأعمار المقبولة ${ages(l)}.`, `${word(kid)} is ${age(kid.age)} old, and the ages here are ${ages(l).toLowerCase()}.`) : '';
    };
    const tryCode = () => {
        const code = allCodes().find((c) => c.code === draft.typed.trim().toUpperCase());
        const no = !draft.typed.trim() ? say('اكتب الرمز أولا.', 'Type the code first.')
            : !code ? say('لا يوجد رمز بهذا الاسم.', 'There is no such code.')
            : !code.on ? say('انتهت مدة هذا الرمز.', 'This code has ended.')
            : code.only && code.only !== l.type ? say('هذا الرمز للنوادي الصيفية فقط.', 'This code is for the summer clubs only.')
            : code.code === 'NEWUSER' && allBookings().some((b) => b.parent === 0) ? say('هذا الرمز لأول حجز في الحساب، ولحسابك حجوزات سابقة.', 'This code is for the first booking of an account, and yours has earlier bookings.') : '';
        Object.assign(draft, no ? { code: '', off: 0 } : { code: code.code, off: code.off });
        note.textContent = no || say(`خصمنا ${code.off}% من السعر.`, `${code.off}% off the price.`);
        note.className = no ? 'error' : '';
        update();
    };
    const send = (e) => {
        e.preventDefault();
        if (tooOld()) return;
        if (!isActive(0)) { toast(say('هذا الحساب موقوف من لوحة الإدارة.', 'This account is blocked in the admin panel.')); return; }
        const { listing: at, pick, kid, start, code, off, pay } = draft;
        const no = Math.max(...allBookings().map((b) => b.no)) + 1;
        memory.bookings.unshift({ no, parent: 0, listing: at, pick, kid, start, code, off, pay, state: 'waiting' });
        keep();
        draft = {};
        go(`booked/${no}`);
    };
    const pays = Object.entries(PAYMENTS).filter(([key]) => key !== 'cash' || memory.cash);
    const radio = (name, value, checked, change, ...text) => h('label', { class: 'choice' }, h('input', { type: 'radio', name, value: String(value), checked, on: { change } }), ...text);
    const typed = h('input', { type: 'text', autocomplete: 'off', value: draft.typed, on: { input: (e) => { draft.typed = e.target.value; }, keydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); tryCode(); } } } });
    update();
    return [
        h('a', { class: 'back', href: `#place/${l.id}` }, say(`رجوع إلى ${word(l)}`, `Back to ${word(l)}`)),
        h('form', { class: 'split', on: { submit: send } },
            h('div', { class: 'form' }, heading(say('الحجز', 'Booking')),
                h('fieldset', {}, h('legend', {}, say('الباقة', 'Package')), l.packs.map((p, i) => radio('pack', i, i === draft.pick, () => { draft.pick = i; update(); }, h('span', {}, word(p)), h('span', {}, price(p))))),
                h('div', {}, h('div', { class: 'pairs' },
                    field(say('الطفل', 'Child'), h('select', { value: String(draft.kid), on: { change: (e) => { draft.kid = Number(e.target.value); update(); } } }, options(kids.map((k, i) => [String(i), pair(word(k), age(k.age))])))),
                    field(say('يوم البداية', 'First day'), h('input', { type: 'date', required: true, min: isoDay(inDays(1)), max: isoDay(inDays(365)), value: draft.start, on: { change: (e) => { draft.start = e.target.value; } } }))), problem),
                h('div', {}, h('div', { class: 'with-button' }, field(say('رمز الخصم', 'Discount code'), typed), h('button', { type: 'button', class: 'btn line', on: { click: tryCode } }, say('احسب الخصم', 'Apply'))), note),
                h('fieldset', {}, h('legend', {}, say('الدفع', 'Payment')), pays.map(([key, p]) => radio('pay', key, key === draft.pay, () => { draft.pay = key; }, h('span', {}, word(p)))))),
            h('aside', { class: 'panel' }, h('h2', {}, word(l)), h('p', { class: 'meta' }, where(l)), cost,
                h('button', { class: 'btn' }, say('أكد الحجز', 'Confirm the booking')),
                h('p', { class: 'meta' }, say('لا يؤخذ منك مبلغ، فهذا نموذج تجريبي.', 'Nothing is charged. This is a demo.'))))
    ];
}

function booked(no) {
    const b = allBookings().find((x) => x.no === Number(no) && x.parent === 0);
    if (!b) return bookings();
    const l = listing(b.listing);
    return [h('div', { class: 'empty' }, heading(say('سجلنا طلبك', 'Your request is in')),
        h('p', {}, say(`رقم الحجز ${b.no} في ${word(l)}، ويبدأ يوم ${day(b.date)}، والمبلغ ${money(amount(b))}.`, `Booking ${b.no} at ${word(l)}, from ${day(b.date)}, for ${money(amount(b))}.`)),
        h('p', {}, say('حالته الآن بانتظار الموافقة، ولترى الجهة الأخرى افتح لوحة الإدارة واقبله، ثم ارجع إلى حجوزاتك.', 'It is waiting for approval. To see the other side, open the admin panel, approve it, then come back to your bookings.')),
        h('a', { class: 'btn', href: '#bookings' }, say('حجوزاتي', 'My bookings')))];
}

function bookings() {
    const title = h('div', { class: 'head' }, heading(say('حجوزاتي', 'My bookings')));
    if (!memory.signed) return [title, signFirst(say('ادخل إلى حسابك لترى حجوزاتك.', 'Sign in to see your bookings.'))];
    const mine = allBookings().filter((b) => b.parent === 0).sort((a, b) => b.date - a.date);
    return [title, h('ul', {}, mine.map((b) => {
        const l = listing(b.listing);
        const kid = kidsOf(0)[b.kid];
        const item = h('li', { class: 'booking' }, pictureBox(l),
            h('div', {}, h('h2', {}, toPlace(l)), h('p', { class: 'meta' }, `${pair(word(l.packs[b.pick]), word(kid))}${say('، من ', ', from ')}${day(b.date)}`), h('p', { class: 'meta' }, say(`رقم الحجز ${b.no}`, `Booking ${b.no}`))),
            h('div', { class: 'side' }, h('p', { class: `state state-${b.state}` }, word(STATES[b.state])), h('p', { class: 'price' }, money(amount(b)))));
        if (['waiting', 'confirmed'].includes(b.state) && b.date > new Date()) {
            item.lastChild.append(h('button', { type: 'button', class: 'link', on: { click: () => { memory.states[b.no] = 'cancelled'; keep(); draw(); toast(say(`ألغينا الحجز ${b.no}`, `Booking ${b.no} is cancelled`)); } } }, say('إلغاء الحجز', 'Cancel')));
        }
        if (b.state === 'done' && !allReviews().some((r) => r.parent === 0 && r.listing === l.id)) {
            const button = h('button', { type: 'button', class: 'link', on: { click: () => { button.remove(); item.append(reviewForm(l)); item.querySelector('textarea').focus(); } } }, say('اكتب رأيك', 'Write a review'));
            item.lastChild.append(button);
        }
        return item;
    }))];
}
function reviewForm(l) {
    const text = h('textarea', { required: true, maxLength: 300 });
    let stars = 5;
    const send = (e) => {
        e.preventDefault();
        memory.reviews.unshift({ parent: 0, listing: l.id, stars, text: text.value.trim() });
        keep();
        draw();
        toast(say('وصل رأيك، ويظهر في صفحة المكان بعد الموافقة عليه.', 'Your review is in. It shows on the page of the place once it is approved.'));
    };
    return h('form', { on: { submit: send } },
        h('fieldset', {}, h('legend', { class: 'meta' }, say('التقييم من 5', 'Stars out of 5')), h('div', { class: 'stars' }, [1, 2, 3, 4, 5].map((n) => h('label', { class: 'check' }, h('input', { type: 'radio', name: 'stars', value: String(n), checked: n === 5, on: { change: () => { stars = n; } } }), String(n))))),
        field(say('رأيك', 'Your review'), text), h('div', {}, h('button', { class: 'btn' }, say('أرسل', 'Send'))));
}

// ---------- the account ----------
const HELP = [
    { ar: ['هل يصل حجزي إلى مكان حقيقي؟', 'لا، فالأماكن وهمية والطلب لا يخرج من متصفحك.'], en: ['Does my booking reach a real place?', 'No. The places are made up and the request does not leave your browser.'] },
    { ar: ['أين تحفظ الحجوزات والأماكن المحفوظة؟', 'في هذا التبويب وحده، وتزول حين تغلقه.'], en: ['Where are bookings and saved places kept?', 'In this tab only. They go when you close it.'] },
    { ar: ['كيف أرى الطلب من جهة الإدارة؟', 'احجز مكانا ثم افتح لوحة الإدارة من أسفل الصفحة، وحين تقبل الطلب هناك تتغير حالته في حجوزاتك.'], en: ['How do I see a request from the admin side?', 'Book a place, then open the admin panel from the foot of the page. When you approve the request there, its state changes in your bookings.'] },
    { ar: ['هل للتطبيق نسخة على الهاتف؟', 'لا، فالموجود هو هذا النموذج في المتصفح، ومعه على GitHub تصميم قاعدة البيانات ونماذجها بلغة Dart.'], en: ['Is there a version for phones?', 'No. There is this demo in the browser, and on GitHub the design of the database with its models in Dart.'] }
];
const signFirst = (text) => h('div', { class: 'empty' }, h('p', {}, text), h('button', { type: 'button', class: 'btn', on: { click: () => withAccount(draw) } }, say('ادخل', 'Sign in')));

function account() {
    const help = h('section', {}, h('h2', {}, say('أسئلة عن النموذج', 'Questions about the demo')), HELP.map((q) => h('details', {}, h('summary', {}, word(q)[0]), h('p', {}, word(q)[1]))));
    const title = h('div', { class: 'head' }, heading(say('حسابي', 'My account')));
    if (!memory.signed) return [title, h('div', { class: 'account' }, signFirst(say('ادخل إلى الحساب التجريبي لترى الأطفال والإشعارات ورموز الخصم.', 'Sign in to the demo account to see the children, the notices and the discount codes.')), help)];

    const name = h('input', { type: 'text', required: true, maxLength: 30, autocomplete: 'off' });
    const years = h('select', { value: '4' }, ageOptions().slice(1));
    const add = (e) => { e.preventDefault(); memory.kids.push({ ar: name.value.trim(), en: name.value.trim(), age: Number(years.value) }); keep(); draw(); };
    title.append(h('button', { type: 'button', class: 'link', on: { click: () => { memory.signed = false; keep(); draw(); } } }, say('خروج', 'Sign out')));
    return [title, h('div', { class: 'account' },
        h('section', {}, h('h2', {}, say(`أطفال ${word(PARENTS[0])}`, `The children of ${word(PARENTS[0])}`)),
            h('ul', { class: 'list' }, kidsOf(0).map((kid) => h('li', {}, h('span', {}, word(kid)), h('span', { class: 'meta' }, age(kid.age))))),
            h('form', { class: 'add', on: { submit: add } }, field(say('اسم الطفل', 'Name of the child'), name), field(say('العمر', 'Age'), years), h('button', { class: 'btn line' }, say('أضف', 'Add')))),
        h('section', {}, h('h2', {}, say('الإشعارات', 'Notices')),
            h('ul', { class: 'list' }, allNotices().map((n) => h('li', {}, n.unread ? h('strong', {}, word(n)) : h('span', {}, word(n)), h('span', { class: 'meta' }, day(inDays(n.days))))))),
        h('section', {}, h('h2', {}, say('رموز الخصم', 'Discount codes')),
            h('ul', { class: 'list codes' }, allCodes().filter((c) => c.on).map((c) => h('li', {}, h('span', {}, h('strong', {}, c.code), ' ', word(c)), h('span', {}, `${c.off}%`))))),
        help)];
}

// ---------- signing in: any number, then any four digits ----------
const sign = document.getElementById('sign');
let afterSign = () => {};
function withAccount(then) {
    if (memory.signed) { then(); return; }
    afterSign = then;
    askNumber();
    sign.showModal();
}
const enter = () => { memory.signed = true; keep(); sign.close(); afterSign(); toast(say(`دخلت بالحساب التجريبي ${word(PARENTS[0])}`, `You are signed in as ${word(PARENTS[0])}, the demo account`)); };
const signBox = (title, text, label, control, button, submit) => sign.replaceChildren(h('form', { on: { submit: (e) => { e.preventDefault(); submit(); } } },
    h('div', {}, h('h2', { id: 'sign-title' }, title), h('p', {}, text)), field(label, control),
    h('div', { class: 'go' }, h('button', { class: 'btn' }, button), h('button', { type: 'button', class: 'link', on: { click: enter } }, say('ادخل بالحساب التجريبي مباشرة', 'Go straight to the demo account')), h('button', { type: 'button', class: 'link', on: { click: () => sign.close() } }, say('إغلاق', 'Close')))));
function askNumber() {
    signBox(say('الدخول', 'Sign in'), say('اكتب أي رقم من 8 خانات، فالرقم لا يرسل ولا يحفظ.', 'Type any 8 digits. The number is not sent and not kept.'),
        say('رقم الهاتف', 'Phone number'), h('input', { type: 'text', inputMode: 'numeric', pattern: '[0-9]{8}', maxLength: 8, required: true, autocomplete: 'off', dir: 'ltr', title: say('8 أرقام', '8 digits') }), say('أرسل الرمز', 'Send the code'), askCode);
}
function askCode() {
    signBox(say('رمز الدخول', 'The code'), say('لن تصلك رسالة لأن هذا نموذج تجريبي، فاكتب أي 4 أرقام.', 'No message will come, this is a demo. Type any 4 digits.'),
        say('الرمز', 'Code'), h('input', { type: 'text', inputMode: 'numeric', pattern: '[0-9]{4}', maxLength: 4, required: true, autocomplete: 'off', dir: 'ltr', title: say('4 أرقام', '4 digits') }), say('ادخل', 'Sign in'), enter);
    sign.querySelector('input').focus();
}

// ---------- drawing the page ----------
const PARTS = { home, places, saved, place, book, booked, bookings, account };
function draw() {
    const [name, id] = location.hash.slice(1).split('/');
    const part = Object.hasOwn(PARTS, name) ? name : 'home';
    view.replaceChildren(...PARTS[part](id).filter(Boolean));
    const now = tabOf[part] || part;
    document.querySelector('.tabs').replaceChildren(...TABS.map(([key, icon, ar, en]) => h('a', { href: `#${key}`, 'data-tab': key, 'aria-current': key === now ? 'page' : null }, picture(icon), h('span', {}, say(ar, en)))));
    const title = view.querySelector('h1').textContent;
    document.title = part === 'home' ? say('وين: أماكن الأطفال في الكويت', 'Wain: places for children in Kuwait') : say(`${title} | وين`, `${title} | Wain`);
}
addEventListener('hashchange', () => { draw(); scrollTo(0, 0); view.querySelector('h1').focus({ preventScroll: true }); });
document.getElementById('lang-btn').addEventListener('click', () => switchLanguage(draw));
dress();
draw();
