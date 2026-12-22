// The sample data of the demo, shared by the page of the parents and the admin panel.
// Every place, person and booking here is made up, and there are no phone numbers.
const TYPES = {
    nursery: { ar: 'حضانة', en: 'Nursery', many: { ar: 'الحضانات', en: 'Nurseries' }, pic: 'blocks' },
    club: { ar: 'ناد صيفي', en: 'Summer club', many: { ar: 'النوادي الصيفية', en: 'Summer clubs' }, pic: 'club' },
    activity: { ar: 'نشاط', en: 'Activity', many: { ar: 'الأنشطة', en: 'Activities' }, pic: 'ball' },
    sitter: { ar: 'مربية', en: 'Babysitter', many: { ar: 'المربيات', en: 'Babysitters' }, pic: 'care' }
};

const AREAS = {
    capital: { ar: 'العاصمة', en: 'Capital' },
    hawalli: { ar: 'حولي', en: 'Hawalli' },
    salmiya: { ar: 'السالمية', en: 'Salmiya' },
    farwaniya: { ar: 'الفروانية', en: 'Farwaniya' },
    sabah: { ar: 'صباح السالم', en: 'Sabah Al Salem' },
    jahra: { ar: 'الجهراء', en: 'Jahra' }
};

const FACILITIES = {
    pool: { ar: 'مسبح', en: 'Pool' },
    play: { ar: 'ساحة لعب', en: 'Play area' },
    cool: { ar: 'تكييف', en: 'Air conditioning' },
    meals: { ar: 'وجبات', en: 'Meals' },
    bus: { ar: 'توصيل', en: 'Transport' },
    parking: { ar: 'مواقف سيارات', en: 'Parking' },
    cameras: { ar: 'كاميرات', en: 'Cameras' },
    aid: { ar: 'إسعافات أولية', en: 'First aid' },
    wifi: { ar: 'إنترنت', en: 'Wi-Fi' },
    outside: { ar: 'في الهواء الطلق', en: 'Outdoors' },
    inside: { ar: 'داخل مبنى', en: 'Indoors' }
};

const UNITS = {
    month: { ar: 'في الشهر', en: 'a month' },
    week: { ar: 'في الأسبوع', en: 'a week' },
    day: { ar: 'في اليوم', en: 'a day' },
    hour: { ar: 'في الساعة', en: 'an hour' },
    night: { ar: 'في الليلة', en: 'a night' },
    course: { ar: 'للدورة', en: 'a course' },
    once: { ar: 'للحصة', en: 'a session' }
};

const pack = (ar, en, price, unit) => ({ ar, en, price, unit });

