# Digital Script CRM — WhatsApp Marketing Platform

Agency: **Digital Script**
Contact: digitalscript07@gmail.com · +91 99583 13201

This is a full front-end build of a rentable WhatsApp marketing CRM —
a public marketing/landing site plus a working dashboard app UI.
Everything visual and structural is done; real sending, real OTPs and
real payments need a backend + live API keys (see "Going live" below).

## Folder structure

```
digital-script-crm/
├── index.html              → Public marketing/landing site (SEO page, pricing, contact)
├── dashboard.html           → The CRM app itself (login-free demo — see Access & Roles below)
├── assets/
│   ├── css/
│   │   └── style.css        → All styling for both pages (colors, layout, animation, responsive rules)
│   └── js/
│       ├── icons.js         → Shared icon set, loaded by both pages
│       ├── site.js          → Landing-page-only behaviour (mobile menu, scroll animation, hero demo)
│       └── dashboard.js      → Dashboard-only behaviour (sidebar, panels, mock data, toasts)
├── README.md                 → This file
└── ACCESS-ROLES.md            → Who should get what role, and how real login/access will work later
```

## How to open it

Double-click `index.html` to open the marketing site in any browser, or
`dashboard.html` to jump straight into the CRM screens. No install, no
build step — it's plain HTML/CSS/JS, so it also works uploaded as-is to
any static host (Hostinger, Netlify, Vercel, GitHub Pages, cPanel, etc.).

Any "Open Dashboard" / "Start Free Trial" button on the landing page
links straight to `dashboard.html`. The dashboard's sidebar and topbar
link back to `index.html`.

## What's real vs. what's a placeholder

| Area | Status |
|---|---|
| Landing page design, copy, animations | Final — ready to publish |
| Dashboard UI (all 11 sections) | Final — ready to wire to a backend |
| Contacts, campaigns, chats, analytics shown inside | Sample/demo data, not connected to a database |
| "Send", "Save", "Verify" buttons | Show a confirmation toast — don't call a real API yet |
| WhatsApp API / OTP provider / Payment gateway fields (API & Payment Setup page) | Input fields are built and styled; paste real keys here once you have a backend to read them |
| Login / signup | Not built yet — dashboard.html currently opens directly. See ACCESS-ROLES.md |

## Going live — what you'll still need

1. **A backend** (Node.js, PHP/Laravel, or similar) + a database (MySQL/PostgreSQL) to store real contacts, campaigns, users and messages.
2. **A WhatsApp Business API provider** — Meta Cloud API directly, or a BSP like Gupshup, Twilio, Interakt, WATI, AiSensy. This is what actually sends messages.
3. **An OTP/verification provider** — MSG91, 2Factor, or Twilio Verify (or reuse the WhatsApp API provider's OTP template).
4. **A payment gateway** — Razorpay or Stripe are the easiest for Indian subscriptions/rentals.
5. **Real authentication** — so each client/team member logs in and only sees their own data (this is what turns "rent it out" into reality — see ACCESS-ROLES.md).

Happy to help build any of these next — the front end is intentionally
structured so a backend can be dropped in without redesigning the UI.
