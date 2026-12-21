# CarryCare

**Carry your health summary to any doctor.**

> CarryCare helps patients check in at any clinic without a clipboard: it brings their allergies, conditions, medications, vaccines and recent results together with a digital check-in form, and shares only what they choose through an expiring QR code that the clinic scans straight into its system.

CarryCare follows the CMS **Kill the Clipboard** approach: the patient shows a QR code (a SMART Health Link), the clinic scans it, and the patient's history, medications, allergies and check-in details arrive as FHIR data plus a readable PDF. No paper intake forms.

CarryCare is a patient-facing SMART on FHIR web app. It runs as static files on GitHub Pages: no backend, no build step, no framework.

![CarryCare summary screen with synthetic data](docs/screenshot-summary.png)

---

## The problem

Every time a patient sees a new doctor, visits urgent care or travels, they're handed a clipboard and asked the same questions again: *What are you allergic to? What medications do you take? What conditions do you have? What's your insurance?* People forget details under pressure, staff re-type the paper forms by hand, and important information like a severe allergy can be missed. CMS's Kill the Clipboard initiative asks patient apps, clinics and EHRs to replace those forms with secure, patient-controlled data exchange.

## Who it's for

- **Patients** seeing a new doctor, specialist or urgent care clinic
- **People with allergies or chronic conditions** who want an emergency card
- **Travellers** who need an international summary to show a clinic abroad

## What it does: Review → Check in → Done

| Step | Feature |
|---|---|
| **Review** | A one-page summary from the patient's own record: allergy alert at the top, summary counts, latest result per test with High/Low labels and the previous value, active conditions, current medications and vaccines. |
| **Update personal details** | A "My personal details" form for preferred name, phone, email, home address, emergency contact (name, relationship, phone), healthcare provider (name, clinic, phone) and preferred pharmacy. Fields are filled in from the record where it has them (`Patient.telecom`, `address`, `contact`, `generalPractitioner`) and marked "from your record". CarryCare can't change the official record, so updates are saved in the browser and sent with the QR code. The emergency contact and provider also print on the emergency card. |
| **Fill in check-in details (no paper)** | A digital check-in form replaces the clipboard: reason for visit, symptoms, medicines or supplements not in the record, new allergies, insurance (plan, member ID, group number) and questions for the doctor. Saved only in the browser until the patient shares it. |
| **Check in** | **Check in now** creates a 15-minute QR code with a live countdown for the front desk. Or the patient picks what to share and how long the link lasts: 15 minutes (at the desk), 48 hours (sending ahead for online check-in, with a copy-link button) or 7 days (ongoing care). **Stop sharing now** cancels the link straight away. |
| **Keep a copy** | **Download PDF** saves the same readable summary the clinic receives. **Print emergency card** (optional) prints allergies, conditions, medications and the QR code for a wallet. |

## How it meets CMS Kill the Clipboard