const LISTINGS = [
    { id: 1, type: 'club', pic: 'club', ar: 'نادي الصيف المرح', en: 'Fun Summer Club', area: 'salmiya', place: { ar: 'السالمية، شارع عمان', en: 'Salmiya, Oman Street' }, about: { ar: 'ناد صيفي للأطفال من 4 إلى 12 سنة، في يومه رياضة وفن وعلوم ولعب، ولكل فئة عمرية مشرفوها.', en: 'A summer club for ages 4 to 12, with sport, art, science and play every day and supervisors for each age group.' }, packs: [pack('شهر كامل', 'Full month', 120, 'month'), pack('أسبوع', 'One week', 40, 'week'), pack('يوم', 'One day', 8, 'day')], ages: [4, 12], rating: 4.8, reviews: 234, has: ['pool', 'play', 'cool', 'meals', 'bus', 'cameras'], featured: true },
    { id: 2, type: 'nursery', pic: 'blocks', ar: 'حضانة أطفال النور', en: 'Al Noor Nursery', area: 'hawalli', place: { ar: 'حولي، شارع تونس', en: 'Hawalli, Tunis Street' }, about: { ar: 'حضانة على منهج مونتيسوري للأطفال من 6 أشهر إلى 4 سنوات.', en: 'A nursery that follows the Montessori method, for children from 6 months to 4 years.' }, packs: [pack('يوم كامل', 'Full day', 180, 'month'), pack('نصف يوم', 'Half day', 100, 'month')], ages: [0.5, 4], rating: 4.9, reviews: 456, has: ['cool', 'meals', 'cameras', 'aid', 'inside', 'play'], featured: true },
    { id: 3, type: 'activity', pic: 'swim', ar: 'أكاديمية السباحة', en: 'Swimming Academy', area: 'sabah', place: { ar: 'صباح السالم، القطعة 3', en: 'Sabah Al Salem, Block 3' }, about: { ar: 'دروس سباحة في مسبح داخلي مدفأ، ويبدأ كل طفل مع مجموعة في مستواه.', en: 'Swimming lessons in a heated indoor pool. Each child starts with a group of the same level.' }, packs: [pack('8 حصص', '8 sessions', 45, 'course'), pack('4 حصص', '4 sessions', 25, 'course'), pack('حصة واحدة', 'One session', 8, 'once')], ages: [3, 16], rating: 4.7, reviews: 189, has: ['pool', 'cool', 'parking', 'cameras', 'inside'], featured: true },
    { id: 4, type: 'club', pic: 'tent', ar: 'معسكر المغامرات', en: 'Adventure Camp', area: 'farwaniya', place: { ar: 'الفروانية، القطعة 1', en: 'Farwaniya, Block 1' }, about: { ar: 'رحلات وتسلق وفنون دفاع عن النفس وورش عمل، للأطفال من 6 إلى 14 سنة.', en: 'Trips, climbing, martial arts and workshops, for ages 6 to 14.' }, packs: [pack('شهر كامل', 'Full month', 95, 'month'), pack('أسبوع', 'One week', 30, 'week')], ages: [6, 14], rating: 4.6, reviews: 167, has: ['outside', 'play', 'meals', 'bus', 'parking'], featured: false },
    { id: 5, type: 'nursery', pic: 'sprout', ar: 'حضانة براعم المستقبل', en: 'Future Buds Nursery', area: 'capital', place: { ar: 'شرق، القطعة 2', en: 'Sharq, Block 2' }, about: { ar: 'حضانة بالعربية والإنجليزية، تعتني بلغة الطفل ومهاراته الأولى.', en: 'A nursery in Arabic and English that looks after a child’s language and first skills.' }, packs: [pack('يوم كامل', 'Full day', 200, 'month'), pack('نصف يوم', 'Half day', 130, 'month')], ages: [1, 4], rating: 4.5, reviews: 98, has: ['cool', 'meals', 'cameras', 'aid', 'inside', 'wifi', 'bus'], featured: false },
    { id: 6, type: 'sitter', pic: 'care', ar: 'أم سارة', en: 'Um Sarah', area: 'hawalli', place: { ar: 'حولي، الجابرية', en: 'Hawalli, Jabriya' }, about: { ar: 'خبرتها 15 سنة في رعاية الرضع والأطفال، وتأتي بالساعة أو باليوم.', en: 'Fifteen years of caring for babies and children, by the hour or the day.' }, packs: [pack('ساعة', 'One hour', 3, 'hour'), pack('يوم كامل', 'Full day', 20, 'day'), pack('مبيت', 'Overnight', 30, 'night')], ages: [0, 10], rating: 4.9, reviews: 87, has: ['inside', 'aid'], featured: false },
    { id: 7, type: 'activity', pic: 'robot', ar: 'مركز الروبوتات والبرمجة', en: 'Robotics and Coding Centre', area: 'salmiya', place: { ar: 'السالمية، القطعة 4', en: 'Salmiya, Block 4' }, about: { ar: 'يتعلم الطفل البرمجة بلغتي Scratch وPython، ثم يصنع روبوتا يعمل بلوحة Arduino.', en: 'Children learn to program in Scratch and Python, then build a robot that runs on an Arduino board.' }, packs: [pack('دورة من 8 حصص', 'Course of 8 sessions', 60, 'course'), pack('حصة تجريبية', 'Trial session', 5, 'once')], ages: [7, 16], rating: 4.8, reviews: 145, has: ['cool', 'wifi', 'inside', 'parking'], featured: false },
    { id: 8, type: 'activity', pic: 'paint', ar: 'استوديو الفنون للأطفال', en: 'Kids Art Studio', area: 'jahra', place: { ar: 'الجهراء، القطعة 6', en: 'Jahra, Block 6' }, about: { ar: 'رسم ونحت وفخار، وفي آخر السنة معرض لأعمال الأطفال.', en: 'Drawing, sculpture and pottery, with an exhibition of the children’s work at the end of the year.' }, packs: [pack('8 حصص', '8 sessions', 35, 'month'), pack('حصة واحدة', 'One session', 6, 'once')], ages: [4, 14], rating: 4.4, reviews: 76, has: ['cool', 'inside', 'parking'], featured: false },
    { id: 9, type: 'club', pic: 'medal', ar: 'معسكر الرياضة', en: 'Sports Camp', area: 'capital', place: { ar: 'العاصمة', en: 'Capital' }, about: { ar: 'كرة قدم وسباحة وكاراتيه، ولكل لعبة مدربها.', en: 'Football, swimming and karate, each with its own coach.' }, packs: [pack('شهر كامل', 'Full month', 85, 'month')], ages: [5, 15], rating: 4.7, reviews: 312, has: ['outside', 'pool', 'meals', 'bus'], featured: true },
    { id: 10, type: 'nursery', pic: 'crown', ar: 'حضانة الأميرات', en: 'Princesses Nursery', area: 'sabah', place: { ar: 'صباح السالم', en: 'Sabah Al Salem' }, about: { ar: 'حضانة للبنات من سنة إلى 5 سنوات، على المنهج البريطاني.', en: 'A nursery for girls from 1 to 5 years, on the British curriculum.' }, packs: [pack('يوم كامل', 'Full day', 220, 'month')], ages: [1, 5], rating: 4.8, reviews: 198, has: ['cool', 'meals', 'cameras', 'aid', 'inside', 'bus'], featured: false },
    { id: 11, type: 'activity', pic: 'pot', ar: 'نادي الطبخ', en: 'Cooking Club', area: 'salmiya', place: { ar: 'السالمية', en: 'Salmiya' }, about: { ar: 'ورش يعد فيها الأطفال طعامهم بأيديهم مع طاه.', en: 'Workshops where children make their own food with a chef.' }, packs: [pack('4 حصص', '4 sessions', 30, 'course')], ages: [5, 14], rating: 4.6, reviews: 89, has: ['cool', 'inside'], featured: false },
    { id: 12, type: 'sitter', pic: 'care', ar: 'ماريا', en: 'Maria', area: 'farwaniya', place: { ar: 'الفروانية', en: 'Farwaniya' }, about: { ar: 'خبرتها 10 سنوات، ومعها شهادة في الإسعافات الأولية.', en: 'Ten years of experience and a certificate in first aid.' }, packs: [pack('ساعة', 'One hour', 3.5, 'hour'), pack('يوم كامل', 'Full day', 25, 'day')], ages: [0, 8], rating: 4.7, reviews: 63, has: ['inside', 'aid'], featured: false },
    { id: 13, type: 'activity', pic: 'ball', ar: 'أكاديمية كرة القدم', en: 'Football Academy', area: 'farwaniya', place: { ar: 'الفروانية', en: 'Farwaniya' }, about: { ar: 'تدريب على كرة القدم من سن 4 إلى 16، ومباريات في بطولات محلية.', en: 'Football training from age 4 to 16, with matches in local tournaments.' }, packs: [pack('شهر كامل', 'Full month', 50, 'month')], ages: [4, 16], rating: 4.9, reviews: 567, has: ['outside', 'parking', 'bus'], featured: true },
    { id: 14, type: 'club', pic: 'stage', ar: 'معسكر المبدعين', en: 'Creators Camp', area: 'hawalli', place: { ar: 'حولي', en: 'Hawalli' }, about: { ar: 'رسم وموسيقى ومسرح للأطفال من 4 إلى 12 سنة.', en: 'Art, music and theatre for ages 4 to 12.' }, packs: [pack('شهر كامل', 'Full month', 75, 'month')], ages: [4, 12], rating: 4.5, reviews: 124, has: ['cool', 'inside', 'meals'], featured: false },
    { id: 15, type: 'nursery', pic: 'bird', ar: 'حضانة العصفورة', en: 'Little Bird Nursery', area: 'jahra', place: { ar: 'الجهراء', en: 'Jahra' }, about: { ar: 'حضانة منزلية صغيرة لا يزيد أطفالها على 8.', en: 'A small home nursery with no more than 8 children.' }, packs: [pack('يوم كامل', 'Full day', 100, 'month')], ages: [0.5, 3], rating: 4.3, reviews: 34, has: ['cool', 'inside', 'meals'], featured: false }
];

