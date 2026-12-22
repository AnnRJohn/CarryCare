# CarryCare

A patient-facing SMART on FHIR app that lets patients check in at any clinic without a clipboard. The patient reviews their own record, fills in a digital check-in form once, and shows an expiring QR code (a SMART Health Link) that the clinic scans straight into its system. It runs as static files on GitHub Pages against the SMART Health IT R4 sandbox, which holds **synthetic patients only**.

- **App:** https://annrjohn.github.io/CarryCare/
- **Repository:** https://github.com/AnnRJohn/CarryCare

![CarryCare signed in as a synthetic demo patient: patient band with summary counts, allergy alert, recent results and the check-in pass](docs/screenshot-summary.png)

## Launch instructions

| Item | Value |
| --- | --- |
| First URL to open | `https://annrjohn.github.io/CarryCare/` |
| Sandbox | SMART Health IT R4 sandbox (`launch.smarthealthit.org`). No launcher setup is needed: `launch.html` already contains the sandbox settings. |
| Launch mode | Patient standalone launch (sandbox launch type `3`) |
| Settings to enter | None. All configuration is public and already in `launch.html` (see Requirement 3). |

**Quick check (about one minute):**

1. Open `https://annrjohn.github.io/CarryCare/`, select **Try the demo patient: Mrs. Reyna Ziemann**, then **Approve** on the sandbox screen.
2. Look for **Health summary for Reyna Ziemann** and the **Check-in pass** on the right. That's how you know you're in.
3. Select **Check in now** in the top bar. A QR code appears with **Expires in 14:59** counting down.

Full walkthrough:

1. Open the first URL above. The start page shows **Check in at any clinic without a clipboard**.
2. Select **Try the demo patient: Mrs. Reyna Ziemann**. The page shows "Starting patient sign-in…" and redirects to the sandbox. Because the demo patient is set in the launch, the sandbox skips its patient login.
3. On **Authorize App Launch**, review the requested permissions and select **Approve**.
4. The browser returns to `index.html`. **Success:** the page shows **Health summary for Reyna Ziemann**, an allergy alert, **Recent results**, and a **Check-in pass** with **Create QR code**.
5. Fill in a few fields in **My check-in details** (for example, **Reason for visit**) and select **Save check-in details**. A green "✓ Saved in this browser" message appears.
6. Select **Check in now** in the top bar. The pass shows a QR code and **Expires in 14:59** counting down. Scan it with a phone: the SMART Health Link viewer opens and decrypts the shared summary.
7. Select **Stop sharing now**. The pass says the QR code no longer works.

To try other patients, use **Choose a patient to explore** on the start page (about 620 synthetic patients) or **Search all sandbox patients**. `health.html` confirms the site is being served. If sign-in shows an error, close the tab and start again from step 1.

## Requirement 1: Working app and clear purpose

**Who it is for:** patients, and caregivers acting for them, who are checking in at a new clinic, urgent care or a specialist.
**Problem:** at every new visit, patients are handed a clipboard and asked the same questions again (allergies, medications, conditions, insurance). People forget details under pressure, staff re-type the forms, and important information such as a severe allergy can be missed.
**What the user can do:**

