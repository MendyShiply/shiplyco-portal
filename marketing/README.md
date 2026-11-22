# ShiplyCo AI Marketing Department

An AI marketing team that lives in this repo and runs inside Claude Code.
It drafts and recommends. **Nothing is sent, posted, published or paid for without you.**

## What is in here
* **1 CMO** (`/cmo`) who takes your request, hands it to the right specialists, checks their work and reports back
* **21 specialist agents in 7 teams** (`.claude/agents/`)
* **53 marketing skills** (`.claude/skills/`): the playbooks the agents use, from the free MIT licensed
  [marketingskills](https://github.com/coreyhaines31/marketingskills) collection by Corey Haines (commit 5b2b400)
* **A board of 12 simulated advisors** (Seth Godin, David Ogilvy, April Dunford, Alex Hormozi, Byron Sharp and more) via `advisory-board`
* **Your company profile** (`.agents/product-marketing.md`) that every agent reads first. It is a DRAFT: please correct it.
* **This folder** (`marketing/`) where all finished work is saved, one subfolder per team

## Step 1 (do this first)
Open Claude Code in this repo and say:
> Use the brand-positioning-lead to review .agents/product-marketing.md with me and fix it.

The better that file is, the better everything else is.

## How to use it
Just ask the CMO:
* `/cmo weekly marketing`
* `/cmo full SEO push for 3PL Houston`
* `/cmo get more clients: Amazon FBA sellers in Texas`
* `/cmo launch our new transloading service`

Or call one specialist directly:
* "Use the seo-auditor to audit shiplyco.com" (use your real site URL)
* "Use the email-marketer to write a 5 email nurture sequence for people who requested a quote"
* "Ask the advisory-board whether we should lower our pick and pack price"

Or use any skill directly by name, for example `/seo-audit`, `/cold-email`, `/copywriting`.

## The teams
| Team | Agent | Job | Skills it uses |
|---|---|---|---|
| Strategy and Insights | `marketing-strategist` | Marketing strategist | marketing-plan, marketing-ideas, marketing-loops, launch, offers |
|  | `market-researcher` | Market and competitor researcher | customer-research, competitors, competitor-profiling, reverse-engineer-marketing |
|  | `brand-positioning-lead` | Brand and positioning lead | product-marketing, marketing-psychology, pricing |
|  | `advisory-board` | Simulated board of marketing advisors (Godin, Ogilvy, Dunford, Hormozi, Sharp and others) | marketing-council |
| SEO and Search | `seo-auditor` | Technical SEO auditor | seo-audit, schema, site-architecture |
|  | `ai-search-specialist` | AI search (AEO/GEO) specialist | ai-seo |
|  | `content-seo-strategist` | Content and programmatic SEO strategist | content-strategy, programmatic-seo |
|  | `link-builder` | Link building and directory specialist | link-building, directory-submissions |
| Content and Creative | `copywriter` | Copywriter and editor | copywriting, copy-editing |
|  | `social-media-manager` | Social media and community manager | social, community-marketing, influencer-marketing |
|  | `creative-producer` | Video and image producer | video, image |
|  | `pr-events-manager` | PR and events manager | public-relations, events, co-marketing |
| Email and Lifecycle | `email-marketer` | Email and SMS marketer | emails, sms, onboarding |
|  | `retention-specialist` | Client retention and referral specialist | churn-prevention, referrals |
| Paid and Analytics | `paid-ads-manager` | Paid ads manager | ads, ad-creative |
|  | `analytics-lead` | Analytics and attribution lead | analytics, attribution, conversion-tracking |
|  | `experimentation-lead` | A/B testing lead | ab-testing |
| Conversion and Lead Gen | `cro-specialist` | Conversion rate optimization specialist | cro, signup, popups, paywalls |
|  | `lead-gen-specialist` | Lead magnet and free tool specialist | lead-magnets, free-tools |
| Sales and Growth | `sdr` | Sales development rep | prospecting, cold-email |
|  | `sales-enablement-lead` | Sales enablement and RevOps lead | sales-enablement, revops |

The `aso` (app store) skill is installed but unassigned, since ShiplyCo has no mobile app.

## Safety rules built in
* Agents only write files in `marketing/`. They never touch the portal code.
* No real sending, posting or ad spend. You approve and publish.
* No invented testimonials or stats. Missing proof shows up as [PLACEHOLDER].
* **This GitHub repo is public.** Anything saved in `marketing/` (plans, prospect lists, competitor notes) can be read by anyone. Make the repo private or keep sensitive work in a separate private repo.
