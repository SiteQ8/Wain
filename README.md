# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Wain

<!-- film -->
![Ten seconds of Wain: a search for a nursery for a three-year-old, a booking at one of them, its approval in the admin panel, and the word Confirmed on the page of the parent](docs/about/flow-en.gif)

A prototype of an app where parents find a nursery or an activity and book it. Its places are made up.

**[Open it](https://siteq8.github.io/Wain/)** | [How it works](https://siteq8.github.io/Wain/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

It has two pages. On one a parent looks for a nursery, a summer club, an activity or a babysitter and books it, and on the other the office approves the request or rejects it. I built it to see what each of the two sees before anybody builds the real app. It runs in the browser, in Arabic and English.

## Demo data

Every place, person, price, rating and booking in the demo is made up, and there are no phone numbers. No booking, payment or message is sent, and nothing you type leaves the browser.

## What you can try

On the parents' page:

- Search by type, area and the age of the child, by name, or for places with transport, then order the results by rating or price.
- Open a place to see its ages, hours, facilities, prices and reviews, and save it for later.
- Sign in with any 8 digits and then any 4, or go straight to the demo account.
- Book a place: choose a package, a child and a first day, then enter a discount code. `SUMMER25` takes 25% off the summer clubs and `WAIN10` takes 10% off anything. `NEWUSER` and `FIRST50` are refused, with the reason.
- Follow your bookings, cancel one that has not started, and review one that has finished.

In the admin panel, linked at the foot of the page:

- Approve or reject the requests that are waiting.
- Choose the featured places and hide others.
- Block an account, show or hide a review, add a discount code or a notice, and turn off cash on arrival.

The two pages share what you change as long as you stay in the same browser tab. Closing the tab brings back the sample data.

## Run it

```bash
git clone https://github.com/SiteQ8/Wain.git
cd Wain
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000. There is nothing to build or install.

## What is in the repository

| Path | What it holds |
|------|---------------|
| `docs/index.html`, `docs/app.js` | The parents' page |
| `docs/admin.html`, `docs/admin.js` | The admin panel |
| `docs/common.js`, `docs/style.css` | What the two pages share: drawings, language, wording of numbers and dates, colours |
| `docs/data.js` | The sample data |
| `docs/about/` | The page that explains the prototype, with its films, drawings and fonts |
| `firebase/firestore-schema.md` | Design of the database on Firestore |
| `firebase/firestore-rules/firestore.rules` | A first draft of its access rules |
| `flutter-app/lib/models/` | Dart models for places, bookings and users |

## What is not built

There is no phone app, no server and no payment. The demo does not use Firebase. The access rules have not been tested, so review them before they guard real data.

<!-- about -->
## The author

Wain is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من وين: بحث عن حضانة لطفلة عمرها 3 سنوات، ثم حجز في إحداها، ثم قبول الطلب من لوحة الإدارة، ثم كلمة مؤكد في صفحة الأم](docs/about/flow.gif)

نموذج لتطبيق يبحث فيه الأهل عن حضانة أو نشاط لأطفالهم ثم يحجزون، وأماكنه مختلقة.

**[افتحها](https://siteq8.github.io/Wain/)** | [شرحها](https://siteq8.github.io/Wain/about/)
<!-- /film-ar -->

للنموذج صفحتان، في الأولى يبحث الأهل عن حضانة أو ناد صيفي أو نشاط أو مربية ثم يحجزون، وفي الثانية لوحة الإدارة التي تقبل الطلب أو ترفضه، وما يتغير في إحداهما يظهر في الأخرى ما دامتا في تبويب واحد.

كل مكان وشخص وسعر وتقييم وحجز فيه مختلق، ولا يرسل منه حجز ولا مبلغ ولا رسالة، وما تكتبه يبقى في متصفحك.

لم يبن له تطبيق للهاتف ولا خادم، وفي المستودع تصميم قاعدة البيانات على Firestore ومسودة تحدد من يقرأ فيها ومن يكتب، ولم تختبر هذه المسودة بعد.

وين من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE).
