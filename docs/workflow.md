# Workflow

## Standard touch record

Every source is converted into one record: `account, person, channel, type, asset, utm, timestamp, direction (inbound or from us), match_confidence`.

## Touchpoints

| Channel | Touches | Notes |
|---|---|---|
| LinkedIn (organic) | reaction, comment, follow, newsletter subscribe and click, connection accept, DM reply | Needs an engagement tool; silent viewers are invisible |
| Paid | ad click, lead gen form, landing page visit, retargeting hit | Impressions carry near-zero weight alone |
| Website | blog, case study, service or pricing page, repeat visit | Known contacts via the HubSpot cookie; anonymous companies via reverse-IP |
| Email | click, reply, form fill, unsubscribe, bounce | Opens are unreliable (Apple Mail Privacy Protection) |
| SD activity (later) | outreach, reply, call outcome, meeting, no-show, objection reason | Logged as direction = from us |

## Stages

Target, aware, engaged, intent, conversation, opportunity, then customer or recycle. An account sits at the highest stage its recent evidence supports and can fall back as touches decay.

## Lanes

| Lane | Who | What sales gets |
|---|---|---|
| Act now | A-fit above the hot threshold, or any hand-raiser | Instant alert with the touch timeline |
| Relationship | A or B fit with a real signal below threshold | Digest and queue with soft-touch suggestions |
| Keep in view | Fit accounts with only light or old signals | Watch list; resurfaced on change |
| Suppressed | Competitors, recruiters, employees, partners, do-not-contact | Nothing; blocked in email and paid too |

Promotion to Act now: crossing the threshold, a second person engaging, a service page visit, a reply, a champion move, or a vendor renewal trigger. SDs can override any account's lane; overrides are logged.

## Next-best-touch playbook

| Where they are | Next touch |
|---|---|
| Reacted or commented | SD soft engage, newsletter invite |
| Newsletter subscriber | Case study by email |
| Paid clicker, no form | Email or LinkedIn follow-up plus a sales note |
| Organic blog reader | Newsletter or lead magnet |
| Email clicker | Retarget with a case study ad |
| Service page visit | Alert, direct outreach |

Paid retargets by stage and excludes opportunities and customers. Email nurture pauses automatically once an SD is in conversation.

## Live behaviour

The pipeline is event-driven. Only recency decay and cleanup run on a timer.

| Source | Arrival | Realistic delay |
|---|---|---|
| Forms, known-contact page visits | HubSpot webhook | seconds to minutes |
| Email clicks and replies | Email platform webhook | seconds to minutes |
| LinkedIn lead gen forms | Native HubSpot sync | minutes |
| LinkedIn engagers | Tool polling or webhook | minutes to hours |
| Anonymous company visits | Reverse-IP tool | minutes to hours |
| Ad impressions and account-level ad data | Platform reports | often hours to a day |

## People who change company

Touches belong to the person; the score belongs to the account they currently work at. When a known contact moves, their history stays on the old account (flagged as having lost a contact), and the new account gets a high-weight "champion moved" touch. If the new company fits the ICP it goes straight to Act now with the full history attached.

## Governance

Account owner from the HubSpot owner field; a contact cooldown and shared timeline to prevent double outreach; one master do-not-contact flag that blocks alerts, email and paid audiences; exclusion lists; hosted workflow server with backups; health alerts when a source goes silent; a weekly data-quality report (match rate, share unmatched).
