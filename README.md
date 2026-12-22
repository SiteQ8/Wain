<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Wain">
  </picture>
</p>
<!-- /logo -->

# Wain

A working demo of an app where parents in Kuwait find a nursery, a summer club, an activity or a babysitter and book it. It runs in the browser, in Arabic and English, with an admin panel on the other side.

Try it: https://siteq8.github.io/Wain/

![The first screen, with the search, the four types and the featured places](docs/about/shot-en.webp)

## Demo data

Every place, person, price, rating and booking in the demo is made up, and there are no phone numbers. No booking, payment or message is sent, and nothing you type leaves the browser.

بيانات تجريبية: كل مكان وشخص وسعر وتقييم وحجز في النموذج وهمي، ولا أرقام هواتف فيه، ولا يرسل منه حجز ولا مبلغ ولا رسالة، ولا يخرج ما تكتبه من المتصفح.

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
| `firebase/firestore-schema.md` | Design of the database on Firestore |
| `firebase/firestore-rules/firestore.rules` | A first draft of its access rules |
| `flutter-app/lib/models/` | Dart models for places, bookings and users |

## What is not built

There is no phone app, no server and no payment. The demo does not use Firebase, and the other folders under `flutter-app` and `admin-dashboard` are empty. The access rules have not been tested, so review them before they guard real data.

<!-- about -->
## About

Wain is a demo of an app where parents in Kuwait look for a nursery, a summer club, an activity or a babysitter and book it, with an admin panel that approves or rejects the requests. It is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. The demo shows a booking app from both sides before you build one. A request made on the parents’ page reaches the admin panel in the same tab, and the design of the database is kept with the code.

<div dir="rtl">

## عن الأداة

وين نموذج لتطبيق يبحث فيه الأهالي في الكويت عن حضانة أو ناد صيفي أو نشاط أو مربية ثم يحجزون، وله لوحة إدارة تقبل الطلبات أو ترفضها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت.

يصلح هذا النموذج لمن يريد أن يرى تطبيق حجز من جهتيه قبل أن يبنيه، فالطلب الذي تكتبه في صفحة الأهالي يصل إلى لوحة الإدارة في التبويب نفسه، وتصميم قاعدة البيانات محفوظ مع الشيفرة.

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE).
