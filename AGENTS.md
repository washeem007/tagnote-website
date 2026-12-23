# TagNote-Website: read this first

## What TagNote is
A QR contact tag for Sri Lanka, starting with cars. A stranger scans the sticker with a phone camera (no app, no login) and taps a reason, e.g. "Blocking". The owner gets an SMS and replies in one tap, e.g. "Coming in 2 mins". The stranger sees the reply. **The owner's phone number is never shown.**

## What this folder is
The public marketing website, planned for `https://tagnote.lk`. It explains TagNote and sends people to the app. It is static files only.

## The two projects
| Folder | What it is | Address |
|---|---|---|
| `TagNote-Website` (this one) | Public marketing website | planned `https://tagnote.lk` |
| `TagNote-System` | The app: login, tags, scanning, alerts, admin | now `https://129-212-232-232.sslip.io`, planned `https://app.tagnote.lk` |

They are separate Git repos connected **only by links**. Never edit `TagNote-System` from here.

## The design to follow
`design/prototype.html` is the original look and movement. The live files are newer, so where they differ, follow the live files. Open it in a browser and scroll it before you change anything. Do not edit it.

## The card designer
Visitors design a card here with a live preview. It runs only in their browser. "Order now" will later open the app with the chosen design in the link. The app checks the design again, makes the real QR and saves the order. This website never saves orders and never makes a real QR.

## Rules
1. No backend, database, login, or calls to the app. Only links to it. The designer may remember a design in the visitor's own browser, nothing else.
2. The app address lives in one place: `js/config.js`. Never write it anywhere else in the site.
3. Plain HTML, CSS and vanilla JS. No framework, build step, trackers, cookies, or external fonts and scripts.
4. Be honest: no invented customer numbers, reviews, logos, prices, delivery times or awards.
5. Never put keys, passwords or real phone numbers in any file.
6. Commit locally, but never push unless the user tells you to.

## App pages to link to
- `/signup`: get a tag, or sign in (same page for both)

## Facts you can use
- **Nobody needs an app, on either side. This is the main selling point.** The scanner uses the phone camera and a web page. The owner gets an SMS and uses a web page.
- Ready reasons: Blocking access, Lights left on, Window or door open, Possible damage, Being towed or clamped, Urgent - child or pet inside, Other. Replies: Coming in 2 mins, Coming in 10 mins, I can't come right now, Thanks, noted.
- Written notes (up to 200 characters) are off unless the owner turns them on.
- TagNote has no photos, voice notes or location sharing. Never mention them as features.
- Owners sign in with a phone number and an SMS code. No password.
- Owners can pause a tag, mute alerts, block a person and report misuse.
- Alerts are deleted after 90 days. Owners can delete their account in the app.
- Data is stored on a server in Singapore.
- For people who scan, the app keeps technical data such as the IP address and sets a cookie, to stop spam.
- The designer preview is live on this site. Ordering is not open yet: "Order now" must say so honestly.
- The QR in the preview is a sample. Never put a web address in it.

## Design
Match the app: background `#FAF8F5`, text `#14161A`, emerald `#0F5C46`. Red `#B42318` is only for urgent things. System fonts, mobile first, calm and premium, plenty of space. No stock photos, emoji icons or purple gradients.
