# CamelAML News Source Register

**Purpose:** Initial inventory for the free-first AML/KYC news collector.
**Last reviewed:** 31 October 2026
**Status:** Research document only. No feeds are being polled and no scraping jobs are active.

## Operating rules

- Prefer regulator- and government-owned sources.
- Use an official RSS feed or public API when the publisher provides one.
- If no official feed/API is verified, retain the official publication page as a discovery source and do not assume scraping is permitted.
- Before implementing a page monitor, review the publisher's terms, robots instructions, rate limits, and copyright conditions.
- Store only metadata and short descriptions needed for discovery; link readers to the source.
- Keep original publication dates and original URLs.
- Deduplicate by canonical source URL.
- Never treat an aggregator-generated feed as an official regulator feed.
- Record when each source was last checked and whether it is healthy.

## Initial sources

| Publisher | Official discovery page | Intake status | Notes |
|---|---|---|---|
| Financial Action Task Force (FATF) | https://www.fatf-gafi.org/en/the-fatf/news.html | Official page identified; official RSS/API not verified | Use the page as a manual discovery link until a permitted feed/API is confirmed. |
| Reserve Bank of India (RBI) | https://www.rbi.org.in/ | Official portal identified; specific feed endpoint not verified | RBI has published RSS information, but verify current feed endpoints and availability before implementation. |
| Financial Conduct Authority (FCA) | https://www.fca.org.uk/what-we-publish | Official RSS identified | FCA's official page describes an RSS feed for news and warnings. Feed URL: https://www.fca.org.uk/news/rss.xml |
| Financial Crimes Enforcement Network (FinCEN) | https://www.fincen.gov/news/press-releases | Official press-release page identified; official RSS/API not verified | Do not substitute a third-party generated feed and label it as official. |
| Office of Foreign Assets Control (OFAC) | https://ofac.treasury.gov/recent-actions | Official recent-actions page identified; RSS retired | OFAC announced retirement of its RSS feed effective 31 January 2025. Use the official recent-actions page or another officially provided mechanism; do not configure the retired RSS endpoint. |
| European Commission — sanctions guidance | https://finance.ec.europa.eu/eu-and-world/sanctions-restrictive-measures/sanctions-adopted-following-russias-military-aggression-against-ukraine/guidance-documents_en | Official RSS identified for this specific guidance page | Feed URL: https://finance.ec.europa.eu/node/1296/rss_en. This is scoped to the referenced sanctions guidance, not every Commission publication. |
| FIU-IND | https://fiuindia.gov.in/ | Official portal identified; specific feed/API not verified | Confirm the relevant circulars, press releases, or notices page before implementation. |

## Feed verification log

- FCA: the publisher's official "What we publish" page states that its RSS feed covers news and warnings; the feed URL above was linked from that page.
- European Commission: the sanctions guidance page publishes the RSS URL above for updates to that guidance content.
- OFAC: its official notice states that its RSS feed was retired on 31 January 2025 and points users to email updates; recent actions remain publicly accessible.
- FATF, RBI, FinCEN, and FIU-IND: official publication portals are listed for discovery, but a currently working official feed/API endpoint has not been confirmed in this register.

## Implementation guidance

For the first MVP, start with the smallest reliable set:

1. FCA official RSS.
2. European Commission sanctions-guidance RSS.
3. Official publication pages queued for manual review where no feed/API has been verified.

Do not block the news page if one source is unavailable. Mark source health, log errors, and continue processing other sources.

## Future source record fields

Each source record in the database should support:

- `name`
- `publisher_domain`
- `discovery_url`
- `feed_url` (nullable)
- `intake_method` (rss, api, manual_review, or permitted_page_monitor)
- `jurisdiction`
- `topic_tags`
- `is_enabled`
- `last_checked_at`
- `last_success_at`
- `last_error`
- `terms_reviewed_at`
- `created_at`
- `updated_at`

**Do not store API secrets, login credentials, or customer/investigation data in this file.**
