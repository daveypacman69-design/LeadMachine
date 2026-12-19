# LeadMachine V29.3 — client experience

This directory is the GitHub Pages frontend. Deploy the matching **V29.3 Worker first** (existing V29.2 database repair remains sufficient), using the private installation guide. This flat-upload edition contains 63 files and no subfolders. Extract the ZIP, select every file, and upload directly to the existing repository root (main / root), including all WebP animations, MP3 sounds and uk-places.json. Commit all changes together, wait for GitHub Pages to deploy, and reopen the app. This edition uses root-level media paths and a new service-worker cache. No additional D1 migration is required on an already working V29.2 installation. Do not put backend code, database migration or private developer backup on the public repository.

## Client features
- Home and live search radar, animated mascot, industrial processor, multi-lead detection, real saved-lead counters.
- 76 standard products across eight categories, custom terms, existing UK place directory and postcode/group selection.
- Itemised price acknowledgment required before a search starts: 1–2 products 1 credit; 3–4 2; 5–6 3; 7–8 5; 9+ 5 plus one for every product beyond eight. First ten selected locations/groups included; 11+ adds one. Nationwide adds one instead of the local-location surcharge. Each custom term counts as a selected product. No separate custom surcharge. Duplicate leads are not charged again. Default account limits are 8 products and 16 manually selected locations/groups; the admin can set individual limits to 84 products and 500 locations/groups. Previously configured limits remain unchanged.
- Leads with original publication dates when confirmed, hot lead flag for verified dates younger than two calendar months (UTC) and relevant post content, date/product/status filters, custom ordering, original post/profile links when available, CSV sharing.
- Scrollable credit history with post links when reliably associated, notification preferences, 40 original notification sound options including Mini Jackpot by default, and admin messages.
- Admin monitoring controls, reset functions, provider assignments and variable-cost reporting are retained. Notifications are in-app, not system push. Search runs only while visible.

## Location data and disclosures
The existing expanded directory includes 46,318 source records; the deduplicated picker count can differ. It includes Ordnance Survey Open Names (contains OS data © Crown copyright and database right 2026) and Northern Ireland OSNI gazetteer data (© Crown copyright). Source attributions are in uk-places.json. 
Searches use publicly indexed posts rather than Facebook's internal feed; results, publication metadata and profile links can be incomplete. Radar dots are decorative search/detection effects, not actual geographic coordinates. Use the app only where authorised to process and retain resulting records. No passwords, privileged API tokens or D1 credentials should be published. JavaScript is obfuscated, not encrypted.

## V29.1 fixes included
Home play/stop and exact enquiry navigation; live draft credit increase notice; price consent above save; server-side refund requests and admin decisions; restored wallet fallback and notification schema repair. Existing pricing and browser storage keys remain unchanged. Admin approval is blocked when the original debit cannot be identified reliably.

## V29.2 updates
- Scanned groups on client Home and admin Automatic search, with links, last scan time and a compact scrolling list. Includes groups queried directly and groups whose indexed post results were returned; discovery-only links do not count.
- Fresh sweeps revisit eligible previously scanned groups. Pause resumes the saved checkpoint; Stop starts a fresh sweep next time. Per-account post inspection memory uses logical product selections, so new products can be checked without rechecking already inspected combinations. Clear scan logs resets group history, sweep progress and the account-wide post-check memory while retaining saved leads, transactions, credits and real usage statistics. The new product-specific memory begins with this release; older rejected posts may reappear on the first sweep.
- Persistent administrator warnings at 50 and 100 monthly metered search requests per saved lead (or 50/100 requests with no leads). Each threshold is sent once per client per UTC month; it includes the triggering query, location, products and search provider. No automatic freeze, no duplicate debits, no background system push.

## V29.3 updates
- Emerald textured dark design, refreshed wallet, cards, radar and navigation. Light theme remains available.
- Group found / Group searched labels; presentation-only background group name resolution with a visible fallback.
- No search, pricing, credit, account or database schema changes.
