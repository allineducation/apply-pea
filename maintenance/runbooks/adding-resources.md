# Adding resources and session materials — runbook v1.1

**For:** the PEA team (internal). **Owner:** Danny Hernández. **Updated:** 2026-12-09 (v1.1: assistant quick-start in §8).
**Master copy:** this file in the repo. A Google Doc copy lives in Drive › PEA; if the two differ, this file wins.

Since v0.24.0, **Airtable · PEA Resource List** is the only place where materials and resources are added or changed. The site shows a row only after three things happen: the row is **Published**, the sync runs, and its pull request is merged. Never add links in `facts.js` or `resources.js`.

| You want to… | Go to |
| --- | --- |
| Add one outside link (website, video, guide) | §2 |
| Add or update a worksheet, communication tool, handout or presentation | §3 |
| Add a new sub-group on a class card | §4 |
| Add many links at once | §5 |
| Make the change appear on the site | §6 |
| Remove a link | §7 |
| Ask Claude to do it | §8 |

---

## 1. Before you add anything

1. **Search first.** In Airtable → Resources, search for the link and the organization **in all statuses** (Published, To review, Archived). Also search *Materiales y recursos* on the site.
   - Found it? **Do not add a second row.** Add the new class, group or topic to the existing row.
2. **Run the review checks** on every outside link. Every box must pass.
   - **A1** Helps families understand or navigate the school system, advocate for their children, or support learning at home.
   - **A2** Fits one of the site topics.
   - **A3** Useful to Arizona families or school staff (Arizona-specific, or national and applies here).
   - **A4** Free to use.
   - **Q1** Opens on a phone, with no login or paywall.
   - **Q2** Credible source: government, school/district, university, library or established nonprofit.
   - **Q3** Current: dates, deadlines and figures are still accurate. If they will expire, fill **Check again on**.
   - **Q4** No selling, heavy ads, political campaigning, or requests for personal data beyond what the service needs.
   - **Q5** Languages verified: record which languages the page really serves. A Spanish link must have real Spanish content.
   - **Q6** Not already on the site (step 1).
3. **Google Drive files** must be shared **Anyone with the link · Viewer** before they are Published.
4. **No personal data** in any field: no participant names, emails, phones or private Zoom links. The site and repo are public.

## 2. Add one outside resource

Create a row in **Resources**:

| Field | What to enter |
| --- | --- |
| **Status** | `To review` (change to `Published` once §1 passes) |
| **Kind** | `Outside resource` |
| **Title (ES)** | Needed with a Spanish or shared link. Pattern: `Título (Organización)`. If the Spanish page shows an English-only link, add `(sitio en inglés)`. |
| **Title (EN)** | Needed with an English or shared link. Pattern: `Title (Organization)`. |
| **Links** | **Either** `Link (ES)` and/or `Link (EN)` (separate pages per language), **or** `Link (both pages)` (one page for both). Never both shapes. Use the final page URL, not a shortlink. |
| **Languages served** | Only with `Link (both pages)`: the languages the page really serves. |
| **Placement** | Choose one or more (next table). |
| **Topic** | Required when there is **no** placement. Otherwise only when the subject differs from the class's topic. |
| **Order** | For rows outside groups: steps of 10 (10, 20, 30…) so you can insert later. |
| **Organization / Notes (Internal)** | For staff. Notes: where the link came from, and anything to watch for. |

**Where the row shows (placement):**

| Field | The row appears… |
| --- | --- |
| **Classes** | on that class card, outside any group |
| **Groups** | inside a curated group on the group's class card. **Order inside a group = the order of the group's Resources list**; drag it there. |
| **Featured in** | under ⭐ Destacado / Featured on that class card. Add **Cohort** to limit it to one cohort. |
| none + **Topic** | only on *Materiales y recursos*, under that topic (an approved suggestion, for example) |

**Wording rules:**
- Never translate *ALL In Education* or *Leadership · Power · Justice*.
- Program names:
  - *Academia de Padres Educadores* in Spanish
  - *Parent Educator Academy* in English
  - *PEA* in both
- In Spanish:
  - *maestros*, not *docentes*
  - *salón/clase*, not *aula*
  - *ustedes*, not *vosotros*
