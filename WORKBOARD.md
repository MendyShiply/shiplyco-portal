# Workboard: who is working on what

Claude Code and Codex both work on this repo. This file is how they coordinate.
**Before editing anything:** `git pull`, read this file, and only touch folders that
are not claimed by someone else. Claim yours here, commit and push the claim
*before* starting. Remove your claim (and push) when you are done.

## Active claims

| Agent | Folders / files | Task | Since |
|---|---|---|---|
| Claude Code | docs/requirements.md: Dec 29 decisions (measure each and case, price sheets with overrides, monthly invoice to Excel for QuickBooks, Sola Payments later). | 2026-12-29 |
| Claude Code | docs/requirements.md: Dec 28 decisions (roles in one app, LPNs kept, measuring required, each/case/pallet, count calculator, FIFO aging, seasonal picker) + summary of the brother's plan. | 2026-12-28 |
| Claude Code | docs/requirements.md: Dec 27 decisions (damage/hold levels, disposal who, floor labels, mixed SKU billing). docs/research/floor-location-labels.md added. Still gathering requirements; nothing being built. | 2026-12-27 |
| Claude Code | Helpers 3pl-researcher and rules-checker added. Research reports in docs/research/ (receiving and LPN practice; rules check incl. Texas Ch. 7 and disposal agreement questions). Read them before designing the LPN database. | 2026-12-27 |
| Claude Code | docs/requirements.md: all portal requirements from Mendy (PO, products, receiving/LPN, locations). Helper agents .claude/agents/code-reviewer.md and tester.md. Researcher and rules checker helpers + research still to do (waiting on Mendy's OK). | 2026-12-27 |
| Claude Code | docs/requirements.md | Name: Retail Prep | 2026-12-29 |

## Recently finished

| Agent | What | Date |
|---|---|---|
| Claude Code | New look: dark icon menu on the left, white top bar, one font (Inter), cleaner cards, tables and pill tags. New core/search.js: top bar search for pallets, SKUs, orders and customers (Enter opens the first hit, works with a scanner, cleared on sign out). Test added. | 2026-12-27 |
| Claude Code | Dashboard now loads real pallets, units, open orders and balance from Supabase (was always 0). Shows Retry if loading fails. Tests added. | 2026-11-09 |
| Claude Code | Deployed supabase/functions/invite-user (v1, verify_jwt on). Rejects non-logged-in callers. Deployed via Supabase Management API. Open issue: deployed tara-voice has verify_jwt OFF (anyone can call it). | 2026-11-05 |
| Mendy + Claude Code | RLS migration 20261105000000 APPLIED to live Supabase. Verified: anon key now reads 0 rows from every table and cannot insert. | 2026-11-05 |
| Claude Code | Split code into one folder per feature (core/, shared/, features/<name>/). Removed dead duplicate openDisposeModal. Known broken pages (pre-existing): twilio, pricing. | 2026-11-05 |
| Claude Code | Row Level Security migration, invite + password reset fixes, test suite | 2026-11-05 |
