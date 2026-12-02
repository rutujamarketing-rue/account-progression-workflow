# HubSpot properties

Scoring runs in n8n and writes results to these custom properties, because HubSpot's own lead scoring and workflows sit on paid tiers.

## Company

| Property | Type | Purpose |
|---|---|---|
| `ap_fit` | dropdown A/B/C | ICP fit grade |
| `ap_score` | number | Current engagement score |
| `ap_stage` | dropdown | target, aware, engaged, intent, conversation, opportunity |
| `ap_lane` | dropdown | act_now, relationship, keep_in_view, suppressed, none |
| `ap_hand_raiser` | boolean | A hand-raiser in the last 14 days |
| `ap_first_touch_source` | text | Channel and UTM of the first touch |
| `ap_last_touch_at` | datetime | Most recent touch |
| `ap_contacts_known` | number | Known contacts at the account |
| `ap_existing_vendor` | text | Competitor currently used, if known |
| `ap_cooldown_until` | date | No SD outreach before this date |
| `ap_do_not_contact` | boolean | Master suppression flag |

## Contact

| Property | Type | Purpose |
|---|---|---|
| `ap_previous_company` | text | Set when a job change is detected |
| `ap_champion_moved_at` | datetime | When the move was detected |

Each touch is written to the company timeline as a note, with the standard touch record in the body.
