# GBOB AI Automated — Starter Prototype

Responsive multilingual PWA-style web dashboard for Guest Blogging Outreach Business.

## Languages
English, Dari (دری), Pashto (پښتو), Urdu (اردو), Arabic (العربية). Dari/Arabic/Urdu interface switches to RTL.

## Current prototype features
- Responsive website/mobile dashboard
- Website prospect list, client CRM, outreach draft, deals/orders
- Payment transaction ledger and wallet balance placeholder
- Supervised workflow; sensitive actions are approval-gated conceptually
- Data is stored only in the page's runtime for this starter; no backend or secure persistence

## Important
This is a UI starter, not a production automation service or real wallet. It does not send emails, scrape sites, accept/hold/transmit money, or connect to payment providers. Before production, add secure authentication, backend/database, compliant website data sources, email provider integration, audit logs, and a verified payment provider available for the user's country. Keep all transfers, purchases, bulk outreach, and account changes behind explicit user approval.

## Deploy
Upload `index.html` to a new GitHub repository and connect that repository to Cloudflare Pages (or a static hosting service). Keep this project separate from existing AutoDrop AI and NexaFBA AI repositories.
GBOB AI Worker upgrade
