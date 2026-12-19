# OPay Wallet — PWA Edition 💚

A pixel-faithful OPay Nigeria mobile wallet clone, built as a single `index.html` file. Installable as a **real app** (PWA), with dark/light themes, hide-balance eye toggle, and a **secret admin panel** for adjusting the wallet balance.

## ✨ Features

### Home (matches the real OPay home screen)
- Top bar: profile picture avatar with badge, `Hi,NAME` greeting, theme toggle, HELP headset, scan frame, bell
- Green balance card (`#1FC08E`): shield ✓ "Available Balance" + eye toggle · "Transaction History ›" · big amount with **small naira sign** · `+ Add Money` pill
- Transaction list card: icon circle, title (auto-truncated), `May 14th, 07:28:47` date, `+₦500.00` green for credits / plain for debits, `Successful` pill badge — tap a row to open Transaction Details
- Quick actions: **To OPay · To Bank · Withdraw** (rounded-square icons)
- **Activate Your Biz Account** banner (95% off · Get)
- Services grid 4×2 with red promo badges: Airtime, Data `Up to 6%`, Betting `Up to 10%`, TV, Safebox, Loan `LoanMore`, Refer & Earn, More
- **BVN/NIN** info banner (Go) + **Up to ₦10,000** cashback banner (GO)
- Bottom nav: Home, Rewards, Wealth, Cards, Me

### Transaction Receipt (ticket style — like the real OPay share receipt)
- White ticket with black perforation dots top & bottom
- Tiled OPay logo watermark across the paper
- OPay logo top-left, "Transaction Receipt" top-right
- Green amount with small ₦, "Successful", full date (`May 25th, 2026 15:21:35`)
- Recipient Details (bold name + `OPay | 916 839 6405` or `Bank | account`)
- Sender Details (bold name + masked `OPay | 904****318`)
- 24-digit Transaction No. + NDIC/CBN disclaimer footer
- Share Receipt (Web Share API with clipboard fallback), Add Money, Edit Nickname, View Details

### Transaction Details
- 3-step progress (Payment successful → Processing by bank → Received by bank)
- Transaction No, Payment Method, Transaction Date, Session ID (`APT…`)

### Everything else
- **13+ screens**: To OPay / To Bank transfers (with recipient-name field for perfect receipts), Airtime, Data, TV, Betting, Loan Center, More, OWealth, Transaction History
- Dark + light themes, remember between sessions
- Hide-balance eye: shows `****` on the card and in transaction rows
- Realistic IDs: Transaction No = `YYMMDDHHmmss + 12 random digits`; Session ID = `APT…`
- **Secret admin panel**: tap the balance card 7× quickly → enter PIN (`0000` default, changeable) → Add / Reduce money, Change PIN, recent admin edits log
- Installable PWA: real `manifest.json` + `service-worker.js` + icons (standard + maskable + apple-touch) → gets the true Android/Chrome "Install app" prompt and works offline

## 📱 Install as an app (not a web page)

1. Serve over HTTPS — e.g. GitHub Pages: **Settings → Pages → Deploy from branch → `main` / root**
2. Visit the site in Chrome → menu **⋮ → Install app** (or the in-app Install banner)
3. It then opens fullscreen, no browser UI, with the OPay icon on your home screen

> Note: blob-URL manifests can't trigger real install prompts — that's why the manifest, service worker and icons are real files at the repo root.

## 🔒 Secret admin panel

Tap the green balance card **7 times** within 5 seconds → PIN modal (default **0000**) → Add Money / Reduce Money / Change PIN / Exit. Every edit is logged under "Recent admin edits".

## 🗂 Files

```
index.html          — the whole app (HTML + CSS + JS)
manifest.json       — PWA manifest (name, icons, shortcuts, standalone display)
service-worker.js   — offline cache + install support
profile.jpg         — profile picture shown in the top bar
icons/              — app icons (192/512, maskable, apple-touch, favicons)
```

## ⚠️ Disclaimer

Educational UI clone for personal/demo use. Not affiliated with OPay. Transfers, bills and purchases in this app are simulated locally and no real money moves.
