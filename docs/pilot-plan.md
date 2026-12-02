# Pilot plan

A free-tier pilot to test whether the workflow predicts and speeds up meetings. These are layers, not a calendar; move at your own pace.

## Free stack

HubSpot Free, GA4, the HubSpot tracking code, the LinkedIn Insight Tag, n8n, and one LinkedIn engagement tool on trial.

## Layers

1. **Core:** website, forms, email and LinkedIn engagement, with scoring, lanes and alerts.
2. **Paid:** add paid data and retargeting once the paid team confirms data flow and account-level reporting.
3. **SD activity:** log SD interactions from HubSpot activity, plus job-change tracking.

## Setup checklist

- Pilot list of 50-100 ICP accounts with domain and fit grade.
- UTM convention (`utm_source`, `utm_medium`, `utm_campaign`, lowercase, no spaces) on every link from every channel.
- Tracking installed on the service page; a HubSpot form on the service page or a lead magnet.
- Custom HubSpot properties (see `hubspot-properties.md`).
- Exclusion lists: competitors, recruiters, employees, partners, customers.
- A shared Slack channel for alerts.

## Proving it

- **Baseline:** recent months of LinkedIn-sourced meetings and pipeline, and average time from first touch to meeting.
- **Backfill test:** rebuild touches for recent won and lost deals and check whether the score would have flagged them early.
- **Holdout:** a share of pilot accounts get the normal treatment; the rest get the progression playbook.
- **Path test:** for commenters, compare a DM against a newsletter invite and see which progresses faster.
- **Attribution check:** do UTM visits reconcile with HubSpot form fills?

## Metrics

Stage conversion and time-in-stage, touch-to-meeting rate, path conversion by entry point, pipeline sourced and influenced, alert-to-action rate, relationship-to-Act-now promotion rate, match rate, cost per progressed account by channel.

## Pass criteria (set before starting)

- Hot accounts convert better than the rest.
- Sales acts on a meaningful share of alerts.
- Match rate is high enough to trust.

If these fail, change the weights or stop.
