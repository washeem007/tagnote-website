# TagNote-Website: read this first

## What TagNote is
A QR contact tag for Sri Lanka, starting with cars. A stranger scans the sticker with a phone camera (no app, no login) and taps a reason, e.g. "Blocking". The owner gets an SMS and replies in one tap, e.g. "Coming in 2 mins". The stranger sees the reply. **The owner's phone number is never shown.**

## What this folder is
The public marketing website, at `https://tagnote.lk`. It explains TagNote and sends people to the app. It is static files only.

## The two projects
| Folder | What it is | Address |
|---|---|---|
| `TagNote-Website` (this one) | Public marketing website | `https://tagnote.lk` |
| `TagNote-System` | The app: login, tags, scanning, alerts, admin | `https://app.tagnote.lk` |

They are separate Git repos connected **only by links**. Never edit `TagNote-System` from here.

## The design to follow
The live files are the design. `design/prototype.html` is the first version, kept only for reference. Do not edit it.

- A floating glass bar at the top (`.bar`), never a full-width bar. It leaves on the way down and is back on the first scroll up (`js/links.js`).
- Deep emerald sections with soft light behind glass panels, and warm paper sections between them.
- Few words. One idea per section. Every phone number, plate and QR on the page is an example.

## The card designer
Visitors design a card here with a live preview. It runs only in their browser. `ORDERS_OPEN` in `js/config.js` decides what the button under the car does: `false` shows "Get your tag", `true` shows "Order now" and opens the app at `/card` with the chosen design in the link. Do not set it to `true` until washeem says ordering is open. The name for the back of the card never goes into the link or into storage. This website never saves orders and never makes a real QR.

## The "Try it" demo
`js/demo.js` only changes the two example phones. It sends nothing. Its reasons and replies must match the app's real ones for car, bag, pet and home tags.

## The questions
Questions stand in four groups. `js/questions.js` shows one at a time, and without it all are shown. Every answer must match what the app really does. "Until then TagNote is free" (Price) is true only until payments open. Change it on that day.

## Rules
1. No backend, database, login, or calls to the app. Only links to it. The designer may remember a design in the visitor's own browser, nothing else.
2. The app address lives in `js/config.js`, and in `_redirects`, which can't read it. Never write it anywhere else in the site. Links into the app use `data-app-path`, and `js/links.js` fills them in.
3. Plain HTML, CSS and vanilla JS. No framework, build step, trackers, cookies, or external fonts and scripts.
4. Be honest: no invented customer numbers, reviews, logos, prices, delivery times or awards.
5. Never put keys, passwords or real phone numbers in any file. The only exception is the business `PHONE` in `js/config.js`, when washeem gives it.
6. Commit locally, but never push unless the user tells you to. A push to `main` goes live on tagnote.lk within a few minutes.
7. Everything in this folder goes online except what `.assetsignore` lists. Add new notes or private files there.

## App pages to link to
- `/signup`: get a tag, or sign in (same page for both). People who are already signed in go straight to their tags.
- `/card?colour=<colour>&layout=<vertical or horizontal>&kind=<kind of card>&from=website`: order a card with the chosen design (only when `ORDERS_OPEN` is `true`)

## Facts you can use
- **Nobody needs an app, on either side. This is the main selling point.** The scanner uses the phone camera and a web page. The owner gets an SMS and uses a web page.
- Ready reasons for a car: Blocking access, Lights left on, Window or door open, Being towed or clamped, Urgent - child or pet inside, Other. Replies: Coming in 2 mins, Coming in 10 mins, I can't come right now, Thanks, noted.
- Written notes (up to 200 characters) are off unless the owner turns them on.
- Emergency reports work for every kind of tag and need a checked phone number and a photo of the place or thing. Location is optional. The owner is told at 0, 2 and 4 minutes, and the family contact at 5 minutes if the owner has not answered. Normal alerts have no photos, voice notes or location.
- An owner can ask for the scanner's number. The scanner can say no. Never write "we never ask for their number".
- Owners can add a second contact and an emergency contact, who must agree. Pop-up alerts work as well as SMS.
- Spam protection that is real and can be named: two alerts for each scan, a wait between alerts (owner picks 3, 5 or 10 minutes), daily limits for each person, tag and owner, links removed from notes, notes off by default, automatic pause after many unanswered alerts, block, mute, pause, report. Do not publish the exact daily limits or how many unanswered alerts pause a tag, because that helps people who misuse it.
- When owners scan their own tag while signed in, they see their own page, with dates (licence, insurance, vaccination and so on) and reminders 14 days before, 3 days before and on the day. Only the owner sees the dates.
- Owners can show a message to people who scan: their own words, or "I've lost this" (the only place an owner may type a phone number). The contact buttons stay below it.
- Tags can be for a car, home, pet, bag or something else. Write for all of them, not only cars. Owners can change the reasons people tap. Each kind of tag has its own ready replies in the app, and the demo shows the same words. Owners can also write their own replies, up to 4.
- The second contact and the family contact are optional, and the owner sets them up.
- The website offers three card shapes (QR below, right, left). The round one was removed at washeem's request.
- Real SMS works since 30 Dec 2026, so the website may be published. Prices are public since the payments build, as washeem set them: 2 months free, then Rs 800 for 1 year or Rs 1,200 for 2 years; each extra tag adds Rs 100 to the plan in total, not for each year; a printed card Rs 1,500 once, with delivery in Colombo. They must match `plans.py` in the app, and `js/prices.js` works out the totals. Always say it is one payment, so nobody reads it as a monthly price.
- Nothing renews by itself. After the paid time there are 14 extra days, then the whole tag stops until the owner pays (people who scan can't send a message); emergency help never stops. Say this clearly wherever a plan or a printed card is sold. Payments go through PayHere.
- Owners sign in with a phone number and an SMS code, which works for 10 minutes. No password.
- `js/signed-in.js` sends people who are signed in to the app from the front page to the app. It reads the cookie `tn_in`, which only the app sets. All other pages stay open for them, and `?stay=1` shows the front page.
- Owners can pause a tag, pause alerts for 1, 8 or 24 hours, block a person and report misuse.
- Alerts are deleted after 90 days. Owners can delete their account in the app.
- Data is stored on a server in Singapore.
- For people who scan, the app keeps technical data such as the IP address and sets a cookie, to stop spam.
- Refunds, decided by washeem: all of the money back within 7 days of paying. `refunds.html` has the rules.
- Ordering is not open yet, so the site must say so honestly.
- The QR in the preview is a sample. Never put a web address in it.

## Design
Match the app: background `#FAF8F5`, text `#14161A`, emerald `#0F5C46`. Red `#B42318` is only for urgent things. System fonts, mobile first, calm and premium, plenty of space. No stock photos, emoji icons or purple gradients.