- Review their record in one place: allergies at the top, active conditions, current medications, vaccines, and the latest result per test with **High**/**Low** labels and the previous value ("↑ Up from 131/84").
- Update **My personal details** (contact details, emergency contact, healthcare provider, preferred pharmacy), filled in from the record where it has them.
- Fill in **My check-in details** instead of a paper intake form: reason for visit, symptoms, medicines not in the record, new allergies, insurance and questions for the doctor.
- Choose what to share and create a **check-in pass**: a QR code that works for 15 minutes (front desk), 48 hours (online check-in, with a copy-link button) or 7 days, with **Stop sharing now**.
- **Download PDF summary**, or **Print emergency card** with allergies, conditions, medications, emergency contact and the QR code.
- See **What's new**: items added to the record since they last opened CarryCare on this device, or in the latest 3 or 12 months of the record. New results carry a **New** badge.
- Turn on **Caregiver mode** ("Managing this record for someone else?") as a parent, guardian or family member. The pass and the shared PDFs then say who shared it ("Shared by Ana Lopez (Daughter), caregiver").
- **Share with family instead**: a 7-day link with allergies, medications, conditions and personal details, to send to a family member or caregiver.
- Use the app in **English or French** (button in the top bar).

**Changes from the starter app:** the starter was a patient standalone app that listed one patient's problems, allergies, medications, immunizations and the first 20 observations, and created an IPS SMART Health Link with no expiry. This version keeps the patient launch and adds: a full redesign; newest-first results with flags, ranges and trends; current vs. past filtering; the two patient forms; the CMS Kill the Clipboard bundle with PDFs; expiring, revocable QR codes; a patient chooser; handling for deceased patients; What's new; caregiver mode and family sharing; and a French version.

## Requirement 2: FHIR data retrieval and use

**Sandbox:** `https://launch.smarthealthit.org/v/r4/sim/…/fhir` (FHIR R4, synthetic data).

| Resource | Requests (all GET) | Used for |
| --- | --- | --- |
| Patient | `Patient/{id}` (via `client.patient.read()`) | Name, gender, birth date, age, deceased date; prefills phone, email, address, emergency contact (`contact`) and provider (`generalPractitioner`) |
| Condition | `Condition?patient={id}&_count=100` | Active conditions; resolved ones in a collapsible history |
| AllergyIntolerance | `AllergyIntolerance?patient={id}&_count=100` | Allergy alert, with reaction and high-risk criticality |
| MedicationRequest | `MedicationRequest?patient={id}&_count=100` | Current medications and dosage; stopped ones in history |
| Medication | `Medication/{id}`, fetched by fhirclient's `resolveReferences: ["medicationReference"]` | Medication names stored as a separate resource |
| Immunization | `Immunization?patient={id}&_count=100` | Vaccines, newest first |
| Observation | `Observation?patient={id}&category=laboratory,vital-signs&_sort=-date&_count=100` | Latest result per test, previous value, High/Low label, normal range |

Each search follows the Bundle's `next` link for up to 3 pages. The start page's patient list reads `Patient?_tag=https://smarthealthit.org/tags|synthea-5-2019&_count=250&_elements=name,gender,birthDate,deceasedBoolean,deceasedDateTime` from the sandbox's open endpoint `https://r4.smarthealthit.org` (no token; it only lists names for choosing).

**How the resources relate:** every clinical resource points to its patient through a reference (`subject` or `patient`, e.g. `"Patient/76d2…"`), and every search is filtered to the signed-in patient's id from the launch context. A `MedicationRequest` names its drug either in `medicationCodeableConcept` or through `medicationReference` to a `Medication`. Observations are grouped by their first `code.coding`; blood pressure is one Observation (`85354-9`) with systolic (`8480-6`) and diastolic (`8462-4`) in `component`.

**Code:** all requests are in `index.html`: `start()` runs the reads; `searchAll()` runs each search with paging; `prepareConditions()`, `prepareAllergies()`, `prepareMedications()`, `prepareImmunizations()` and `prepareResults()` filter and sort; `obsValue()`, `obsFlag()`, `obsRange()` and `trendText()` read Observations; `recordDetails()` reads the Patient's contact fields; `loadSandboxPatients()` builds the patient list; `setupWhatsNew()` and `newItems()` find items dated after the chosen point using each resource's own date (`onsetDateTime`/`recordedDate`, `authoredOn`, `occurrenceDateTime`, `effectiveDateTime`).

## Requirement 3: SMART workflow and settings

Library: [`fhirclient.js` 3.0.1](https://docs.smarthealthit.org/client-js/), loaded from jsDelivr.

| Component | In this app |
| --- | --- |
| Launch type | **Standalone**, started by the user opening `launch.html` (from the start page). The sandbox launch type is `3` (patient standalone), encoded in the `launchOptions` list. The app requests `launch/patient`, so the token response carries the **patient in context** and every request is limited to that patient. `launch.html?demo=1` and `launch.html?patient={id}` put the chosen patient id in the launch options with skip-login, so the sandbox signs in as that synthetic patient. |
| FHIR server base URL (`iss`) | `sandboxIss()`, built as `https://launch.smarthealthit.org/v/r4/sim/{encoded launchOptions}/fhir`. `authorize()` reads `{iss}/.well-known/smart-configuration` to find the authorization and token endpoints. An `iss` on the query string wins, so the SMART Launcher can start the same page. |
| Client ID | `my_web_app`: identifies the application to the authorization server. It is public, not a secret. The app is a public client with **no client secret**; PKCE protects the code exchange instead. An access token is different again: a temporary credential issued after sign-in. |
| Scopes | `launch/patient` asks for a patient in context. `openid fhirUser` returns an ID token naming the signed-in user. `patient/Patient.read`, `patient/AllergyIntolerance.read`, `patient/Condition.read`, `patient/MedicationRequest.read`, `patient/Medication.read`, `patient/Immunization.read` and `patient/Observation.read` allow reading those resources **for the patient in context only**; each is needed by a section of the summary or the shared bundle. All are read-only. If the server grants fewer scopes, that section says "We couldn't load your … right now" instead of "None recorded". |
| Redirect URI | `index.html`, resolved by the library to `https://annrjohn.github.io/CarryCare/index.html`. The authorization server sends the browser here with the authorization code; it must match the app's registered redirect so codes are only delivered to this app. |
| Starting authorization | `launch.html` calls `FHIR.oauth2.authorize({ clientId, scope, redirectUri, iss })`. The library performs discovery, creates the PKCE `code_verifier` and `code_challenge` and a `state` value, saves them in `sessionStorage`, and redirects the browser to the authorization endpoint. |
| Completing authorization | `index.html` calls `FHIR.oauth2.ready()`. It checks `state`, sends the authorization code and `code_verifier` to the token endpoint, receives the access token and patient id, and returns a `client`. Every `client.request()` then sends `Authorization: Bearer {access token}` to the FHIR server. If the token has expired (401), the page says "Your session has ended. Please sign in again." |

Flow: `index.html` (start page) → `launch.html` → sandbox approval → redirect to `index.html?code=…&state=…` → code exchanged for an access token and patient id → FHIR requests with the token. See the diagram below.

## Requirement 4: Accurate and understandable information

- Labels are written for patients. Common tests get plain names with the official name underneath (for example, **HbA1c (average blood sugar)**). Units are readable (`mm[Hg]` → mmHg), values are rounded sensibly, and dates show as `Dec 2, 2026`.
- Missing values show **"Not recorded"**. A failed search shows **"We couldn't load your … right now"**, never "None recorded", so missing data is never presented as "no allergies".
- **High**/**Low** labels appear only when the record has an `interpretation` or a `referenceRange`; the app invents no thresholds. Trends report direction only ("Up from", "Down from"), never "better" or "worse". Labels are words, not just colours.
- Results marked `entered-in-error` or `cancelled` are ignored; `preliminary` results are labelled; results over a year old say so.
- Resolved conditions and stopped medications are shown only in collapsible history lists.
- **Deceased patients:** when `Patient.deceasedDateTime` or `deceasedBoolean` is set, the page shows a respectful notice with the date of death (or says it isn't recorded), "Died" and "Age at death" instead of a current age, relabels lists as "as last recorded", and turns off check-in and sharing.
- Patient-entered details are labelled in the shared PDF as reported by the patient and "not verified against the official record".
- **Limitations shown to the user:** each search reads up to 3 pages of 100; the app does not check for drug interactions; data is shown as the sandbox recorded it.
- **What's new:** the sandbox's records end around 2020, so "the last 12 months" of the calendar would be empty. CarryCare instead offers "since I last opened CarryCare" (stored per patient in this browser) or the latest 3 or 12 months **of the record**, and the note under the menu states the exact date range shown.
- **French:** all interface text, messages, dates and numbers switch to Canadian French (`fr-CA`), and `<html lang>` changes so screen readers pronounce it correctly. Data from the record (condition, medication and test names as coded) stays as recorded. PDFs and shared files stay in English because they are read by clinic staff.
- **Accessibility:** the typeface is Atkinson Hyperlegible (designed for low-vision readers). Semantic headings, a skip link, table captions with row and column headers, live regions for loading and errors, visible focus, 44 px touch targets, dark mode, reduced motion and a stacked phone layout.

## Requirement 5: Responsible development

- **Synthetic data:** the app connects only to the SMART Health IT sandbox, whose patients are synthetic. A banner on every page says so. It must not be used with real patient data.
- **Secret protection:** the repository contains no passwords, tokens or client secrets. The app is a public client with no secret. The access token exists only in the browser tab's `sessionStorage` (managed by `fhirclient.js`), is never written to the repository, PDFs or shared files, and is cleared by **Sign out**. The SMART Health Link's 32-byte decryption key is generated in the browser and kept in the part of the link after `#`, which browsers do not send to servers.
- **Recording:** the demo video uses synthetic sandbox patients only and does not show access tokens, the `code` in the sign-in redirect URL, or the full SMART Health Link (which contains its decryption key).
- **Caregivers:** caregiver mode only labels what is shared; it does not prove the person is an authorised representative. A real app would verify proxy access through the patient portal. The caregiver's name is stored in this browser and removed on **Sign out**.
- **Patient-entered data:** personal and check-in details are saved only in the browser's `localStorage`, sent only when the patient includes them in a QR code, and deleted on **Sign out**. The only thing kept after sign-out is the date CarryCare was last opened for each patient (no health data), so What's new can compare on the next visit.
- **Safe rendering:** every value from the FHIR server is added to the page with `textContent`, never `innerHTML`. No health data goes in URLs or the browser console.
- **Limitations:** read-only (no create, update or delete), so personal-detail updates don't change the official record; sandbox and synthetic data only; no identity verification (a real Kill the Clipboard app verifies identity at IAL2/AAL2); the SMART Health Link uses the public demonstration server `api.vaxx.link`, which supports the manifest flow but not the `U` flag.
- **AI assistance:** parts of this app and README were written with an AI assistant (Claude) and reviewed by the author. `prompts/` holds the prompt used for an earlier version.

## Requirement 6: "Kill the Clipboard" feature

**Requirement 6: Applicable. This is the app's main purpose.** The patient's check-in pass replaces the paper intake form. It follows the draft *Patient-Shared Health Document via SMART Health Links* spec from the CMS Kill the Clipboard work group (https://ktc-spec.github.io/).

**How patients share their information:** the patient chooses which sections to share and how long the link lasts, then shows the QR code at the front desk or copies the link into a clinic's online check-in. The QR code is a SMART Health Link: an encrypted pointer, not the data itself. The clinic scans it, downloads the encrypted file, and gets the record as structured FHIR plus readable PDFs. The patient can stop sharing at any time.

**How it reduces repeated data entry:** the patient types their reason for visit, insurance, emergency contact, unlisted medicines and new allergies **once**, in the app, instead of on a paper form at every clinic. Allergies, conditions, medications, vaccines and results come straight from the record, so nobody re-types them. The clinic receives them as FHIR that its EHR can import, so front-desk staff don't re-key a paper form either.

**IPS and the CMS spec:** the starter app shared an International Patient Summary (IPS) document. CarryCare now shares the CMS `PatientSharedBundle`, because the Kill the Clipboard spec defines a `collection` Bundle of US Core resources with PDF copies rather than an IPS `document` Bundle. The sections it carries match the IPS sections: allergies, medications, problems, immunizations and results.

| Spec requirement | CarryCare |
| --- | --- |
| SMART Health Link with required `exp` | Every link expires: 15 minutes, 48 hours or 7 days. A live countdown shows the time left. |
| No passcode | No passcode is used. |
| Encrypted JWE (`alg: dir`, `enc: A256GCM`, `cty: application/fhir+json`) | Encrypted in the browser with `jose`, using a fresh 32-byte key. |
| `PatientSharedBundle`: Bundle `type: collection` with one Patient and the shared content | Built by `buildSharedBundle()` from the sections the patient ticks. |
| US Core Condition, MedicationRequest, AllergyIntolerance, Immunization | Included as read from the record, plus Observations (latest per test). |
| `PatientSharedDocumentReference` with a FHIR-rendered PDF (LOINC `60591-5`) | `buildSummaryPdf()` creates a readable PDF of every shared section. |
| Patient Story PDF (LOINC `51855-5`) | `buildPatientNotePdf()` adds the personal and check-in details when the patient includes them. |
| Category `patient-shared`, `PATAST` security tag, subject and author = the Patient | Set in `sharedDocument()`. |
| Patient can revoke the link | **Stop sharing now** (and Sign out) sends `DELETE /api/shl/{id}` in `revokeLink()`. |
| Ahead-of-time check-in | **Copy link for online check-in** with the 48-hour option. |
| `U` flag (link resolves directly to one file) | **Not yet.** The free demo server only supports the standard manifest flow, so the link has no flag. The CMS reference scanner (`CMSgov/kill-the-clipboard-qr-code-reader`) reads both flows. |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Start page, redirect target and the whole app: summary, What's new, caregiver mode, forms, PDFs, check-in pass, sharing and the English/French text. |
| `launch.html` | Starts patient standalone sign-in with `FHIR.oauth2.authorize()`; supports `?demo=1`, `?patient={id}` and `?picker=1`. Follows the same English/French setting. |
| `demo-patients.js` | The demo patient list on the start page. Edit it to change, add or reorder demo patients. |
| `health.html` | Static hosting check. |
| `docs/` | Screenshots for this README. |
| `prompts/` | An AI prompt used for an earlier version of the app. |
| `.nojekyll` | Serves files as they are on GitHub Pages. |

## Diagram
```mermaid
sequenceDiagram
  autonumber
  actor U as Patient
  participant I as index.html (GitHub Pages)
  participant L as launch.html (GitHub Pages)
  participant A as SMART sandbox (auth)
  participant F as SMART Health IT R4 FHIR
  participant J as jose and jsPDF (CDN)
  participant V as api.vaxx.link
  actor C as Clinic (scanner or viewer)

  U->>I: Open start page, choose a patient
  I->>L: launch.html?demo=1 or ?patient=id
  L->>A: authorize(), launch type 3, launch/patient + patient/* scopes
  A-->>U: Approve scopes
  A->>I: Redirect to index.html with ?code
  I->>A: Exchange code for token (PKCE)
  A-->>I: access_token + patient id

  Note over U,F: Review the record
  I->>F: Patient/{id}
  I->>F: Condition, AllergyIntolerance, MedicationRequest, Immunization ?patient=id
  I->>F: Observation ?patient=id&category=laboratory,vital-signs&_sort=-date
  F-->>I: Bundles (up to 3 pages each), Medication via medicationReference
  I->>I: Filter current items, latest result per test, flags and trends

  Note over U,I: Fill in forms (saved in this browser only)
  U->>I: My personal details, My check-in details, Save

  Note over U,C: Check in
  U->>I: Check in now (or choose sections and expiry)
  I->>J: Build PDFs (60591-5 summary, 51855-5 patient note)
  I->>I: Build PatientSharedBundle (type collection)
  I->>J: CompactEncrypt(Bundle), alg=dir, enc=A256GCM
  J-->>I: JWE (random 32-byte key)
  I->>V: POST /api/shl {exp}
  V-->>I: { id, managementToken }
  I->>V: POST /api/shl/{id}/file, Bearer managementToken, body: JWE
  I-->>U: Check-in pass with QR code and countdown
  C->>V: Scan QR, fetch manifest and encrypted file
  C->>C: Decrypt with key from the link, read FHIR and PDFs
  U->>I: Stop sharing now
  I->>V: DELETE /api/shl/{id}
```

## Publishing your own copy

1. Fork this repository, keeping `.nojekyll`.
2. In **Settings → Pages**, choose **Deploy from a branch**, **main**, **/(root)**, and save.
3. After a minute or two, open `https://<owner>.github.io/<repo>/`.
4. To change the demo patients, edit `demo-patients.js` (patient ids from https://patient-browser.smarthealthit.org, R4).

References: [SMART App Launch](https://hl7.org/fhir/smart-app-launch/) · [FHIR R4](https://hl7.org/fhir/R4/) · [US Core](https://hl7.org/fhir/us/core/) · [SMART Health Links](https://hl7.org/fhir/uv/smart-health-cards-and-links/links-specification.html) · [Patient-Shared Health Document (Kill the Clipboard)](https://ktc-spec.github.io/)