- Never use *empower* or any variant, in either language (*empoderar*, *empoderamiento*).

## 3. Add or update a session material

Session materials are the ALL In Education worksheets, communication tools, handouts and presentations for one class.

| Field | What to enter |
| --- | --- |
| **Kind** | `ALL In Education material` |
| **Material type** | `Participant worksheet`, `Communication tool`, `Handout`, `Resource` or `Presentation`. **Required.** It gives the row its standard title. |
| **Classes** | The class, e.g. `8T · MSELF`. **Required.** |
| **Link (ES) / Link (EN)** | The Drive files, shared *Anyone with the link*. |
| **Title (ES/EN)** | Leave empty unless the standard title is wrong (e.g. two handouts on one class). On *Materiales y recursos* the site adds the class to an untitled material (*Hoja de trabajo · 7T · …*). **Required** when the material is in *Featured in* or a group (a title for each linked language). |
| **Order** | Steps of 10. The usual order is worksheet, then communication tool, then handouts. |

**A presentation** also needs:
- **Cohort** (e.g. `FA26`)
- **Link (EN)**

There is one presentation per cohort and class. For a new presentation file, replace the link in the existing row.

**A new version of a file:** open the **existing row** and replace the link. Do not add a second row; the row keeps its place and history. Write the date and reason in *Notes (Internal)*.

## 4. Add a new group on a class card

