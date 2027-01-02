# Content change log

Authoritative log of public-content changes on SyriaInsight.ca. Append a new entry (newest first) when `site/` copy, sources, Tools/Support fields, or sector briefs change. Mirror the same entry on [`site/changelog.html`](../site/changelog.html).

Required by the [Pre-push review gate](PRE_PUSH_GATE.md).

---

## 2027-01-01 — Official pages still being updated after Bill C-219

- **Pages:** `site/sanctions.html` (overview, 16 December 2026 item); changelog
- **Summary:** Global Affairs Canada's Syria page says it is updating its web pages to reflect Bill C-219 and will publish updates over the coming weeks and months. The Sanctions page now says so, and that some official pages may still use the old name of the Act. The existing Bill C-219 statements were checked against the Royal Assent text and did not need changes. Review date unchanged.
- **Sources:** [GAC, Syria sanctions](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/syria-syrie.aspx?lang=eng) and [Bill C-219, Royal Assent](https://www.parl.ca/documentviewer/en/45-1/bill/C-219/royal-assent), both already on References.

## 2027-01-01 — Seven older pages reviewed

- **Pages:** `site/index.html`; `site/about.html`; `site/privacy.html`; `site/support.html`; `site/tools.html`; `site/sectors.html`; `site/sectors/compliance.html`; changelog
- **Summary:** The site owner confirmed reviewing these seven pages, so they now show 1 January 2027 as their review date. The dates on the other pages are unchanged.
- **Sources:** none added or removed.

## 2027-01-01 — How often we update

- **Pages:** `site/about.html` ("How often we update"); changelog
- **Summary:** About no longer promises weekly and monthly updates, because the review dates on older pages did not support that. It now says pages are updated when their official source changes, legal changes come first, and every page shows its last review date.
- **Sources:** none added or removed.

## 2027-01-01 — Arms embargo and terrorist list added

- **Pages:** `site/index.html`; `site/sanctions.html` (`#eased` table and overview); `site/faq.html` (`#q8`); `site/tools.html` and `site/js/tools.js`; `site/references.html`; changelog
- **Summary:** Global Affairs Canada's sanctions measures page (modified 18 December 2026) names Syria among the countries under an embargo on arms and related materials, and its Syria page lists an arms embargo. The site did not mention it. The screening assistant now has a "weapons or military goods" choice, which gives "may be prohibited", and its other results tell the reader to check Canada's list of terrorist entities. The February 2026 regulatory impact statement says activity benefiting a listed terrorist entity remains strictly prohibited apart from humanitarian exceptions. Counts confirmed against the Consolidated Canadian Autonomous Sanctions List (updated 8 December 2026): 32 entities and 230 individuals. Review dates unchanged.
- **Sources:** [GAC, sanctions measures](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/types.aspx?lang=eng) (new on References); [GAC, listed terrorist entities](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/terrorists-terroristes.aspx?lang=eng); [Canada Gazette, SOR/2026-23](https://gazette.gc.ca/rp-pr/p2/2026/2026-02-25/html/sor-dors23-eng.html).

## 2027-01-01 — Repaired the link to Canada's sanctions guidance

- **Pages:** `site/faq.html`; `site/references.html`; `site/sanctions.html`; `site/tools.html` and the screening result (`site/js/tools.js`); nine briefs in `site/sectors/`; changelog
- **Summary:** Global Affairs Canada moved its sanctions guidance page and the old address returned "page not found". Every link now opens the new page. The wording is unchanged.
- **Sources:** [GAC, information and guidance](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/guidance-orientation.aspx?lang=eng), same page at its new address.

## 2027-01-01 — What changed on each brief, clearer About and privacy pages

- **Pages:** all 11 briefs in `site/sectors/`; `site/about.html` (new `#legal-status`); `site/privacy.html`; `site/sectors.html` (footer date); abbreviations in `site/faq.html`, `site/figures.html`, `site/glossary.html`, `site/sanctions.html`; `scripts/sync.mjs`; `docs/PRE_PUSH_GATE.md`; README; changelog
- **Summary:** Each brief now says what changed last and when, taken from this log. About opens with what the site is; the charity and donation statements are unchanged and moved to their own section. Each privacy section starts with an "In plain terms" line, and the terms are unchanged. Privacy and Sector briefs showed two different review dates; both now show 23 July 2026, the date already at the top of each page. European Union, United Nations and FINTRAC are spelled out on first use. No page was reviewed again, and no fact or count changed.
- **Sources:** none added or removed.

## 2027-01-01 — Charts on the Figures page and clearer long pages

- **Pages:** `site/figures.html`; every page with a side menu (sanctions, briefs, glossary, about, privacy, references, FAQ); shared footer and styles; `scripts/sync.mjs`; new `site/favicon.ico`
- **Summary:** The Figures page shows each Schedule 1 count once, as a chart with one square per name, and no longer repeats it in a table. World Bank grants are bars on one scale, and projects not yet approved are outlined bars in their own section. The cost estimate is a range chart. Long pages have a side menu that marks the section being read. The sanctions timeline has a date column that says whether a change is Canadian or US law. On phones, table rows become blocks that fit the screen. The footer columns are even. Facts, counts, sources and review dates are unchanged.
- **Sources:** none added or removed.

## 2027-01-01 — FAQ answers rewritten in plain language

- **Pages:** `site/faq.html` (all 25 answers, `#q1` to `#q25`); `site/js/search-index.js`; changelog
- **Summary:** Each FAQ answer now opens with a short, direct reply, and most questions are reworded. The site owner reviewed the new answers before publication. Counts, dates, topics and question links are unchanged. The export answer (`#q10`) says listed goods, and some users and uses, may still need a US licence. The delisting answer now names Syriatel, which is on the official list of 24 removed entities. The terrorist-financing answer now opens with "Yes" instead of "Possibly", because the Canada Gazette says activity that benefits a listed terrorist entity remains strictly prohibited apart from humanitarian exceptions. Law numbers, exact US dates, S. 3172 and the FATF grey list are no longer in the FAQ and stay on the Sanctions page. Review date unchanged.
- **Sources:** none added to or removed from References.

## 2027-01-01 — New navigation, home page, glossary and plain-language wording

- **Pages:** every page in `site/`; new `site/glossary.html`
- **Summary:** The menu now has six items and a Support button, and the whole site can be searched. The home page opens with "Check your case" and "Read the FAQ", the Schedule 1 counts, and one first step each for investors, banks, NGOs and policy teams. Pages and sections start with an "In plain terms" line, abbreviations are spelled out on first use, and source links name the publisher. The legal notice appears once in the footer, with one short line near the top of pages that need it. Fonts are now hosted on the site. The header and footer come from `scripts/partials/` through `npm run sync`. Facts, counts, sources and review dates are unchanged. FAQ answers keep their wording apart from spelled-out abbreviations and source names; the rewritten answers in `design/` still wait for review. The privacy notice has a new summary line, and its terms are unchanged.
- **Sources:** none added or removed.

## 2027-01-01 — Count corrected to 230, real support form, new screening questions

- **Pages:** `site/index.html`; `site/faq.html` (`#q1`, `#q6`, `#q13`); `site/sanctions.html`; `site/figures.html`; `site/sectors/investment.html`; `site/sectors/compliance.html`; `site/sectors/contribution.html`; `site/sectors/banking.html`; `site/tools.html`; `site/support.html`; `site/privacy.html`; changelog
- **Summary:** Corrected individuals on Schedule 1, as announced in February 2026, from 229 to 230. The Global Affairs Canada release states 230, and the Canada Gazette text agrees: 225 before the change, one removed, six added. This corrects our figure; the official count did not change. Support now sends requests through Formspree instead of opening an email app, and the privacy notice says so, with a new effective date of 1 January 2027. The screening assistant has no default answers, needs all five questions answered, and separates "checked" from "not checked yet" on Schedule 1. Unchecked or unsure answers now give "Needs review", and so does NGO aid work with a US, EU or UK link. "In 2026" removed from the FAQ heading and two FAQ questions; FAQ answers are otherwise unchanged. Also fixed the light and dark themes on every page and added search-engine metadata.
- **Sources:** [GAC news release, February 2026](https://www.canada.ca/en/global-affairs/news/2026/02/minister-anand-announces-amendments-to-sanctions-related-to-syria.html); [Canada Gazette, SOR/2026-23](https://gazette.gc.ca/rp-pr/p2/2026/2026-02-25/html/sor-dors23-eng.html). Both were already on References.

## 2027-01-01 — WASH pipe supply, Decree 250, Sham Cash licensing, IDA pipeline notes

- **Pages:** `site/sectors/wash.html`; `site/sectors/energy.html` (`#oil`); `site/sectors/banking.html`; `site/sectors/contribution.html` (`#r6`, `#r7`); `site/figures.html` (`#wb-ida` pipeline notes only); `site/references.html` (`#wb-ida`, `#syria-local`); changelog; `docs/MONITORING_CHECKLIST.md`
- **Summary:** SANA 1 January 2027 reported Energy Ministry delivery of about 420 km of drinking-water and sewer pipe (381,544 m / 38,550 m / 210,083 fittings) to utilities via the General Establishment for Drinking Water and Sanitation. Recorded as supply colour, not installed networks or household connections; quantities kept off Figures KPIs. Minister US$10bn / US$10bn 2030 water-cost frame held. SANA 31 December 2026 Decree 250 recorded Syrian Petroleum Company initial capital US$20M, transfer of public oil/refining corporation rights, and state ownership of underground reserves — corporate-law colour, not a PSC award. Secondary sukuk/borrowing colour held pending Gazette or decree text. SANA 31 December 2026 Sham Cash note recorded CBS preliminary-licence progress under Decision 1124; no preliminary or final licence reported. Figures pipeline notes add P515981 Integrated Education Recovery (~US$65M IDA; Board date listed 21 Jan 2027) and P520667 Sy.R.I.A. (~US$200M IDA; Board date listed 22 Sep 2027). IDA table and US$491M sum unchanged. Schedule 1 as-announced Feb 2026 counts unchanged. Lawful ≠ bankable.
- **Sources:** [SANA pipe supply, 1 Jan 2027](https://sana.sy/en/syria/2373066/); [SANA Decree 250, 31 Dec 2026](https://sana.sy/en/presidency/2372819/); [SANA Sham Cash, 31 Dec 2026](https://sana.sy/en/economic/2372809/); [WB P515981](https://projects.worldbank.org/en/projects-operations/project-detail/P515981); [WB P520667](https://projects.worldbank.org/en/projects-operations/project-detail/P520667).

## 2027-01-01 — IsDB–SFD US$90M deposit for Syria arrears

- **Pages:** `site/figures.html` (`#wb-ida` other-financing paragraph); `site/references.html` (`#wb-ida`); changelog
- **Summary:** Replaced the Figures IsDB “talks only” line with the 31 December 2026 IsDB–Saudi Fund for Development US$90M investment deposit. SFD provides the deposit; IsDB administers it as temporary bridge financing to help settle Syria’s arrears to IsDB, with the stated aim of resumed IsDB sovereign financing. The 31 December statements did not confirm cash transfer, completed arrears clearance, or an approved Syria project. Kept off the IDA table and off the US$491M arithmetic sum. Schedule 1 as-announced Feb 2026 counts unchanged. No new IDA Board row. Held: Finance Minister 2 Dec 2026 20%/80% restructuring outline pending a SANA URL; November 2026 SFD US$403M+ six-loan package unless separately approved.
- **Sources:** [IsDB, 31 Dec 2026](https://www.isdb.org/news/isdb-and-sfd-sign-us90-million-investment-deposit-agreement-to-help-resume-development-financing-in-syria-and-support-its-recovery); [SPA, 31 Dec 2026](https://www.spa.gov.sa/N2769187).

## 2027-01-01 — Decree 252 / wheat qard hasan, Decree 254, Damascus T2 detail

- **Pages:** `site/sectors/agri-food.html`; `site/sectors/contribution.html` (`#r5`); `site/faq.html` (`#q15`); `site/sectors/investment.html` (`#market-entry`); `site/sectors/mega-projects.html`; `site/references.html` (`#syria-agri`, `#mega-projects`); changelog
- **Summary:** Decree No. 252 of 2026 (SANA 31 Dec 2026; in force 1 Jan 2027) recorded as a Syrian exemption from customs duties and other fees/taxes for listed new/used agricultural tractors, harvesters, and threshers. Ministry of Agriculture wheat qard hasan (applications opened 31 Dec 2026) recorded as an in-kind, interest-free seed/urea/fuel programme — not a presidential decree. Decree No. 254 of 2026 recorded as a two-year Syrian exemption for imported production lines and industrial machinery for licensed plants; spare parts imported separately excluded. Damascus T2 stage unchanged: trial opening claimed 11 Jan 2027; SANA had not reported an opening as of 1 Jan 2027. Extra T2 detail from the 28 Dec SANA statement (~13,000 m²; claimed 1.5 million passengers/year; first Copenhagen flight; T1 rehab ~6 months). Loan/duty figures kept off Figures KPIs. STAR remains pipeline. Official Gazette issue for Decree 252 not independently fetched. Decree 253 tariff rates held. Lawful ≠ bankable.
- **Sources:** [SANA Decree 252](https://sana.sy/en/economic/2372842/); [SANA wheat loans](https://sana.sy/en/economic/2372833/); [SANA Decree 254](https://sana.sy/en/economic/2372858/); [SANA Damascus T2, 28 Dec 2026](https://sana.sy/en/syria/2372216/).

## 2027-01-01 — Zain operating claim, Damascus Gate proposal, industrial MoUs and licence snapshot

- **Pages:** `site/sectors/mega-projects.html`; `site/sectors/telecom.html`; `site/sectors/real-estate.html`; `site/references.html` (`#mega-projects`, `#secondary-syria-business`); changelog
- **Summary:** Zain Syria stage → SANA-claimed MTN network takeover on 1 Jan 2027 (more than 6 million subscribers; US$747m 20-year licence; 75/25 with the Syrian Sovereign Fund). Brand launch remains pending. Damascus Gate / Gateway (~US$26bn) listed as a non-binding governorate proposal with a one-month owner objection window; kept off the started Top 10. Industrial list adds Al-Fayhaa white cement (Tadawul/Argaam inauguration; production start claimed Mar 2026 via Syria.tv relay) plus TALCO–LUMAC and Al Jouf Cement–SSF six-month MoUs. Ministry of Industry snapshot (5,561 licences Jan–Nov 2026; 857 completed; 8,018 workers) published as as-of colour, not a Figures KPI. Transport adds MoT SETS supervision award for the 426 km Damascus–Deir ez-Zor road (ministry ~US$320m project cost); construction start not confirmed. Held: JPMorgan Zain-payment secondary accounts; US$81bn-scale MoU totals; unconfirmed Gulf road starts.
- **Sources:** [SANA Zain takeover](https://sana.sy/en/economic/2372974/); [Zain Group licence agreement](https://www.zain.com/en/press-release/zain-syria-license-agreement); [SANA Damascus Gateway, 25 Dec 2026](https://sana.sy/en/investment/2371438/); [SANA exhibition, 27 Dec 2026](https://sana.sy/en/syria/2371966/); [SANA presidential review, 31 Dec 2026](https://sana.sy/en/syria/2372889/); [SANA industrial licences, 16 Dec 2026](https://sana.sy/en/economic/2369014/); [MoT SETS highway, 17 Nov 2026](https://www.mot.gov.sy/news/3418); [Argaam Al-Fayhaa, 24 Jul 2025](https://www.argaam.com/en/article/articledetail/id/1830181); [Tadawul TALCO](https://www.saudiexchange.sa/wps/portal/saudiexchange/newsandreports/issuer-news/issuer-announcements/issuer-announcements-details/?anCat=1&anId=99657&cs=4143&locale=en); [Tadawul Al Jouf](https://www.saudiexchange.sa/wps/portal/saudiexchange/newsandreports/issuer-news/issuer-announcements/issuer-announcements-details/?anCat=1&anId=99662&cs=3091&locale=en); [Syria.tv Al-Fayhaa production relay](https://www.syria.tv/%D8%A3%D9%88%D9%84-%D9%85%D8%B9%D9%85%D9%84-%D9%84%D9%84%D8%A5%D8%B3%D9%85%D9%86%D8%AA-%D8%A7%D9%84%D8%A3%D8%A8%D9%8A%D8%B6-%D9%81%D9%8A-%D8%B3%D9%88%D8%B1%D9%8A%D8%A7-%D9%8A%D8%A8%D8%AF%D8%A3-%D8%A7%D9%84%D8%A5%D9%86%D8%AA%D8%A7%D8%AC-%D8%A8%D9%80-150-%D8%A3%D9%84%D9%81-%D8%B7%D9%86-%D8%B3%D9%86%D9%88%D9%8A%D8%A7%D9%8B).

## 2026-12-31 — U.S. overlay: E.O. 14312, Caesar repeal, SST, and Dec 2026 BIS easing

- **Pages:** `site/sanctions.html` (`#us-overlay` + timeline); `site/faq.html` (Q10, Q18–Q19); `site/sectors/aml-cft-kyc.html`; `site/sectors/banking.html`; `site/sectors/telecom.html`; `site/sectors/energy.html`; `site/references.html` (`#foreign-us-sst`); changelog
- **Summary:** Documented the U.S. Syria overlay as foreign law, not Canadian Schedule 1 clearance. E.O. 14312 (30 Jun 2025) revoked the comprehensive Assad-era programme; Congress repealed the Caesar Act on 18 Dec 2025 (P.L. 119-60 §8369) with 180-day reports and no automatic snapback; SST rescission effective 24 Aug 2026 remains on the timeline; BIS final rule effective 8 Dec 2026 moved Syria to EAR Country Group B and generally removed the EAR99 licence requirement unless another control applies. Remaining SDN designations, remaining CCL / end-user controls, and the 2003 Syria Accountability Act (waived, not repealed on this review) still bind U.S. touchpoints. S. 3172 is not enacted. PD 2027-05 is military-assistance eligibility, not a sanctions repeal. Canadian Schedule 1 as-announced Feb 2026 counts unchanged. Lawful ≠ bankable.
- **Sources:** [U.S. State — Syria sanctions](https://www.state.gov/syria-sanctions); [E.O. 14312](https://www.federalregister.gov/documents/2025/07/03/2025-12506/providing-for-the-revocation-of-syria-sanctions); [P.L. 119-60](https://www.congress.gov/bill/119th-congress/senate-bill/1071/text/pl); [Federal Register SST](https://www.federalregister.gov/documents/2026/08/31/2026-17653/rescission-of-the-state-sponsor-of-terrorism-determination-regarding-syria); [BIS 8 Dec 2026](https://www.federalregister.gov/documents/2026/12/10/2026-25027/revisions-to-syrias-country-group-status-under-the-export-administration-regulations); [PD 2027-05](https://www.federalregister.gov/documents/2026/12/02/2026-24499/presidential-determination-on-eligibility-of-the-syrian-arab-republic-to-receive-defense-articles); [OFAC Dec 2026 advisory](https://ofac.treasury.gov/media/934736/download?inline); [S. 3172](https://www.congress.gov/bill/119th-congress/senate-bill/3172) (not enacted).

## 2026-12-31 — C-219 enabling-Act rename + Damascus T2 trial-opening claim

- **Pages:** `site/sanctions.html`; `site/faq.html`; `site/sectors/aml-cft-kyc.html`; `site/figures.html` (`#wb-ida` pipeline notes); `site/sectors/mega-projects.html`; `site/references.html`; draft project lists; changelog
- **Summary:** Bill C-219 (S.C. 2026, c. 28; Royal Assent 16 Dec 2026) renamed SEMA to the *Global Sanctions and Special Economic Measures Act (Sergei Magnitsky Law No. 2)* and amended enabling-statute listing grounds / penalties. Site keeps SEMA as shorthand. Schedule 1 as-announced Feb 2026 counts unchanged; SOR/2011-114 last amended 13 Feb 2026; Justice Laws consolidation current to 7 Dec 2026 at review. Damascus airport stage → SANA-claimed T2 trial opening 11 Jan 2027 (T1 rehab pending; not full concession delivery). STAR P515346 Board date listed 21 Jan 2027 and railway P517871 / US$3.9M prep grant remain pipeline — no new IDA Board row. FATF Oct 2026 grey-list cite held. UCC power stage held at early works.
- **Sources:** [GAC Syria](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/syria-syrie.aspx?lang=eng); [GAC sanctions hub](https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/index.aspx?lang=eng); [C-219 Royal Assent](https://www.parl.ca/documentviewer/en/45-1/bill/C-219/royal-assent); [SOR/2011-114](https://laws.justice.gc.ca/eng/regulations/SOR-2011-114/index.html); [SANA Damascus T2](https://sana.sy/en/syria/2372216/); [WB P515346](https://projects.worldbank.org/en/projects-operations/project-detail/P515346); [MoA STAR 6 Dec 2026](https://moaar.gov.sy/article/400985); [MoT railway prep](https://www.mot.gov.sy/news/3436); [WB P517871](https://projects.worldbank.org/en/projects-operations/project-detail/P517871).

## 2026-12-04 — UCC early works + Hama Park execution stage bumps

- **Pages:** `site/sectors/mega-projects.html`; `site/sectors/energy.html`; `site/sectors/real-estate.html`; `site/references.html` (`#mega-projects`); draft project lists; changelog
- **Summary:** UCC ~5 GW power stage → MoEnergy-claimed early works / site prep at all four agreed sites (2 Jul 2026) — still not plants online; financing colour retained. Hama 11-project pack note: Hama Park reported moving to execution (SIA 29 Nov 2026) — not CapEx-complete. No new SOR; no new IDA Board row; STAR agri remains pipeline.
- **Sources:** [MoEnergy UCC early works](https://moenergy.gov.sy/en/news/initial-phase-begins-for-power-generation-projects-in-deir-ez-zor-and-rural-aleppo-1); [SIA Hama Park](https://invest.gov.sy/Home/GetNews/6211fe21-60af-4261-a2ef-d24ce56e49b7); existing Reuters / Enab UCC cites.

## 2026-11-26 — Per-sector project lists on mega hub

- **Pages:** `site/sectors/mega-projects.html` (`#by-sector`, `#energy`, `#transport`, `#real-estate-projects`, `#telecom-projects`, `#industrial`); embeds on `energy.html`, `real-estate.html`, `telecom.html`; banking institutional note; draft `drafts/syria-sector-project-lists-2026-11.md`; references (Enab Aleppo airport); changelog
- **Summary:** Kept cross-sector Top 10; added per-sector stage-ranked tables (up to 10, not padded): Energy 4, Transport 6, Real estate 4, Telecom 2, Industrial 2. Banking explicitly not a CapEx Top 10. Same started≠de-risked rules.
- **Sources:** Existing mega/SIA/WB/company cites; [Enab Aleppo airport](https://english.enabbaladi.net/archives/2026/09/saudi-fund-to-upgrade-aleppo-airport-for-over-2m-passengers/) (secondary).

## 2026-11-26 — Secondary Syria business intel (Karam Shaar, Enab, Syria Report, OBG)

- **Pages:** `site/sectors/banking.html`; `site/sectors/mega-projects.html`; `site/references.html` (`#secondary-syria-business`); `docs/MONITORING_CHECKLIST.md`; changelog
- **Summary:** Expanded monitoring with secondary business-intel tier (Syria Report, OBG, Enab, CIP, Karam Shaar, SBG, MEES; grant aggregators / GIZ as NGO leads only). Banking: private-bank capital-scale cite from Karam Shaar. Mega: UCC power financing colour (Enab); Gulf roads ~US$646M / 1,124 km as Syria Report secondary lead pending ministry corroboration; Arada/Alabbar demoted. No new SOR; no new IDA Board row; no SWIFT clearance claim.
- **Sources:** [Karam Shaar private banks](https://karamshaar.com/our-work/blog/can-syrias-private-banks-actually-shoulder-the-burden-of-financing-economic-development/); [Enab Baladi JPMorgan/UCC financing](https://english.enabbaladi.net/archives/2026/08/jpmorgans-7-billion-financing-for-syrias-largest-deal/); [Syria Report roads](https://syria-report.com/gulf-firms-secure-usd-646-million-in-contracts-to-rehabilitate-1124-km-of-roads/); [OBG Syria 2026 economy](https://oxfordbusinessgroup.com/reports/syria/2026-report/economy/recovery-foundations-institutional-reform-reconstruction-and-renewed-investment-are-laying-the-groundwork-for-long-term-economic-improvement-overview/); [SBG Business Review](https://syrianbusinessgateway.com/business-review/).

## 2026-11-26 — Thorough refresh (FATF Oct, WB visit/STARRT, SIA stages)

- **Pages:** `site/sectors/aml-cft-kyc.html`; `site/sectors/banking.html`; `site/figures.html` (`#wb-ida`); `site/sectors/mega-projects.html`; `site/sectors/real-estate.html`; `site/references.html`; `site/sanctions.html` (review date); changelog; `docs/MONITORING_CHECKLIST.md`
- **Summary:** FATF increased-monitoring cite → 30 Oct 2026 (Syria still grey list); CBS Strategy 2026–2030 AML/KYC/BO pillar + correspondent/SWIFT rebuild as secondary ops colour only (not clearance); WB 18 Nov Damascus visit reconfirms US$491M five IDA grants, STARRT MDTF, CPF prep — no new Board row; STAR agri ~US$175M and railway remain pipeline; EU ~€620M and IsDB/EIB/IFC talks labelled non-IDA financing context; SIA stage notes (Damascus airport visit, Beaumont licence, Al-Olabi / Aleppo pack, Musalmiya cement, Hama 11-project launch) without promoting MoUs as CapEx-complete. No new SOR; Schedule 1 as-announced Feb 2026 unchanged.
- **Sources:** [FATF increased monitoring 30 Oct 2026](https://www.fatf-gafi.org/en/publications/High-risk-and-other-monitored-jurisdictions/increased-monitoring-october-2026.html); [CBS Strategy 2026–2030 PDF](https://www.cb.gov.sy/downloads/files/1778057803.PDF); [WB 18 Nov 2026](https://www.worldbank.org/en/news/press-release/2026/11/18/world-bank-managing-director-in-damascus-a-long-term-partnership-for-syria-s-recov); [SIA Beaumont](https://invest.gov.sy/Home/GetNews/e5c4dc44-75f6-45bf-9e6e-ca670f0d4a58); [SIA Al-Olabi](https://invest.gov.sy/Home/GetNews/515fd0e1-b8ad-4eae-9fc2-0173e1724da3); [SIA airport visit](https://invest.gov.sy/Home/GetNews/3c65b446-3762-464a-a916-0bd38ab7889c); [SIA news hub](https://invest.gov.sy/Home/News); [MoA STAR prep](https://moaar.gov.sy/article/683075); [EU ~€620M note](https://north-africa-middle-east-gulf.ec.europa.eu/news/eu-opens-new-chapter-its-relations-syria-2026-01-09_en).

## 2026-09-27 — Tartous MHC milestone + daily-monitor review bump

- **Pages:** `site/sectors/mega-projects.html`; `site/references.html` (`#mega-projects`); last-reviewed on sanctions, figures, AML, banking; changelog
- **Summary:** DP World Tartus CapEx update — company reports three mobile harbour cranes delivered 17 Aug 2026 (after first MHC 1 Jul 2026); ~40% capacity claim labelled company figure. Daily monitor verify: no new GoC SOR package; no new Board-approved IDA row (railway / secondary $50M transport claims remain pipeline / unconfirmed).
- **Sources:** [DP World, 17 Aug 2026](https://www.dpworld.com/en/news/dp-world-advances-syrias-economic-recovery-through-port-of-tartous-modernisation).

## 2026-09-04 — Cross-jurisdiction refresh (US SST + Canada Dec 2025 + AML/WB)

- **Pages:** `site/sanctions.html` (timeline); `site/faq.html` (Q18–Q19); `site/sectors/aml-cft-kyc.html`; `site/sectors/banking.html`; `site/figures.html` (review date only); `site/references.html` (`#foreign-us-sst` + GoC Dec 2025); changelog
- **Summary:** Documented U.S. State Sponsor of Terrorism rescission (effective 24 Aug 2026) as foreign overlay; strengthened Canada Dec 2025 State Immunity / HTS delisting with Canada.ca primary; cross-linked WB FS IDA AML/FIU capacity without claiming FATF grey-list exit. Lawful ≠ bankable framing unchanged; Schedule 1 as-announced Feb 2026 counts unchanged.
- **Sources:** [Federal Register SST rescission](https://www.federalregister.gov/documents/2026/08/31/2026-17653/rescission-of-the-state-sponsor-of-terrorism-determination-regarding-syria); [State Jul 2026 process notice](https://www.state.gov/releases/office-of-the-spokesperson/2026/07/initiating-rescission-process-of-syrias-designation-as-a-state-sponsor-of-terrorism); [Canada.ca 5 Dec 2025](https://www.canada.ca/en/global-affairs/news/2025/12/canada-announces-measures-related-to-syria.html); [SOR/2025-251](https://gazette.gc.ca/rp-pr/p2/2025/2025-12-17/html/sor-dors251-eng.html); [WB FS 7 Aug 2026](https://www.worldbank.org/en/news/press-release/2026/08/07/syria-world-bank-approves-us-100-million-grant-for-financial-sector-modernization); FATF increased monitoring 19 Jun 2026 (existing).

## 2026-08-08 — Homepage economic-access refresh

- **Pages:** `site/index.html`; `site/css/styles.css` (hero title width); changelog; CI
- **Summary:** Reframed Home as economic-access research hub (not sanctions dashboard): new hero, removed Schedule 1 KPIs from first viewport, added Research you can use (contribution, mega-projects, sectors, WB IDA, AML, investment), reordered Start here, legal baseline below fold.
- **Sources:** Existing GoC announcement links retained in legal baseline; no new legal claims.

## 2026-08-08 — WB Financial Sector Modernization $100M (Figures)

- **Pages:** `site/figures.html` (`#wb-ida` fifth row); `site/sectors/banking.html`; `site/references.html`; draft `drafts/syria-wb-ida-engagement-2026-08.md`; CI
- **Summary:** Promoted Syria Financial Sector Modernization Project (US$100M IDA; Board 6 Aug / PR 7 Aug 2026) from pipeline to confirmed. Syrian-side financing framing; not SWIFT reconnect; not Canadian bank clearance. Railway remains pipeline. Listed-grant arithmetic sum US$491M.
- **Sources:** [WB 7 Aug 2026](https://www.worldbank.org/en/news/press-release/2026/08/07/syria-world-bank-approves-us-100-million-grant-for-financial-sector-modernization).

## 2026-08-08 — World Bank IDA grants on Figures

- **Pages:** `site/figures.html` (`#wb-ida`); `site/sectors/wash.html`; `site/sectors/contribution.html` (power/WASH notes); `site/sectors/banking.html` (Figures cross-link); `site/references.html` (`#wb-ida`); draft `drafts/syria-wb-ida-engagement-2026-08.md`; CI
- **Summary:** Criteria-gated table of Board-approved IDA grants (electricity $146M; PFM $20M; water $150M; health $75M). Arrears/eligibility + $216bn cost-frame hygiene. Financial Sector ~$100M initially held as pipeline (promoted same day once WB PR published).
- **Sources:** World Bank press releases (Jun 2025; Mar 2026; Apr 2026); WB Syria country page; Finances One.

## 2026-07-23 — Mega-projects & bids research brief

- **Pages:** `site/sectors/mega-projects.html` (new); Sectors hub featured card; banking / energy / telecom / real-estate / contribution / investment / FAQ cross-links; Tools/Support `mega-projects` option + `site.js`; References `#mega-projects`; CI
- **Summary:** Ingested skeptic-tested mega-projects ranking (ops / CapEx / concession / tender / MoU stages). Investor Guides used only for short Canadian-facing sector-context paraphrase — not as deal evidence. Dropped Aug 2025 $14bn MoU ceremony, Starlink, TAV≠energy, WB $216bn-as-deal.
- **Sources:** DP World; AD Ports / CMA; SANA; Tadawul (stc SilkLink); Reuters power; AP pipeline; White & Case airport; WINEP / Forbes / ARI secondary; WB $216bn cost frame; *Doing Business in Syria* paraphrase attribution only.

## 2026-07-23 — Compliance audit fixes

- **Pages:** sitewide footers; `tools.html`; `index.html`; `sanctions.html`; `faq.html`; `privacy.html`; `404.html`; `docs/PRE_PUSH_GATE.md`; `docs/CONTENT_PIPELINE.md`; `docs/MONITORING_CHECKLIST.md`; CI
- **Summary:** Removed developer “next sprint” note; definitive NPO footer (independent research / not currently CRA charity); Changelog on all footers; renamed Decision→Screening assistant; OFAC/foreign-regime callouts on Sanctions and FAQ; Privacy Formspree/Vercel + cross-border disclosure; gate checklist hardened.
- **Sources:** GAC Essential information (cross-jurisdiction principle); existing GoC baseline unchanged.

## 2026-07-22 — AML / CFT / KYC decision brief

- **Pages:** `site/sectors/aml-cft-kyc.html` (new); hub featured + grid; banking / compliance / FAQ Q16–Q23 / investment / contribution cross-links; Tools/Support `aml-cft-kyc` option + `site.js`; References (FINTRAC, PCMLTFA, FATF, GAC FAQ); CI
- **Summary:** Ingested gated AML/CFT/KYC research as a Canadian-first obligations & friction brief (three-track SEMA ≠ AML ≠ CFT; GAC FAQ bankability; CFT residual; FATF grey list + FINTRAC advisory; KYC/BO ≥25%; practical checklist). Distinct from RegTech `compliance.html`.
- **Sources:** GAC FAQ / Essential information / terrorists; SOR/2026-23; PCMLTFA / PCMLTFR; Criminal Code s. 83.03; FINTRAC guidance + 15 Jul 2026 advisory; FATF increased monitoring 19 Jun 2026; EU/UK foreign overlay; Cassels secondary.

## 2026-07-22 — Sectors PR2: compliance, agri-food, WASH briefs

- **Pages:** `site/sectors/compliance.html`, `agri-food.html`, `wash.html` (new); hub + contribution links; banking cross-link; Tools/Support sector options + `site.js`; References (StatCan 16-511); CI
- **Summary:** Closed contribution-ranking gaps #3/#5/#7 with dedicated Canadian-first briefs; SWIFT-reconnect kill on compliance; FAO + chemicals diligence on agri-food; WB WASH demand class on wash; logistics remains unranked.
- **Sources:** GAC / SOR; FAO GIEWS; World Bank reconstruction release; StatCan ECT Daily + cleantech taxonomy; Cassels secondary on compliance only.

## 2026-07-22 — Contribution ranking (research-report ingest)

- **Pages:** `site/sectors/contribution.html` (new); `site/sectors.html` (hub); `site/sectors/energy.html`, `telecom.html`, `real-estate.html` (dossier enrichment); `site/references.html`; `.github/workflows/build.yml`
- **Summary:** Published ranked “where Canadians may contribute” research (method A1–A5 + skeptic, top 7, dropped-claim callout) from the gated research report; deepened energy (WB/StatCan power-first), telecom (SOR telecom-monitoring repeal + delist caveat), and real-estate/construction (WB residential/non-res); agri/WASH/compliance briefs deferred.
- **Sources:** World Bank ($216B; SEEP $146M); StatCan ECT; FAO GIEWS; GAC / SOR/2026-23; Cassels and Reuters labelled secondary.

## 2026-07-22 — Canadian investment lens under Sectors

- **Pages:** `site/sectors/investment.html` (new); `site/sectors.html` (hub featured link); `site/faq.html` (Q13 link); `.github/workflows/build.yml`
- **Summary:** Ingested the gated Canadian investment-2026 draft as a Sectors subpage (not a fifth market brief): SEMA in-force vs announce dates, Schedule 1 / delistings, lawful ≠ processable, sector cross-links, Syrian local-law market-entry caveats (no tax % / no DTA claim), investor checklist + short FAQ. Secondary Investor Guides paraphrase + attribution only.
- **Sources:** GAC Syria; SOR/2011-114; Canada Gazette SOR/2026-23; Feb 2026 GAC news release and backgrounder; GAC sanctions guidance; secondary *Doing Business in Syria* (attribution via References).

## 2026-07-22 — Canadians doing business with Syria FAQ

- **Pages:** `site/faq.html` (new); nav/footer on public pages; `site/index.html` (Start here); `site/css/styles.css` (FAQ accordion); `.github/workflows/build.yml`
- **Summary:** Published 25-question FAQ from the gated draft: SEMA in-force vs announce dates, Schedule 1 / delistings, trade/services, investment caveats, lawful ≠ bankable, cross-border analysis labels, NGO vs commercial, compliance checklist. Primary GoC cites; no clearance language; list counts as announced Feb 2026.
- **Sources:** GAC Syria sanctions page; SOR/2011-114; Canada Gazette SOR/2026-23 (also added to `site/references.html`); Feb 2026 GAC news release and backgrounder; GAC sanctions guidance.

## 2026-07-19 — Tools/Support economic sector field + public changelog

- **Pages:** `site/tools.html`, `site/support.html`, `site/js/site.js`, `site/changelog.html`, `site/about.html`, `site/references.html`
- **Summary:** Harmonized audience Segment values across Tools and Support; added required Economic sector field aligned to Investor Guide sectors (banking, energy, telecom, real estate, humanitarian, cross-cutting); Tools result links to related sector briefs; Support mailto includes sector; published content change log page.
- **Sources:** GAC / SOR (unchanged legal baseline); secondary Investor Guides remain paraphrase-only ([SOURCE_LICENSING.md](SOURCE_LICENSING.md)).

## 2026-07-19 — Business sector briefs (guides reuse)

- **Pages:** `site/sectors.html`, `site/sectors/banking.html`, `site/sectors/energy.html`, `site/sectors/telecom.html`, `site/sectors/real-estate.html`, `site/references.html` (Secondary — US), `docs/SOURCE_LICENSING.md`
- **Summary:** Canadian-first sector briefs for banking, energy (oil/gas/electricity), telecom, and real estate; paraphrase + attribution for State-funded Investor Guides; no PDF republish on the public site.
- **Sources:** GAC Syria sanctions, SOR/2011-114, Feb 2026 GAC announcements; secondary *Doing Business in Syria* Investor Guides (Apr 2026; Creative Associates / Karam Shaar).
