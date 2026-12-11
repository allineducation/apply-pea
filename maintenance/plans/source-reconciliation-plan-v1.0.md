# PEA sources → one aligned system: reconciliation plan v1.0

Prepared for Danny Hernández · December 11, 2026 · Audience: internal (Danny) · Scope: current season (FA26), plan plus safe fixes

## 1. The ask

Four sources feed this hub, and they don't agree with each other:

| # | Source | What Danny flagged |
| --- | --- | --- |
| A | **Planning workbook**: [PEA_Planning_Reference_v2.8.7](https://docs.google.com/spreadsheets/d/1m1AuOLX_z6exqBaT2C7DL7NMEGti45H7dxdSE3nv0nQ/edit) (Google Sheet) | Missing season-material links and module updates and details |
| B | **Family resources workbook**: [PEA_Parent_Family_Resources_BIL_v2.1.0](https://docs.google.com/spreadsheets/d/1GskvBQIIMYZvm09n7a8X8vGMv8ZgTYHUj4MpMQywqsI/edit) (Google Sheet) | Missing many resources that are on the hub |
| C | **Airtable · PEA** (`appIqlWqvk2HkHVRM`), Modules table | Missing session materials and curriculum details and updates |
| D | **Airtable · PEA Resource List** (`app1VeAGxcVHsV2bQ`) | Not aligned with the workbook or the hub |

The hub is apply-pea (this repo): `site/assets/js/facts.js` holds modules and cohorts, and `site/assets/js/resources.js` is generated from D.

## 2. Recommended source of truth: one owner per kind of fact

The sources drift because more than one of them claims the same fact. The fix is to give each fact one owner. Every other source either mirrors that owner or links to it.

| Fact | Owner (edit here) | Mirrors (copy, don't edit) | Why |
| --- | --- | --- | --- |
| **Materials and resources** (links, titles, classes, topics, status) | **D · PEA Resource List** › Resources | Hub `resources.js` (automatic sync); A › Session Materials (inventory copy) | Decided 2026-11-14 (README v0.24.0; CLAUDE.md). The sync and the parity check already enforce it |
| **Resource candidates** not yet reviewed | **D**, as *To review* rows | B (research notes and evidence) | One review queue. B stays the place where research is done |
| **Curriculum** (module codes, titles, descriptions, objectives, versions) | **A · Planning workbook** (curriculum reference) | C › Modules; hub `facts.js` module descriptions | A's Contents tab already calls itself "the authoritative PEA curriculum/scheduling reference" |
| **Session dates and cohorts** | **C › Calendar** | Hub `facts.js` cohorts; A › Cohort Calendar | Hub metadata already names "Airtable · PEA · Calendar" as its source |
| **Leadership opportunities** | D › Leadership Opportunities | Hub *Oportunidades de liderazgo* page (sync; public fields only) | Added in v0.25.0 (2026-12-10); see runbook §9 and `maintenance/specs/leadership-opportunity.v1.json` |

Rule of thumb for staff: **a link lives in the Resource List, words about a module live in the Planning workbook, and a date lives in the Calendar.**

## 3. What I found (checked 2026-12-10)

Method: links are compared by Google Drive file ID where there is one, and otherwise with the repo's own rules in `maintenance/specs/resource-record.v1.json` → `dedupe.normalize`: drop the scheme, a leading `www.`, `#fragment`, tracking parameters (`utm_*`, `fbclid`, `gclid`, `usp`) and a trailing slash, and **keep every other query parameter**, because YouTube `?v=` and Drive `?id=` identify the file. The hub snapshot is `main` at 96d7201 (README v0.24.2). Use the same rules every time you repeat this check (Phase 5).

### 3.1 Hub ↔ D · Resource List: aligned ✅

- 375 distinct Published link keys in D; the hub has the same 375. **No hub link is missing from D, and none of D's Published links is missing from the hub.**
- D holds 438 rows: 248 Published (188 outside resources, 58 AIE materials, **2 with no Kind**), 186 *To review* (**none with a Kind**) and 4 Archived.
- **73 link keys appear on more than one row**, for example the Keep Learning CA pages, Colorín Colorado node 36889 and azed.gov/parents as both Published and *To review*, and everyoneon.org/espanol twice as *To review*.
- A **Leadership Opportunities** table (`tblLljFLPgWNMK8Tq`) feeds the hub's *Oportunidades de liderazgo* page (v0.25.0, merged after this check). It's documented in runbook §9 and was outside this comparison.

### 3.2 A · Planning workbook: missing hub links (fixed, see §5)

- Session Materials held 385 rows; Change Log SR-001 to SR-010 stop at hub v0.23.6 and note "Airtable not synced".
- **130 hub links were not recorded:** 35 AIE materials or presentations (MMATH 6T, MOPHS 6R, MEXCP 7T, MCENG 7R, MSELF 8T, MPIP1 9T) and 95 outside resources (MOPHS 29, MEXCP 20, MPIP1 19, MCENG 9, MMATH 5, MCOMM 2, MREAD 2, plus 9 topic-only).
- Module description edits recorded in the README (MCOMM "docentes", MPIP1 "stakeholders", MORIE nine-week wording, MSAFE "nine social determinants") are not marked in A as carried to C. SR-004 says "Airtable descriptions not updated".

### 3.3 C · Airtable PEA › Modules: stale material links

- 21 records: 20 modules plus **one blank record** (`rec40UMhGsMPsUvOW`).
- Material link fields (Participant Worksheet ES/EN, Comm Tool, Resource-Other, Presentation URLs) **match the hub for only one module (MHIST)**.
  - Different from the hub: worksheets for MOPHS, MEXCP, MCOMM, MQUAL, MORIE (still v1.0.0; superseded by v1.1.1), MRGHT, MCENG and MSELF; comm tools for MDIGI, MHOME, MREAD, MCOMM, MQUAL and MRGHT (several still point to v1 files).
  - Empty: MSAFE and MMATH (no links at all) and many EN worksheets.
  - No field exists for family handouts or reference sheets, so C **cannot** hold the full material set.
- Description edits from §3.2 are not in C.

### 3.4 B · Family resources workbook: research backlog, not a mirror

- 718 records with 681 distinct links. Status: Needs content review 488, Access unverified 101, Reviewed candidate 42, Archived 42, Needs language review 18, Missing URL 16, other 11.
- **142 of the hub's 289 outside-resource links are not in B** (MDIGI 34, MOPHS 20, MPIP1 17, MHOME 12, MEXCP 12, MQUAL 11, MCENG 9, MCOMM 8, MREAD 6, MMATH 5, topic-only 8).
- **505 non-archived records in B are not on the hub.** 100 of these are already in D as *To review*; **402 are in neither D nor the hub**.
- B's *Airtable Plan* tab proposes a new "Family Resources" table in the **PEA** base (C). That **conflicts** with the 2026-11-14 decision that D is the resource source.

### 3.5 Hub metadata

- `facts.js` still says `syncedAt: "2026-09-24"` from "Airtable · PEA · Calendar". Cohort dates may be current, but the stamp can't show it.
- The README release notes stop at v0.24.2. The 7R, 8T and 9T material additions after that aren't documented.

## 4. Plan (phased: smallest safe step first)

| Phase | Step | Source | Who | Effort |
| --- | --- | --- | --- | --- |
| **0 · Done today** | Add the 130 missing hub links to A › Session Materials; header v2.5.0 / 515 rows; Change Log RC-001 | A | Claude | ✅ |
| **1 · Lock the rules** (1 meeting) | Approve the §2 owner table; add one line to A › Contents and to B › Contents pointing to it | A, B | Danny | 15 min |
| | Decide on C › Modules material fields (D-1) | C | Danny | 5 min |
| | Retire B's "Family Resources table in PEA base" plan (D-2) | B | Danny | 5 min |
| **2 · Clean D** (Resource List) | Merge the 73 duplicate link keys (matched with the `dedupe.normalize` rules, never by dropping the whole query): keep the Published row and archive the other, or merge the classes. Export the list first | D | Claude, Danny approves | 1 h |
| | Set Kind on the 2 Published rows that have none | D | Claude | 5 min |
| | Run *Sync resources from Airtable*; expect "No change" apart from the deduplication | Hub | Claude | 10 min |
| **3 · Fix C** (Airtable PEA) | Delete the blank Modules record | C | Danny or Claude | 2 min |
| | Per D-1: either (a) clear the material link fields and add one **"Materials: see PEA Resource List"** note or link field, or (b) refresh them from D for FA26 (20 modules × 7 fields) | C | Claude | (a) 20 min · (b) 1.5 h |
| | Carry the 4 description edits from A to C; record them as RC-002 in A | C, A | Claude, Danny approves wording | 20 min |
| **4 · Feed B into D** (batches) | For B records in *Reviewed candidate* status (42) first, then *Needs content review*: create D rows as *To review* with Topic and Kind, using `validate-resource-import.js` and runbook §5 | B → D | Claude, Danny reviews | ~30 min per 50 rows |
| | Write back to B: add a **"In Resource List?"** column (Yes / To review / Published) so B shows where each candidate is | B | Claude | 30 min |
| | Add the 142 hub-only resources to B **only if** Danny wants B as a full research record (D-4) | B | Claude | 45 min |
| **5 · Keep it aligned** | Every release that changes resources: the PR adds the new rows to A › Session Materials (same 14 columns) and a Change Log line | A | Claude | 10 min per release |
| | Monthly: re-run this comparison (§3 method) and report differences | all | Claude | 15 min |
| | Update `syncedAt` whenever cohort dates are checked against C › Calendar; note the 7R–9T material additions in the README | Hub | Claude | 20 min |

## 5. Quick fix applied today (Phase 0)

- **A › Session Materials:** inserted rows 390–519 (130 rows) in the existing 14 columns. Each row is marked *Source location* = "PEA Resource List · … (Published)" and *Evidence checked* = "2026-12-10 link match (hub + Airtable)". *Notes* says "recorded reference only; version not read from file", so file versions still need a human check.
- **A › Session Materials header (row 2):** v2.4.0 / 385 rows → **v2.5.0 / 515 rows**, with the breakdown.
- **A › Change Log:** **RC-001** added to the current change table (row 27).
- **Not changed:** C, D, B, and the hub's site files. A's Contents version line (v2.8.7) is also unchanged; bumping it is your call.

## 6. Decisions for Danny

| # | Decision | Recommendation |
| --- | --- | --- |
| D-1 | C › Modules material fields: **retire** (point to D) or **refresh** each term? | **Retire (a).** They can't hold handouts or reference sheets, and they drift every term. One source is simpler and easier to sustain |
| D-2 | B's proposal for a Family Resources table in C | **Drop it.** D already has the review flow, sync and validation |
| D-3 | Duplicate rows in D: merge into one row with several classes, or keep separate rows per group? | Merge where Topic and title match; keep separate rows only where groups need different titles |
| D-4 | Should B also list the 142 resources that are already published? | Only if B is meant to be a full research record; otherwise the "In Resource List?" column is enough |
| D-5 | Import pace for the 402 B-only candidates | 50 per batch, *Reviewed candidate* first; skip *Missing URL* and *Access unverified* until they're fixed |
| D-6 | Who owns module wording edits | A first, then C in the same week, then `facts.js`. Log each in A › Change Log |
| D-7 | Bump A's Contents version (v2.8.7 → v2.8.8)? | Yes, when Phase 1 lines are added |
| D-8 | ~~Where the Leadership Opportunities work lives~~ | **Resolved 2026-12-11:** v0.25.0 is on `main` (runbook §9). No action |

## 7. Fit Standard check

- **SIMPLE:** one rule for staff (links → Resource List, words → Planning workbook, dates → Calendar).
- **SUSTAINABLE:** removes C's duplicate link fields instead of asking someone to refresh them each term. The hub's sync and parity check already guard D.
- **RIGHT-SIZE:** no new base, table or tool. It uses the existing sync workflow and import validator, and the work comes in batches that fit around sessions.

## 8. Limits and time-sensitive notes

- Counts are a snapshot from 2026-12-10/11, recounted on 2026-12-11 with the `dedupe.normalize` rules after review on [allineducation/apply-pea#82](https://github.com/allineducation/apply-pea/pull/82). The first count dropped every query parameter, which merged distinct YouTube and other links; the Planning workbook fix was rechecked and still covers every hub link. Edits after that date in any source will change them.
- I matched links, not content. Matching links don't prove the file versions or wording are current.
- I didn't open the 402 B-only candidates; their quality and status are as recorded in B.
- A's 130 new rows inherit the formatting and validation of the rows above. Filters or views that use fixed row ranges may need widening.