1. In **Groups**, create a row:
   - **Group** = `<class code> · <English title>`, e.g. `4R · Finding books`
   - **Title (ES)** and **Title (EN)**
   - **Class**
   - **Order** (steps of 10, among the class's other rows and groups)
   - **Topic** only if the whole group belongs to another topic
   - **Keep together** if needed
2. Link the Resources rows to it, then drag them into order in the group's **Resources** list.
3. A group appears only once at least one of its rows is Published.

## 5. Add many links at once (bulk)

1. Copy `maintenance/templates/resources-import.csv`.
   - Keep the header row exactly as it is.
   - Look at `resources-import.example.csv` for filled examples.
2. Fill one row per link. Follow the same rules as §2–§3, and:
   - **Status** = `To review` on every row
   - several Classes or Languages go in one cell, separated by commas, e.g. `"Spanish,English"`
   - **Groups** use the group name (`4R · Finding books`). If a group's name contains a comma, leave Groups empty and link that group by hand after the import.
3. Check the file, then fix every row it names until it says **OK**:

   ```bash
   node maintenance/scripts/validate-resource-import.js my-list.csv
   ```

   It checks:
   - choice names
   - links (https, one shape, no duplicates in the file or on the site)
   - titles per language
   - Languages served
   - material type and placement
   - Cohort
   - Topic
   - wording rules

   Lines starting `check:` are reminders, such as Drive sharing, example links or shortlinks.
4. The script only knows **Published** links. Search Airtable for *To review* and *Archived* duplicates too (§1).
5. In Airtable, open **Resources** and import the CSV, adding the rows to the existing table. Match each column to the field of the same name.
6. Filter to *To review* and check the new rows:
   - link any groups the CSV could not link
   - drag group order
   - run §1 checks
7. Set **Published** in small batches, then publish (§6).

**Bulk best practices:**
- **Keep batches small.** 10–30 rows is easy to review in one pull request.
- **One topic or class per batch** makes the preview quick to check.
- **Keep the CSV.** Save it in Drive › PEA with the date, so you know what came in and from where.

## 6. Publish (make it appear on the site)

1. GitHub → **Actions** → *Sync resources from Airtable* → **Run workflow** (branch `main`). It also runs every day at 6:17 AM Arizona time.
2. A pull request **Resources: sync from Airtable** opens. Open its **Netlify deploy preview** and check:
   - the class cards and *Materiales y recursos*
   - **both Spanish and English**
3. Merge it. The site updates in about a minute.

**If the run says `SYNC STOPPED`**, it lists each row to fix in Airtable. Fix them, then run again:

| Message | Fix |
| --- | --- |
| unknown class / topic / cohort | Use an existing choice name. A new class or topic needs a site change first. |
| needs a Material type | Set Material type on the ALL In Education material. |
| use Link (both pages) or Link (ES)/(EN), not both | Keep one link shape. |
| no link | Add a link or set the row back to To review. |
| a presentation needs a Cohort / Link (EN) | Fill both. |
| Cohort is only for presentations and featured rows | Clear Cohort, or move the row to Featured in. |
| needs a class | An ALL In Education material needs Classes. |
| a row with no class needs a Topic | Set Topic. |
| HTTP 401/403 | The Airtable token secret is wrong or expired (GitHub → Settings → Secrets → `AIRTABLE_TOKEN`). |

If the *Content check* step fails, the log names the row and the rule (e.g. a Spanish link without a Spanish title).

## 7. Remove or retire a link

Set **Status** = `Archived` and write the reason and date in *Notes (Internal)*. Then publish (§6).

**Never delete a row**: archived rows keep the history and stop the same link from being added again.

## 8. Asking Claude to add resources

You can still send Claude a list. Example: *"Add these links to 6T Math, in a group called Math games"*.

Claude:
1. follows [`maintenance/specs/resource-record.v1.json`](../specs/resource-record.v1.json), the machine-readable version of this runbook
2. checks for duplicates
3. writes the rows as **To review** (or fills the CSV and runs the validator)
4. reports what needs your review before anything is Published

### Assistant quick-start (v1.1, 2026-12-09)

For Claude or any assistant asked to add a resource. Field IDs, exact class and topic names, and the full rules are in the [spec](../specs/resource-record.v1.json) (`fields`, `class_choices`, `dedupe`, `rules`, `never`, `procedures`). Do not copy them anywhere else.

1. **Confirm the ask first.**
   - Restate the request in one line and name what is unclear, then wait for Danny's go-ahead (skip this only when he says *just go*).
   - Common unclear points:
     - which classes
     - placement: card, group or ⭐ Destacado
     - one cohort or all
     - whether grades or eligibility belong in the title
2. **Check for duplicates.**
   - Search Airtable → Resources in **all statuses** by the site's domain *and* by the organization name.
   - Search is fuzzy: a name like "Learn To Be" matches many unrelated rows, so also search the domain as one word, e.g. `learntobe`.
   - Compare links after normalizing them (spec `dedupe`), and also search `site/assets/js/resources.js`.
   - If the link already exists, extend that row. Never add a second one.
3. **Open and check the page** (§1, A1–A4 and Q1–Q6).
   - If the page can't be opened from your environment, say so. Write the unchecked items in **Notes (Internal)**.
   - Never guess grades, eligibility, figures or languages.
4. **Write the row through the Airtable API, using field IDs.**
   - **Status = To review.** Danny publishes.
   - Select fields take the option name. **Groups** takes Groups record IDs.
   - Never create a new select choice.
   - Put 📝 at the start of sign-up or form titles and 📄 at the start of flyer or file titles (as on the AZURA tutoring rows).
5. **Read the row back** by its record ID and confirm every field.
6. **Report to Danny:**
   - the record ID and the fields written
   - the checks still open
   - the publish steps (§6)
7. **No commit is needed** for a resource. Change code only for a new topic, class or cohort, and run `node maintenance/scripts/check-parity.js` before pushing.

## 9. Leadership opportunities (v0.25.0, 2026-12-10)

Outside leadership programs, fellowships, candidate trainings and family workshops for PEA alumni live in their own table: **Airtable · PEA Resource List → Leadership Opportunities** (`tblLljFLPgWNMK8Tq`). They appear on Materiales y recursos → **Oportunidades de liderazgo / Leadership Opportunities** (`/liderazgo`, `/leadership`). The "Después de PEA" section of Información y ayuda (where the home card *Ya terminé PEA* goes) also links there.

**One row per program cycle** (e.g. *Flinn-Brown 2027*). When a new cycle is announced, update the same row (§9.3) instead of adding a new one, so the alumni alignment and outreach history stay with it.

### 9.1 What the site shows, and what never leaves Airtable

| Public (on the card) | Internal (Airtable only) |
| --- | --- |
| Title (ES/EN), Organization, Scope, Type, Audience, Who it's for, Dates, Cost, Good to know (ES/EN), Application opens, Priority deadline, Application deadline, Program start/end, Official page, Application link, Languages served, Also list under topic, Order | Opportunity (row name), Focus, Alumni alignment, Alumni priority, Outreach status, Last shared on, Outreach notes, Verification, Verified on, Check again on, Sources & notes, Message (ES/EN), AIE internal review, How to join, Shortlist 2026-12-09 (unverified) |

- **Arizona / National** (Scope) are the two groups on the page.
- **Open / Opens soon / Next cycle** is worked out on the page from the dates and today's date:
  - A card moves to *Próximo ciclo / Next cycle* by itself the day after its **Application deadline**. With no deadline, it moves after the program ends.
  - Before **Application opens**, it shows *Abre pronto / Opens soon*.
  - **Cycle status = Awaiting next cycle** or **Closed** always shows Next cycle.
  - The card shows *Quedan N días / N days left* in the last 14 days.
- **Sections on the page**, in order:
  1. *Arizona* and *Programas nacionales*: open or opening-soon offers for adult alumni.
  2. *Para maestros y personal escolar*: **Audience = Educators & school staff**.
  3. *Para jóvenes de familias exalumnas*: **Audience = Youth in alumni families**. Youth offers are never mixed with adult offers.
  4. *Próximo ciclo*: adult alumni offers waiting for their next cycle.
  5. *Recursos y organizaciones*: **Type = Resource**. These have no cycle or deadline.
- **Audience** left empty counts as Alumni.
- **Type = Event (not for hub)** (fundraising and networking events such as Victory Fund's National Brunch) never reaches the site, even if Published. Track it in Airtable with **Outreach status = Not sharing**.
- **Type = Workshop** shows a *Taller / Workshop* tag. **Also list under topic** places the card under that topic too (e.g. an IEP training under Special Education) while it is open.
- Only **Status = Published** rows reach the site, after the *Sync resources from Airtable* pull request is merged (§6). Publish only rows whose **Verification = Verified on official page**.

### 9.2 Monthly re-verify (first week of each month, ~30 min)

1. Open the view **Watchlist — check for new cycle**, then sort the whole table by **Check again on**.
2. For each row due:
   - Open the **Official page**.
   - Confirm the dates, deadline, cost, eligibility and links.
   - Quote what you used in **Sources & notes**.
3. Set **Verified on** to today. Set **Check again on** to one month later, or one week before the deadline, whichever comes first.
4. Set **Verification**. If anything could not be checked, use *Partly verified*, list what is missing in Sources & notes, and set **Status = To review** until it is checked.
5. Run the sync (§6) if a Published row changed.

### 9.3 Roll a program to its next cycle

1. When the program announces new dates, edit the **same row**:
   - **Opportunity** (cycle year)
   - Titles, if they name the year
   - Application opens / Priority / Application deadline / Program start / Program end
   - Dates, Cost and Good to know (ES/EN)
   - Application link
2. Set **Cycle status**: *Open* or *Opens soon*.
3. Set **Outreach status = Not started**, and clear **Last shared on**.
4. Re-verify (§9.2).
5. Publish.
6. While no cycle is announced, set **Cycle status = Awaiting next cycle**. Put the program's "get notified" link in **Application link**: the card then offers *Recibir aviso del próximo ciclo*.
7. If a program ends for good, set **Status = Archived**. Never delete rows.

### 9.4 Alumni communications

**Who updates Outreach status:** the person who sends the message to alumni (PEA program staff; Danny Hernández by default). Update it the same day you send.

The three steps below use one view each:

1. **Not yet announced to alumni** — Status = Published, Outreach status = Not started or Drafted; sorted by Application deadline.
   - Copy **Message (ES)**, then **Message (EN)**, into WhatsApp or email.
   - Each message lists who it's for, the dates, the cost and the deadline, and an apply link.
   - Each one ends with the Spanish page link `https://apply-pea.netlify.app/liderazgo` (shared links default to Spanish).
   - Then set **Outreach status = Shared with alumni** and **Last shared on** = today.
2. **Deadlines in next 30 days** — Status = Published, Application deadline within the next 30 days, Outreach status ≠ Not sharing; sorted by Application deadline.
   - Send a reminder about a week before the deadline.
   - Then set **Outreach status = Reminder sent**.
3. **Watchlist — check for new cycle** — Cycle status = Awaiting next cycle or Opens soon; sorted by Check again on.
   - These are the §9.2 checks.

**Before you share anything**, follow the distribution rules from the 2026-12-09 alumni shortlist (Danny Hernández):
- Put verified Arizona opportunities first in the main alumni announcement.
- Keep these apart from one another:
  - current applications
  - interest lists and closed cohorts
  - resources
  - fundraising events
- For each opportunity you share, confirm:
  - the official application link
  - deadline, eligibility and cost
  - attendance requirements
  - contact
- Check what support is offered. The shortlist did not establish any of these:
  - Spanish-language access or interpretation
  - childcare and transportation
  - travel support and stipends
- Never call a program free unless every required fee and participant expense is clear.
- Keep adult alumni offers separate from student offers meant for alumni families.
- Tell apart:
  - Victory Institute trainings from Victory Fund political activity
  - the different Latino Victory entities. Confirm which one hosts each opportunity.
- **AIE internal review = Needed** marks candidate-related or partisan opportunities. Route them through AIE's internal review before any organizational distribution, then set *Cleared*. This field is a flag only: the sync does not block on it.
- **How to join** (Danny Hernández, 2026-12-11) separates the two kinds of offers:
  - *Registration*: a one-time learning session people sign up for and attend (workshops, trainings, webinars). Good for broad sends to all alumni.
  - *Application*: a leadership experience with an application, selection and a cohort (fellowships, institutes, campaign trainings, internships). Best shared one-on-one with alumni who fit.
  - Leave it empty for *Resource* rows. Set it on every new row; if the official page shows a selection step, choose *Application*.
- Listing an opportunity is not an AIE endorsement.

Use **Alumni priority** and **Alumni alignment** to decide who to send each message to. For narrow programs (e.g. Rising to Run, Victory), send to the alumni they fit rather than to the whole group. Set **Not sharing** when a program is not a fit.

**Setting up the three views (one time, in Airtable):**
1. Duplicate the view *All opportunities · by scope and deadline*.
2. Rename the copy and set the filters above.
3. Repeat for the other two.

The Airtable connector cannot create views, so this step is manual.

### 9.5 Assistant quick-start (leadership opportunities)

Follow [`maintenance/specs/leadership-opportunity.v1.json`](../specs/leadership-opportunity.v1.json):

1. Confirm the ask first.
2. Check for duplicates in all statuses, by organization and by domain.
3. Open the official page. Never guess eligibility, cost, dates or languages. Put unchecked items in **Sources & notes**.
   - When the source is a shortlist that was not re-verified, add the row with **Verification = Not verified**.
   - Paste the shortlist's details verbatim into **Shortlist 2026-12-09 (unverified)**, or a similar internal note.
   - Never let a shortlist value overwrite a field that was verified on an official page. Record the difference in the note instead.
4. Write the row through the API with field IDs, **Status = To review**, Outreach status = Not started.
5. Read the row back.
6. Report the record ID, the open checks and the publish steps.

No code change is needed for a new opportunity. Change code only for a new Type, Scope, Audience or Cycle status choice (`sync-resources.js` `OPP_*` maps, the spec, `facts.js → oppTypes`, `copy.js → res.opp`), then run `node maintenance/scripts/check-parity.js`.

## Files

| File | Purpose |
| --- | --- |
| `maintenance/specs/resource-record.v1.json` | Machine-readable rules and steps (field IDs, choices, procedures). `check-parity.js` keeps it in line with the site and the sync. |
| `maintenance/templates/resources-import.csv` | Empty bulk template (exact Airtable column names) |
| `maintenance/templates/resources-import.example.csv` | Four filled examples |
| `maintenance/scripts/validate-resource-import.js` | Bulk check; reads no Airtable data, writes nothing |
| `maintenance/scripts/sync-resources.js` | The sync (Airtable → `resources.js`), including Leadership Opportunities |
| `maintenance/specs/leadership-opportunity.v1.json` | Leadership Opportunities field IDs, public/internal fields, choices and rules (§9) |
| `maintenance/templates/leadership-opportunity-message.md` | Bilingual alumni message template (same text as the Message (ES/EN) fields) |
| `maintenance/plans/resource-suggestions-plan-v1.0.md` | Participant suggestions and the review checks |
