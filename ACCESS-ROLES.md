# Access & Roles Guide — Digital Script CRM

## Important first: this demo has no real login yet

`dashboard.html` currently opens directly for anyone who has the file
or the link — there's no username/password check. That's fine for
showing the product to a client or testing the UI yourself, but
**before you rent this out or hand it to your team, it needs real
authentication** (a login screen backed by a database). Until then,
treat this build as a private demo, not something to publish
`dashboard.html` publicly.

The good news: the entire role system below is already designed into
the UI (see the **Team & Roles** page inside the dashboard) — a
backend just needs to enforce it.

## The 4 roles built into the CRM

| Role | Who it's for | What they can do |
|---|---|---|
| **Owner** | You (Digital Script) | Everything — billing, API/payment keys, all client accounts, add/remove team |
| **Admin** | Your senior staff | Manage campaigns, contacts, templates, team — no billing or API keys |
| **Manager** | Staff handling specific clients | Create & send campaigns, view analytics — only for the client accounts assigned to them |
| **Agent** | Support staff / freelancers | Reply to inbox chats only — can't export contacts or send bulk campaigns |

When you rent the CRM to a client, they'd typically get an **Admin**
or **Manager** login scoped only to their own sub-account, so they
never see your other clients' data.

## How you'll actually grant access once a backend is connected

1. **Team members (your own staff):** Owner goes to *Team & Roles →
   Invite member*, enters their email and picks a role. They get an
   email/WhatsApp invite link to set a password.
2. **Rented clients:** Owner goes to *Billing & Subscription → Add
   client*, creates a sub-account, sets their monthly price and picks
   which WhatsApp number(s) belong to them. The client is emailed an
   Admin login scoped to only their own sub-account.
3. **Removing access:** Any row in the Team table or client table has
   a "Remove" action — this should immediately revoke that login on
   the backend.

## Suggested login credential flow (for your developer)

- Each user record needs: `email`, `password_hash`, `role`,
  `client_account_id` (which sub-account they belong to — Owner/Admin
  of your own agency can be `null` = full access).
- On login, the backend checks the role and only returns data scoped
  to `client_account_id` (except for Owner, who sees all).
- API & Payment keys (WhatsApp, OTP provider, Razorpay/Stripe) should
  only ever be visible to the **Owner** role, and stored encrypted —
  never sent to the browser in plain text.

## What Digital Script needs to decide before going live

- Will client sub-accounts log in on the **same domain**
  (`app.digitalscript.in`) or get a **white-labelled subdomain**
  (`crm.clientname.com`)? Both are supported by the folder structure —
  it's a backend/DNS decision, not a redesign.
- Will you collect client subscription payments yourself (you're the
  merchant of record), or point their gateway keys directly at their
  own Razorpay/Stripe account? Both options already have fields ready
  in *API & Payment Setup*.

If you'd like, the next step can be a simple login page (`login.html`)
plus a plan for the backend tables above — just say the word.