The shared file follows the draft *Patient-Shared Health Document via SMART Health Links* spec from the CMS Kill the Clipboard work group (https://ktc-spec.github.io/).

| Spec requirement | CarryCare |
|---|---|
| SMART Health Link with required `exp` | Yes: every link has an expiry (15 min / 48 h / 7 days, matching the spec's suggestions) |
| No passcode | Yes: passcodes were removed |
| Encrypted JWE (`alg: dir`, `enc: A256GCM`, `cty: application/fhir+json`) | Yes, encrypted in the browser with a fresh 32-byte key |
| `PatientSharedBundle`: Bundle `type: collection`, one Patient plus shared content, no Composition | Yes |
| US Core Condition, MedicationRequest, AllergyIntolerance, Immunization (required to persist) | Yes, plus Observations (vitals and labs) |
| `PatientSharedDocumentReference` with a FHIR-rendered PDF (LOINC `60591-5`) | Yes: a readable PDF of every shared section |
| Patient Story PDF (LOINC `51855-5`) | Yes: the patient's personal details and digital check-in form, when the patient includes them |
| Category `patient-shared`, `PATAST` security tag, subject and author = the Patient | Yes |
| Patient can revoke the link | Yes: **Stop sharing now** (and sign-out) deactivates the link |
| Ahead-of-time check-in (pasted link) | Yes: **Copy link for online check-in** |
| `U` flag (link resolves directly to one file) | **Not yet.** The free public demo server (`api.vaxx.link`) only supports the standard manifest flow, so the link has no flag. The CMS reference scanner (github.com/CMSgov/kill-the-clipboard-qr-code-reader) reads both flows. A production deployment would host the file on a server that supports `U`. |

## Standards used

| Standard | How CarryCare uses it |
|---|---|
| **SMART App Launch (OAuth 2.0)** | Patient standalone launch with read-only `patient/*.read` scopes |
| **HL7 FHIR R4** | Reads Patient, Condition, AllergyIntolerance, MedicationRequest, Medication, Immunization and Observation |
| **CMS Kill the Clipboard (Patient-Shared Health Document)** | The shared file is a `PatientSharedBundle` with US Core resources and `PatientSharedDocumentReference` PDFs |
| **SMART Health Links** | The summary is encrypted in the browser (JWE, A256GCM) and shared as an `shlink:/` with a required expiry and no passcode |
| **LOINC / SNOMED CT** | Used to group results (e.g., blood pressure `85354-9` with components `8480-6` / `8462-4`) and to give tests patient-friendly names |

## Design decisions

- **Safety first.** Allergies sit at the top in a high-visibility alert. If allergies fail to load, the app says so instead of showing "none".
- **Honest data.** A failed search shows "couldn't load", never "none recorded". Results marked entered-in-error or cancelled are ignored. Preliminary results are labelled.
- **No invented medical judgement.** High/Low labels appear only when the record has an interpretation or reference range. Trends report direction only ("Up from 131/84"), never "better" or "worse". There's no drug-interaction checking.
- **Plain language.** Common tests get friendly names (e.g., "HbA1c (average blood sugar)") with the official name underneath. Units are readable (`mm[Hg]` → mmHg). Values are rounded sensibly.
- **Deceased patients.** If the record has `Patient.deceasedDateTime` or `deceasedBoolean`, CarryCare shows a respectful notice with the date of death (or says it isn't recorded), shows "Died" and "Age at death" instead of a current age, relabels lists as "as last recorded", and turns off check-in, sharing and the emergency card. The record can still be downloaded as a PDF, which carries the same notice.
- **Current vs. past.** Only active conditions and current medications are shown by default. Resolved and stopped items are in collapsible "history" lists.
- **No paper.** The check-in form replaces the clipboard, the clinic gets the data digitally, and the patient keeps a PDF instead of a printout.
- **Privacy by design.** Read-only scopes; selective sharing; short expiring links with a countdown; stop sharing at any time; check-in details stored only in the browser and deleted on sign-out; no health data in the URL or console.
- **Accessibility (WCAG 2.1 AA target).** Semantic landmarks and headings, a skip link, table caption with row and column headers, live regions for loading and errors, visible focus outlines, 44 px touch targets, meaning never conveyed by colour alone, dark mode, and a stacked layout on phones.
- **Security.** Every value from the FHIR server is added with `textContent`, never `innerHTML`.

## Files

| File | Purpose |
|---|---|
| `index.html` | App home and OAuth redirect target: loads the record, renders the summary, the digital check-in form, PDFs and QR sharing |
| `launch.html` | Patient standalone sign-in against the SMART Health IT R4 sandbox. `launch.html?picker=1` opens the SMART patient browser so you can pick any sandbox patient, not just the 10 in the login list |
| `demo-patients.js` | **The demo patient list.** Edit this file to change which synthetic patients appear on the start page and sign-in page |
| `health.html` | Static hosting smoke check |
| `.nojekyll` | Serves the files as-is on GitHub Pages |
| `prompts/` | Course prompts used while building the app |
| `docs/` | Screenshots for this README |

## Publish and run

1. Keep these files, including `.nojekyll`, at the root of the repository on `main`.
2. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then **main** and **/(root)**. Save.
3. Open `https://<owner>.github.io/<repo>/` and select **Sign in to the sandbox**, or **Browse all sandbox patients** to pick a specific one.
4. Sign in as a sandbox patient. CarryCare loads their record.

| Page | Default GitHub Pages URL |
|---|---|
| App, after sign-in | `https://<owner>.github.io/<repo>/` |
| Patient sign-in | `https://<owner>.github.io/<repo>/launch.html` |
| Pick any sandbox patient | `https://<owner>.github.io/<repo>/launch.html?picker=1` |
| Health check | `https://<owner>.github.io/<repo>/health.html` |

After a scope change, sign out and sign in again so the new permissions are granted.

## Customising the demo patients

The public sandbox's own login list shows only 10 patients, and many of them are test records other developers created (for example, several called "Ada Lovelace"). CarryCare's start page uses its own list instead, kept in `demo-patients.js`:

```js
window.CARRYCARE_DEMO_PATIENTS = [
  { id: "76d2fa2d-66a6-4823-8dab-52cd70822844", name: "Mrs. Reyna Ziemann", about: "Adult, born 1974. Allergies, 7 active conditions…", featured: true },
  { id: "79c96478-7878-4703-9e94-b999f2bc3295", name: "Mr. Tony Douglas", about: "Adult, born 1972…" }
];
```

The start page also has an **"Or choose any patient" dropdown**: the demo patients first, then every realistic synthetic patient on the sandbox (about 620, loaded live from `https://r4.smarthealthit.org` using the `synthea-5-2019` tag, which leaves out other developers' test records). Type in **Search by name** to narrow it. Deceased patients are marked "died [year]".

- **Add a patient:** open https://patient-browser.smarthealthit.org, choose R4, open a patient, copy their id, and add a line to the list.
- **Remove or reorder:** delete or move lines. The order on the page follows the list.
- **Change the main button:** put `featured: true` on the patient you want behind "Try the demo patient".
- Use synthetic sandbox patients only.

Sign-in links you can share:

| Link | What it does |
|---|---|
| `launch.html?demo=1` | Signs in as the featured demo patient |
| `launch.html?patient=<id>` | Signs in as that sandbox patient |
| `launch.html?picker=1` | Search all sandbox patients, or pick one from the demo list |
| `launch.html` | The sandbox's own login list |

To test locally: `python3 -m http.server 8000`, then open `http://localhost:8000/`.

## Test checklist

- [ ] Sign in, and the patient name, gender, birth date and age appear first
- [ ] Allergy alert shows allergies, or "No known allergies recorded"
- [ ] Results show the latest value per test, with High/Low only when the record supports it
- [ ] "Previous" shows a direction word, or "No earlier result"
- [ ] Resolved conditions and stopped medications are only in the collapsible history lists
- [ ] A patient with very little data still shows every section with a clear empty message
- [ ] Personal details are filled in from the record where possible (marked "from your record"), save with **Save personal details**, and appear on the emergency card
- [ ] Check-in details save as you type and are still there after reloading the page
- [ ] **Check in now** shows a QR code with a 15-minute countdown; the QR disappears when the time runs out
- [ ] **Stop sharing now** makes the QR stop working (scanning it afterwards fails)
- [ ] Scanning the QR with the viewer shows only the chosen sections, plus the summary PDF and the check-in PDF
- [ ] Scan it with the CMS reference scanner (github.com/CMSgov/kill-the-clipboard-qr-code-reader): it finds the Patient, the US Core resources and both PDFs
- [ ] Unticking every section shows "Choose at least one thing to share"
- [ ] **Download PDF** saves the summary with the check-in details
- [ ] Sign out stops any active link and clears the session and the saved check-in details
- [ ] A deceased sandbox patient shows the date of death, age at death and the notice, with check-in and sharing turned off
- [ ] Tab through the page: focus is always visible
- [ ] On a phone-width screen the results become stacked cards

## Limitations and next steps

- **Demo only.** The SMART Health Link file is hosted on a public demo server (`api.vaxx.link`) and viewed with a public demo viewer. A real deployment would use its own SHL server with the `U` flag.
- **Identity verification.** CMS expects patients to verify their identity with a high-assurance credential (IAL2/AAL2, for example CLEAR, ID.me or a mobile driver's licence) when they set up a Kill the Clipboard app. The sandbox has no identity step, so this demo doesn't either.
- **Real records.** A production app would get records through a CMS Aligned Network rather than one sandbox, and would need independent review (for example CARIN-CFA accreditation) to be listed in the Medicare App Library.
- **Insurance.** The sandbox has no insurance data, so insurance details are typed in by the patient and sent in the check-in PDF. A production app would send a CARIN Digital Insurance Card (FHIR Coverage).
- **Visit summary back to the patient.** The spec envisions the clinic returning a FHIR visit summary through the same channel; that needs a backend and is a next step.
- Reads up to 300 results per resource type (3 pages of 100).
- Planned: trend charts for repeated tests, plain-language explanations for each test, an upcoming-appointments section and translations.

## Disclaimer

CarryCare uses synthetic patient data from the SMART Health IT sandbox. It is a demonstration, not a medical device, and does not replace advice from a healthcare professional.