const COUPONS = [
    { code: 'SUMMER25', off: 25, ar: 'خصم على النوادي الصيفية', en: 'Off the summer clubs', only: 'club', used: 45, on: true },
    { code: 'WAIN10', off: 10, ar: 'خصم على أي حجز', en: 'Off any booking', used: 88, on: true },
    { code: 'NEWUSER', off: 20, ar: 'خصم لأول حجز في الحساب', en: 'Off the first booking of an account', used: 31, on: true },
    { code: 'FIRST50', off: 50, ar: 'خصم انتهت مدته', en: 'An offer that has ended', used: 60, on: false }
];

const PARENTS = [
    { ar: 'أم يوسف', en: 'Um Yousef', kids: [{ ar: 'يوسف', en: 'Yousef', age: 8 }, { ar: 'مريم', en: 'Maryam', age: 3 }], on: true },
    { ar: 'أبو بدر', en: 'Abu Badr', kids: [{ ar: 'بدر', en: 'Badr', age: 7 }], on: true },
    { ar: 'أم نورة', en: 'Um Noura', kids: [{ ar: 'نورة', en: 'Noura', age: 2 }], on: true },
    { ar: 'أم جاسم', en: 'Um Jassim', kids: [{ ar: 'جاسم', en: 'Jassim', age: 10 }, { ar: 'لطيفة', en: 'Latifa', age: 6 }], on: true },
    { ar: 'أبو فهد', en: 'Abu Fahad', kids: [{ ar: 'فهد', en: 'Fahad', age: 12 }], on: false }
];

