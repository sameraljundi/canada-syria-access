# Monitoring checklist (daily + launch + weekly)

Use this before merging sanctions or figures changes to **production** (`main`).

For agent-assisted daily passes, follow [`.cursor/skills/daily-content-monitor/SKILL.md`](../.cursor/skills/daily-content-monitor/SKILL.md): check sources → diff live site → **content plan** → human approve → PR. Do not auto-merge.

## Daily

Minimum pass = **Immediate** items below, plus a quick scan of World Bank Syria press / Finances One if figures or mega-projects may have moved. Output: no-change note, or a short content plan (must / should / draft-only).

**Lead funnel (aggregator → Syrian institutional → GoC/WB primaries):**

1. [news.jard.chat](https://news.jard.chat) / [rebuilding-syria.com](https://www.rebuilding-syria.com) — aggregator lead feeds only; **never** sole citation for legal or IDA claims
2. [SANA English](https://sana.sy/en/) / [SIA news](https://invest.gov.sy/Home/News) / [CBS](https://www.cb.gov.sy/) / MoF press / [MoA](https://moaar.gov.sy/) — official Syrian colour; stage-label carefully
3. Promote to site only after verifying against GoC (GAC / SOR / Gazette) or WB / FATF primaries

**Secondary business-intel tier (weekly skim — market colour only):**

- [syria-report.com](https://syria-report.com) · [oxfordbusinessgroup.com](https://oxfordbusinessgroup.com) (Syria 2026) · [english.enabbaladi.net](https://english.enabbaladi.net)
- [cip.sy](https://cip.sy) · [karamshaar.com](https://karamshaar.com) · [syrianbusinessgateway.com/business-review](https://syrianbusinessgateway.com/business-review/) · [MEES](https://www.mees.com)
- Grant aggregators ([DevelopmentAid](https://www.developmentaid.org), GrantStation, fundsforNGOs) and [neuanfang-syrien.de](https://www.neuanfang-syrien.de) (GIZ) — NGO/partner-channelled leads only; **not** Figures IDA rows
- Do **not** promote commitment totals, SIA opportunity counts, or MoU headlines into KPIs without stage discipline

## Immediate (same day)

- [ ] [GAC — Canadian Sanctions Related to Syria](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/syria-syrie.aspx?lang=eng)
- [ ] [GAC — Canadian sanctions hub](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/index.aspx?lang=eng) (C-219 / enabling-Act rename notices)
- [ ] [Justice Laws — Special Economic Measures (Syria) Regulations](https://laws.justice.gc.ca/eng/regulations/SOR-2011-114/index.html)
- [ ] [Justice Laws — enabling Act consolidation](https://laws.justice.gc.ca/eng/acts/S-14.5/index.html) (short title / C-219 in-force text)
- [ ] Canada Gazette / official amendment notices for Syria regulations
- [ ] [GAC / Canada.ca Syria sanctions announcements](https://www.canada.ca/en/global-affairs/news/2026/02/minister-anand-announces-amendments-to-sanctions-related-to-syria.html)

**If anything changed:** update `site/sanctions.html` and `site/figures.html`, bump `Last reviewed` dates, open a PR → Preview (staging) → human approve → merge.

## Weekly

- [ ] GAC sanctions hub / information and guidance
- [ ] Humanitarian sector guidance (NGO path)
- [ ] General permit / permit expiry notes (historical context after Feb 2026)
- [ ] World Bank Syria press + [Finances One](https://financesone.worldbank.org/countries/syrian%20arab%20republic) (IDA Board rows / STARRT)
- [ ] [FATF increased monitoring](https://www.fatf-gafi.org/en/countries/black-and-grey-lists.html) / FINTRAC if AML pages in scope
- [ ] U.S. overlay primaries (foreign law only): [State — Syria sanctions](https://www.state.gov/syria-sanctions); [OFAC Syria relief advisory](https://ofac.treasury.gov/media/934736/download?inline); Federal Register BIS / SST notices; [S. 3172](https://www.congress.gov/bill/119th-congress/senate-bill/3172) — do not treat committee or letter activity as enacted repeal
- [ ] SIA / CBS / MoF / MoA / SANA / MoT leads (licence ≠ CapEx; strategy ≠ grey-list exit; talks ≠ Board grants; Zain brand launch; Damascus Gate objection window; industrial licence snapshots stay off Figures KPIs)
- [ ] Damascus T2: SANA claimed a trial opening on 11 January 2027; as of 1 January 2027 it had not opened. Recheck SANA / GACA on or after 11 January 2027 before treating T2 as operating
- [ ] Syrian local-law agri/industrial colour: Decree 252 Gazette publication; Decree 253 tariff rates; wheat qard hasan uptake / closing date; Decree 254 two-year window — keep figures off KPIs; Syrian exemption ≠ Canadian export clearance
- [ ] WASH pipe supply (SANA 1 Jan 2027): watch for governorate installation / household-connection evidence. Supply ≠ installed networks; keep quantities off Figures KPIs
- [ ] Decree 250 / Syrian Petroleum Company: Official Gazette publication, commercial registration, and any named PSC / JV award. Corporate statute ≠ CapEx-complete rehab
- [ ] Sham Cash / Decision 1124: watch for a CBS preliminary or final electronic-payments licence. Progress ≠ granted licence and ≠ Canadian payment-rail clearance
- [ ] World Bank pipeline: P515981 education and P515346 STAR Board dates listed 21 January 2027; P517871 railway 16 March 2027; P520667 Sy.R.I.A. 22 September 2027. Promote to the IDA table only after a Board approval press release
- [ ] IsDB–SFD US$90M deposit (31 Dec 2026): watch for cash-transfer / arrears-cleared confirmation and any first named IsDB Syria project approval. Do not add the deposit to the IDA table or US$491M sum
- [ ] If `figures.html` changed: treat as a figures review — Schedule 1 as-announced counts, IDA table, pipeline labels, and other-financing labels
- [ ] Secondary business-intel tier above (Syria Report / OBG / Enab / CIP / Karam Shaar / SBG / MEES) — stage-label; corroborate before publish

## Monthly

- [ ] World Bank Syria indicators (for future Figures expansion)
- [ ] Syrian Investment Authority / market portals (context only — label clearly; do not turn opportunity counts into Figures KPIs)
- [ ] Law-firm cross-jurisdiction notes (secondary — not primary legal claims)
- [ ] NGO / donor call portals (DevelopmentAid, GIZ Neuanfang) — Support/FAQ path only if Canadian-relevant; never IDA table
- [ ] Draft or refresh **Canada–Syria Sanctions Monitor** issue

## Ownership

| Role | Responsibility |
|---|---|
| Editor | Source check + copy |
| Reviewer | Compliance-sensitive claim gate (required for prod) |
| Deploy | Merge to `main` only after Preview QA |

## Rule

**No auto-merge to production for sanctions content.** AI drafts are allowed; human review is mandatory.

## Future — primary URL link-rot monitoring

Not implemented yet. When added, prefer a scheduled Action that HEAD/GETs primary GoC citation URLs (GAC Syria, SOR/2011-114, Canada Gazette notices, FINTRAC advisories linked from the site) and opens a draft PR or issue on non-`200` responses. Until then, spot-check primary links during the Immediate and Weekly passes above.
