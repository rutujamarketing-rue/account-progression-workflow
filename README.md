# Account progression workflow

Track every touch an account has with us across LinkedIn, paid, website and email on one live timeline, score how warm the account is, and put it in the right lane for sales, so SDs act while interest is fresh instead of after it cools.

**Status:** design plus a working, tested scoring reference implementation. The live wiring (HubSpot, n8n, engagement tools) is described in `docs/` and has not been deployed or validated yet. Pilot results will be added here.

## The idea

Most B2B pipeline tracking is built per channel. This is built around the **account**. Every channel emits the same kind of event, and stage and lane come from the evidence on the timeline plus how well the account fits the ICP. The entry point can differ per account (newsletter, a comment, a paid click) without changing the logic.

```mermaid
flowchart TD
  A[LinkedIn engagers] --> N
  B[Paid ads] --> N
  C[Website and forms] --> N
  D[Email] --> N
  E[SD activity, later] --> N
  N[n8n: receive, clean, match account, score] --> H[HubSpot: one timeline per account]
  H --> L1[Act now]
  H --> L2[Relationship]
  H --> L3[Keep in view]
  H --> L4[Suppressed]
  L1 --> S[Slack alert and SD outreach]
  L2 --> T[Soft touch queue]
  L3 --> R[Resurface when active]
  S --> F[Feedback: pause email and paid, promote lanes]
```

## How scoring works

- **Fit (A/B/C):** does the account match the ICP?
- **Engagement:** sum of touch weights with recency decay (half-life 21 days), a cap per person per day, a multi-channel bonus and a multi-person bonus.
- **Stage:** the highest stage the recent evidence supports (aware, engaged, intent, conversation).
- **Lane:** `act_now`, `relationship`, `keep_in_view`, `suppressed`, or `none`. A hand-raiser (demo request, reply, form fill) goes to `act_now` regardless of score. Suppressed accounts never get alerts.

All weights and thresholds live in [`config/scoring.json`](config/scoring.json) so they can be tuned against real outcomes.

## Try it

Requires Node 18+. No dependencies.

```bash
npm run demo   # scores the sample accounts in data/
npm test       # 10 tests covering decay, caps, lanes, suppression
```

Sample output:

```
Account     Fit  Lane           Stage          Score  Why
Account B   A    act_now        intent          25.9  multi-channel bonus (4 channels); multi-person bonus (2 people); A-fit and score >= 15
Account A   A    act_now        conversation    22.8  multi-channel bonus (3 channels); hand-raiser overrides score
Account C   B    relationship   engaged          4.5  real signal below hot threshold
Account D   A    keep_in_view   aware            0.2  only light signals so far
```

The data in `data/` is fictional.

## Docs

- [`docs/workflow.md`](docs/workflow.md): touchpoints, stages, lanes, next-best-touch playbook, job-change handling
- [`docs/limitations-and-hypotheses.md`](docs/limitations-and-hypotheses.md): what this can't see, and the testable hypotheses
- [`docs/pilot-plan.md`](docs/pilot-plan.md): free-tier pilot, holdout design, pass/fail criteria
- [`docs/hubspot-properties.md`](docs/hubspot-properties.md): custom properties to create

## Known limits

- LinkedIn does not expose full engagement data. Silent viewers and newsletter readers who never click are invisible.
- Matching LinkedIn engagers to accounts is imperfect and needs a review queue.
- Weights are heuristics until calibrated against real won and lost deals.
- Contact-level data across ad, email and social platforms needs a privacy and GDPR review before scaling.

## License

MIT


## About me

Built by Rutuja Ghodke, a B2B digital marketer working across SEO, paid, social and content, with a focus on AI workflows and automation.

Connect with me on [LinkedIn](https://www.linkedin.com/in/rutuja-ghodke/).