const STATES = {
    waiting: { ar: 'بانتظار الموافقة', en: 'Waiting for approval' },
    confirmed: { ar: 'مؤكد', en: 'Confirmed' },
    done: { ar: 'انتهى', en: 'Finished' },
    rejected: { ar: 'مرفوض', en: 'Rejected' },
    cancelled: { ar: 'ملغى', en: 'Cancelled' }
};

const PAYMENTS = {
    debit: { ar: 'بطاقة السحب الآلي', en: 'Debit card' },
    credit: { ar: 'بطاقة ائتمان', en: 'Credit card' },
    apple: { ar: 'Apple Pay', en: 'Apple Pay' },
    cash: { ar: 'نقدا عند الوصول', en: 'Cash on arrival' }
};

// who booked, whose child, which place and package, and when it begins, counted in days from today
const booking = (no, parent, kid, listing, pick, days, state, pay) => ({ no, parent, kid, listing, pick, days, state, pay });
const BOOKINGS = [
    booking(1012, 0, 0, 1, 0, 12, 'confirmed', 'debit'),
    booking(1011, 2, 0, 2, 0, 9, 'waiting', 'credit'),
    booking(1010, 0, 1, 2, 1, 6, 'waiting', 'debit'),
    booking(1009, 1, 0, 7, 0, 4, 'confirmed', 'debit'),
    booking(1008, 3, 0, 13, 0, 2, 'confirmed', 'cash'),
    booking(1007, 3, 1, 8, 0, 1, 'waiting', 'debit'),
    booking(1006, 4, 0, 4, 1, -3, 'cancelled', 'credit'),
    booking(1005, 1, 0, 9, 0, -11, 'confirmed', 'debit'),
    booking(1004, 0, 0, 3, 0, -34, 'done', 'debit'),
    booking(1003, 2, 0, 6, 1, -36, 'done', 'cash'),
    booking(1002, 3, 0, 11, 0, -41, 'done', 'credit'),
    booking(1001, 4, 0, 13, 0, -48, 'done', 'debit'),
    booking(1000, 3, 1, 1, 1, -170, 'done', 'debit')
];

const REVIEWS = [
    { parent: 3, listing: 1, stars: 5, ar: 'رجعت لطيفة كل يوم وعندها قصة جديدة، والمشرفون يعرفون الأطفال بأسمائهم.', en: 'Latifa came home with a new story every day, and the supervisors know the children by name.', state: 'shown' },
    { parent: 1, listing: 9, stars: 5, ar: 'المدرب صبور، ويرجع بدر كل يوم وهو يحكي عن المباراة.', en: 'The coach is patient, and Badr comes home every day talking about the match.', state: 'shown' },
    { parent: 4, listing: 13, stars: 4, ar: 'التدريب ممتاز لكن المواقف قليلة وقت المباريات.', en: 'The training is excellent, but parking is short on match days.', state: 'waiting' },
    { parent: 2, listing: 6, stars: 5, ar: 'أم سارة هادئة مع الأطفال وتلتزم بالموعد.', en: 'Um Sarah is calm with children and comes on time.', state: 'waiting' }
];

const NOTICES = [
    { ar: 'تأكد حجزك في نادي الصيف المرح', en: 'Your booking at Fun Summer Club is confirmed', days: 0, unread: true },
    { ar: 'خصم 25% على النوادي الصيفية بالرمز SUMMER25', en: '25% off the summer clubs with the code SUMMER25', days: -1, unread: true },
    { ar: 'كيف كانت أكاديمية السباحة؟ اكتب رأيك فيها', en: 'How was the Swimming Academy? Write a review', days: -3, unread: false }
];
