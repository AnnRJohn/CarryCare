# CarryCare

A patient-facing SMART on FHIR app that gives patients **one health summary, checked by them, ready to share**. CarryCare brings allergies, conditions, medications, vaccines and results together from the patient's record. The patient then reviews the list (still taking, stopped, taking differently, not allergic) and adds anything missing. CarryCare is a standalone app: these answers never go into a clinic's EHR by themselves, and a clinician reviews them first. Patients share the reconciled summary with a clinic as an expiring QR code (a SMART Health Link, as used by the CMS Kill the Clipboard initiative), or with people they trust (a substitute decision-maker, caregiver, or family member or friend) through a time-limited link they can withdraw. It runs as static files on GitHub Pages against the SMART Health IT R4 sandbox, which holds **synthetic patients only**.

- **App:** https://annrjohn.github.io/CarryCare/
- **Repository:** https://github.com/AnnRJohn/CarryCare

![CarryCare summary page with made-up sample data: patient details with a masked MRN, summary counts, allergy alert, section links, a note that this may not be the full record, the Expand all button and the collapsed sections](docs/screenshot-summary.png)

*The summary page, shown with made-up sample data. The live demo signs in as the sandbox patient Reyna Ziemann.*

## Launch instructions

| Item | Value |
| --- | --- |
| First URL to open | `https://annrjohn.github.io/CarryCare/` |
| Sandbox | SMART Health IT R4 sandbox (`launch.smarthealthit.org`). No launcher setup is needed: `launch.html` already contains the sandbox settings. |
| Launch mode | Patient standalone launch (sandbox launch type `3`) |
| Settings to enter | None. All configuration is public and already in `launch.html` (see Requirement 3). |

**Quick check (about one minute):**

1. Open `https://annrjohn.github.io/CarryCare/`, under **Choose a patient to explore** keep **Mrs. Reyna Ziemann (featured)** and select **Continue to hospital sign-in**. On the sandbox screens, select **Login**, then **Approve**.
2. Look for **Health summary for Reyna Ziemann** with the summary counts and allergy banner under it. That's how you know you're in.
3. Select **Check in now** in the top bar. A QR code appears with **Expires in 14:59** counting down.

Full walkthrough:

1. Open the first URL above. The start page shows **One health summary, checked by you, ready to share**.
2. Under **Choose a patient to explore**, keep **Mrs. Reyna Ziemann (featured)** selected and select **Continue to hospital sign-in**. The page shows "Starting patient sign-in…" and redirects to the sandbox. The sandbox's **Patient Login** page opens with that patient and a filled-in demo password. Select **Login**.
3. On **Authorize App Launch**, review the requested permissions and select **Approve**.
4. The browser returns to `index.html`. **Success:** the page shows **Health summary for Reyna Ziemann**, an allergy alert, the summary sections (collapsed: select a heading such as **Recent results** to open it), and a **Check-in pass** with **Create QR code**.
5. Open **Medications** and select **Something not right? Update my medications** to open **Review my list**, which is optional and stays closed until you choose to make a change. Mark one medication **Stopped** and one allergy **Not allergic**, add a medicine under **Tell your clinic about a medicine you take that isn't listed**, and select **Save my review**. The badge shows how many items you answered, and **Medications** and the allergy alert now show your answers: the stopped medicine moves under **Not taking**, marked "You stopped this", and the added one is marked as yours.
6. Fill in a few fields in **My check-in details** (for example, **Reason for visit**) and select **Save check-in details**. A green "✓ Saved in this browser" message appears.
7. Select **Check in now** in the top bar. The pass says "Your review of medications and allergies is included" and shows a QR code and **Expires in 14:59** counting down. Scan it with a phone: the SMART Health Link viewer opens and decrypts the shared summary.
8. Select **Stop sharing now**. The pass says the QR code no longer works.

To try other patients, use **Choose a patient to explore** on the start page (about 620 synthetic patients, with **Search by name**), or open `launch.html?picker=1` to pick one in the sandbox's patient browser. `health.html` confirms the site is being served. If sign-in shows an error, close the tab and start again from step 1.

## Requirement 1: Working app and clear purpose

**Who it is for:** patients, and caregivers acting for them, who need to give a clinic or a relative an accurate picture of their health: at a new clinic, urgent care, a specialist, or when family needs to step in.
**Problem:** the record in a health system is often out of date. It still lists medicines the patient stopped years ago and misses ones they started elsewhere, so every new clinician has to reconcile the list again from memory and paper forms. People forget details under pressure, staff re-type the forms, and important information such as a severe allergy can be missed.
**What the user can do:**

- Review their record in one place: allergies at the top, active conditions, current medications, vaccines, and the latest result per test with **High**/**Low** labels and the previous value ("↑ Up from 131/84").
- **Review my list** (optional, opened only when the patient wants to make a change): mark each current medication **Still taking**, **Taking differently** (with how they take it now), **Stopped** or **Not sure**, and each allergy **Still allergic**, **Not allergic** or **Not sure**, and add medicines and allergies missing from the record. A badge shows how many items are answered ("3 answered"). The answers appear beside the record items and travel with what is shared, labelled as patient-reported. The section tells the patient that nothing they enter goes into the clinic's EHR by itself: a clinician needs to review it first and decide what to add.
- Jump to any section from the links under the allergy alert, with the summaries first and the forms, People I trust and check-in pass after them.
- Expand or collapse each summary section (Last visit, What's new, Recent results, Active conditions, Social history, Medications, Vaccines and Visit history) by selecting its heading, or all of them with **Expand all** / **Collapse all**. All start collapsed, a section link opens the one it goes to, and the allergy alert always stays visible.
- See their **Last visit**: what kind of visit it was, when, how long, the reason, and what the record links to it (conditions, medications, vaccines, tests), so a family member who wasn't in the room can catch up.
- See their **Social history**: the smoking status and alcohol use on their record, when each was recorded and, if it changed, what it was before. If one is out of date or missing they can answer for themselves (for example **Used to smoke** or **Don't drink**), kept in this browser and labelled as reported by them. Each is shared only if they tick **Smoking status** or **Alcohol use** under What to share; neither is ever ticked for them, including by **Check in now**.
- See their **Visit history**: a timeline of visits, newest first and grouped by year, showing the kind of visit, place, clinician, reason and what was recorded. Emergency and hospital visits stand out by shape, colour and a word label. The newest 6 show first, with a button for the rest. **Clinics and clinicians** opens the address, phone, number of visits and last visit date for each.
- Use **reading aids** in **More**: text size from 100% to 150%, **High contrast**, and **Read summary aloud** (the browser's built-in voice reads the allergies, medications, conditions and last visit).
- Update **My personal details** (preferred name, which starts as the name on the record, contact details, emergency contact, healthcare provider, preferred pharmacy), filled in from the record where it has them.
- Do both check-in steps in one section, **My check-in**. Step 1 is **Review my list**. Step 2 is **My check-in details**, which replaces the paper intake form: reason for visit, symptoms, insurance and questions for the doctor. Changes made in step 1 fill in **Changes to my medicines and allergies** in step 2 by themselves, so the patient never enters them twice and the clinic never gets two lists that disagree.
- Choose what to share and create a **check-in pass**: a QR code that works for 15 minutes (front desk), 48 hours (online check-in, with a copy-link button) or 7 days, with **Stop sharing now**.
- **Download PDF summary**, or **Print emergency card** with allergies, conditions, medications, emergency contact and the QR code.
- See **What's new**: items added to the record since they last opened CarryCare on this device, in the latest 3 or 12 months of the record, or **all of the record** (including resolved conditions and medicines not being taken). New results carry a **New** badge, except in the all-records view.
- Use **People I trust** to give a named person access: choose their role (**substitute decision-maker**, **caregiver**, or **family member or friend**), what they can see (defaults follow the role, so they get only what they need), and for how long (1 or 7 days). The patient ticks an express-consent box before access is given. Each person gets their own SMART Health Link, shown once to send themselves. The list shows who has access, what they can see and until when, with **Withdraw access**, which stops the link straight away. An **Access history** records each grant and withdrawal.
  - **My activity**, under People I trust, lists what the patient did in this browser (signed in, saved a review, updated their social history, created or stopped a QR code, downloaded the PDF) with the date and time. It holds no health information, is never sent anywhere, and is removed by **Clear my activity** or **Sign out**.
  - Designed around the consent ideas in Ontario's *Personal Health Information Protection Act* (PHIPA): sharing with family or friends needs the patient's consent, consent can be limited and withdrawn, and a substitute decision-maker can act for a patient who can't. CarryCare is a tool for the patient, not a health information custodian, and the demo does not verify identities or substitute decision-maker authority.

**Changes from the starter app:** the starter was a patient standalone app that listed one patient's problems, allergies, medications, immunizations and the first 20 observations, and created an IPS SMART Health Link with no expiry. This version keeps the patient launch and adds: a full redesign with section links and reading aids; newest-first results with flags, ranges and trends; current vs. past filtering; medication details with prescribers and a Not taking group; Last visit and a Visit history timeline; smoking and alcohol use; a masked MRN; the two patient forms; the CMS Kill the Clipboard bundle with one readable PDF; expiring, revocable QR codes; a patient chooser; handling for deceased patients; What's new; People I trust, with consent, limited access and withdrawal; and Review my list, which reconciles medications and allergies with the patient.

## Requirement 2: FHIR data retrieval and use

**Sandbox:** `https://launch.smarthealthit.org/v/r4/sim/…/fhir` (FHIR R4, synthetic data).

| Resource | Requests (all GET) | Used for |
| --- | --- | --- |
| Patient | `Patient/{id}` (via `client.patient.read()`) | Name, gender, MRN (the `identifier` whose type is `MR`, masked to its last 4 characters with a **Show** button; other identifiers such as SSN are never shown), birth date, age, deceased date; prefills phone, email, address, emergency contact (`contact`) and provider (`generalPractitioner`) |
| Condition | `Condition?patient={id}&_count=100` | Active conditions; resolved ones in a collapsible history |
| AllergyIntolerance | `AllergyIntolerance?patient={id}&_count=100` | Allergy alert, with reaction and high-risk criticality |
| MedicationRequest | `MedicationRequest?patient={id}&_count=100` | Medications: each prescription with a status badge (Active, Completed, Stopped…), directions, prescribed date (`authoredOn`), prescriber and, when there are no directions, the RxNorm code. Two groups: **Prescribed medications** (active or on hold) and **Not taking** (stopped, completed or cancelled, plus any the patient marked Stopped in Review my list) |
| Practitioner (prescribers) | `Practitioner/{id}` | The prescriber named in `MedicationRequest.requester`. Names already included by the Encounter search are reused; others are read one at a time (at most 10). If one can't be read, the prescriber is left out |
| RelatedPerson, Consent | `RelatedPerson?patient={id}`, `Consent?patient={id}` | **People I trust → On your health record**: contacts and consent decisions the clinic has recorded (read-only; "ask your clinic" to change them). A failed search says so instead of "none" |
| Medication | `Medication/{id}`, fetched by fhirclient's `resolveReferences: ["medicationReference"]` | Medication names stored as a separate resource |
| Immunization | `Immunization?patient={id}&_count=100` | Vaccines, newest first |
| Observation | `Observation?patient={id}&category=laboratory,vital-signs&_sort=-date&_count=100` | Latest result per test, previous value, High/Low label, normal range |
| Observation (social history) | `Observation?patient={id}&code=72166-2,11331-6&_sort=-date&_count=100`, after the summary has loaded | **Social history**: latest smoking status and alcohol use, with dates and the last different answer. Covered by the same `patient/Observation.read` permission |
| Encounter (+ `_include`) | `Encounter?patient={id}&_sort=-date&_count=100&_include=Encounter:service-provider&_include=Encounter:participant&_include=Encounter:location` | Last visit: type, class (outpatient, emergency…), date, length, reason and place; the Condition, MedicationRequest, Observation and Immunization results whose `encounter` reference points to it. **Visit history:** every visit on a timeline, with how many linked items each has, and the included Organization, Practitioner and Location resources, with how many visits each appears on and when last seen |

Each search follows the Bundle's `next` link for up to 3 pages. The start page's patient list reads `Patient?_tag=https://smarthealthit.org/tags|synthea-5-2019&_count=250&_elements=name,gender,birthDate,deceasedBoolean,deceasedDateTime` from the sandbox's open endpoint `https://r4.smarthealthit.org` (no token; it only lists names for choosing).

**How the resources relate:** every clinical resource points to its patient through a reference (`subject` or `patient`, e.g. `"Patient/76d2…"`), and every search is filtered to the signed-in patient's id from the launch context. A `MedicationRequest` names its drug either in `medicationCodeableConcept` or through `medicationReference` to a `Medication`. Observations are grouped by their first `code.coding`; blood pressure is one Observation (`85354-9`) with systolic (`8480-6`) and diastolic (`8462-4`) in `component`.

**Code map:** the main flow in `index.html` is numbered in running order, and a code map at the top of the script lists it. Search for `STEP 1.` and so on.

| Step | Functions | Requirement |
| --- | --- | --- |
| STEP 1. Finish the sign-in and get the patient | `FHIR.oauth2.ready()`, `start()` | 3 |
| STEP 2. Load the FHIR data | `loadSummary()` | 2 |
| STEP 3. Run a search safely | `searchAll()`, `searchEncounters()` | 2, 4 |
| STEP 4. Turn FHIR into plain information | `prepareConditions()` to `obsFlag()` | 4 |
| STEP 5. Show the summary and missing data | `showSummary()`, `renderAllergyAlert()`, `sectionMessage()` | 4 |
| STEP 6. Review my list | `reviewResources()` | 1 |
| STEP 7. Share with an expiring QR code | `createHealthLink()`, `publishSummary()`, `buildSharedBundle()`, `revokeLink()` | 6 |
| STEP 8. People I trust, and signing out | `consentResources()`, `withdrawTrusted()` | 5 |

**What the data functions do:** `start()` reads the Patient; `loadSummary()` runs the six searches together; `searchAll()` runs each search with paging; `prepareConditions()`, `prepareAllergies()`, `prepareMedications()`, `prepareImmunizations()` and `prepareResults()` filter and sort; `obsValue()`, `obsFlag()`, `obsRange()` and `trendText()` read Observations; `recordDetails()` reads the Patient's contact fields; `loadSandboxPatients()` builds the patient list; `setupWhatsNew()` and `newItems()` find items dated after the chosen point using each resource's own date (`onsetDateTime`/`recordedDate`, `authoredOn`, `occurrenceDateTime`, `effectiveDateTime`).

## Requirement 3: SMART workflow and settings

Library: [`fhirclient.js` 3.0.1](https://docs.smarthealthit.org/client-js/), loaded from jsDelivr.

**Where to look:** `launch.html` starts the sign-in, with comments **A. SCOPES**, **B. FHIR SERVER** and **C. AUTHORIZE**. `index.html` **STEP 1** finishes it.

| Component | In this app |
| --- | --- |
| Launch type | **Standalone**, started by the user opening `launch.html` (from the start page). The sandbox launch type is `3` (patient standalone), encoded in the `launchOptions` list. The app requests `launch/patient`, so the token response carries the **patient in context** and every request is limited to that patient. `launch.html?demo=1` and `launch.html?patient={id}` put the chosen patient id in the launch options, so the sandbox's Patient Login page opens with that synthetic patient. The patient logs in with the server, not with CarryCare, so the app never sees a password. This sandbox accepts any password because its patients are synthetic; a real patient portal would check it. |
| FHIR server base URL (`iss`) | `sandboxIss()`, built as `https://launch.smarthealthit.org/v/r4/sim/{encoded launchOptions}/fhir`. `authorize()` reads `{iss}/.well-known/smart-configuration` to find the authorization and token endpoints. An `iss` on the query string wins, so the SMART Launcher can start the same page. |
| Client ID | `my_web_app`: identifies the application to the authorization server. It is public, not a secret. The app is a public client with **no client secret**; PKCE protects the code exchange instead. An access token is different again: a temporary credential issued after sign-in. |
| Scopes | `launch/patient` asks for a patient in context. `openid fhirUser` returns an ID token naming the signed-in user. `patient/Patient.read`, `patient/AllergyIntolerance.read`, `patient/Condition.read`, `patient/MedicationRequest.read`, `patient/Medication.read`, `patient/Immunization.read`, `patient/Observation.read`, `patient/Encounter.read`, `patient/Organization.read`, `patient/Practitioner.read`, `patient/Location.read`, `patient/RelatedPerson.read` and `patient/Consent.read` allow reading those resources **for the patient in context only**; each is needed by a section of the summary or the shared bundle. All are read-only. If the server grants fewer scopes, that section says "We couldn't load your … right now" instead of "None recorded". |
| Redirect URI | `index.html`, resolved by the library to `https://annrjohn.github.io/CarryCare/index.html`. The authorization server sends the browser here with the authorization code; it must match the app's registered redirect so codes are only delivered to this app. |
| Starting authorization | `launch.html` calls `FHIR.oauth2.authorize({ clientId, scope, redirectUri, iss })`. The library performs discovery, creates the PKCE `code_verifier` and `code_challenge` and a `state` value, saves them in `sessionStorage`, and redirects the browser to the authorization endpoint. |
| Completing authorization | `index.html` calls `FHIR.oauth2.ready()`. It checks `state`, sends the authorization code and `code_verifier` to the token endpoint, receives the access token and patient id, and returns a `client`. Every `client.request()` then sends `Authorization: Bearer {access token}` to the FHIR server. If the token has expired (401), the page says "Your session has ended. Please sign in again." |

Flow: `index.html` (start page) → `launch.html` → sandbox patient login → sandbox approval → redirect to `index.html?code=…&state=…` → code exchanged for an access token and patient id → FHIR requests with the token. See the diagram below.

## Requirement 4: Accurate and understandable information

- Labels are written for patients. Common tests get plain names with the official name underneath (for example, **HbA1c (average blood sugar)**). Units are readable (`mm[Hg]` → mmHg), values are rounded sensibly, and dates show as `Dec 2, 2026`.
- Missing values show **"Not recorded"**. A failed search shows **"We couldn't load your … right now"**, never "None recorded", so missing data is never presented as "no allergies".
- **High**/**Low** labels appear only when the record has an `interpretation` or a `referenceRange`; the app invents no thresholds. Trends report direction only ("Up from", "Down from"), never "better" or "worse". Labels are words, not just colours.
- Results marked `entered-in-error` or `cancelled` are ignored; `preliminary` results are labelled; results over a year old say so.
- The summary counts only active conditions and current medications. Resolved conditions are in a collapsible history list. Stopped, completed or cancelled prescriptions, and any the patient marked **Stopped**, are listed under **Not taking**, still showing the record's own status.
- **Deceased patients:** when `Patient.deceasedDateTime` or `deceasedBoolean` is set, the page shows a respectful notice with the date of death (or says it isn't recorded), "Died" and "Age at death" instead of a current age, relabels lists as "as last recorded", and turns off check-in and sharing.
- Patient-entered details are labelled in the shared PDF as reported by the patient and "not verified against the official record".
- **Review my list keeps the record and the patient's answers separate.** The record's items are never hidden or rewritten. A medicine the patient stopped still appears, marked "You stopped this" on screen and "[Patient: stopped]" in the PDF, and an allergy marked "Not allergic" stays in the allergy alert with the patient's answer beside it, so a safety-critical item is never silently dropped. The PDF opens with "Reviewed by the patient on [date]" and says these answers are not verified.
- **Limitations shown to the user:** each search reads up to 3 pages of 100; the app does not check for drug interactions; data is shown as the sandbox recorded it.
- **What's new:** the sandbox's records end around 2020, so "the last 12 months" of the calendar would be empty. CarryCare instead offers "since I last opened CarryCare" (stored per patient in this browser), the latest 3 or 12 months **of the record**, or all of it, and the note under the menu states the exact date range shown.
- **Allergies:** a successful search with no allergies says "No known allergies recorded. This doesn't mean you have none, so check with your clinic."; a failed one says "Allergies couldn't be loaded."
- **Social history:** a failed search says "We couldn't load your social history right now"; nothing recorded says "Not recorded" and that this doesn't mean the patient does or doesn't smoke or drink. Alcohol questionnaire scores, such as AUDIT-C, are not shown or interpreted.
- **Visit history:** a failed search says "We couldn't load your visits right now"; no visits says "No visits recorded"; planned, cancelled and mistaken entries are left out; contact details are labelled "as recorded and may be out of date".
- **Last visit:** a failed Encounter search says "We couldn't load your visits right now"; no visits says "No visits recorded"; a visit with nothing linked says so rather than implying nothing happened.
- **General reminder:** a note above the summary sections says this may not be the full record, and that something not listed doesn't mean the patient doesn't have it or that it wasn't done.
- **Jump links:** a row of links under the allergy alert goes straight to each section (Allergies, Last visit, Results, Review my list, Check-in pass and so on) and moves keyboard focus there; links to sections that are hidden, for example for a deceased patient, are hidden too.
- **Accessibility:** the typeface is Atkinson Hyperlegible (designed for low-vision readers). Text size (100–150%), high contrast and read-aloud are in **More** and remembered on the device; they hold no health data. Semantic headings, a skip link, table captions with row and column headers, live regions for loading and errors, visible focus, 44 px touch targets, dark mode, reduced motion and a stacked phone layout.

## Requirement 5: Responsible development

- **Synthetic data:** the app connects only to the SMART Health IT sandbox, whose patients are synthetic. A banner on every page says so. It must not be used with real patient data.
- **Secret protection:** the repository contains no passwords, tokens or client secrets. The app is a public client with no secret. The access token exists only in the browser tab's `sessionStorage` (managed by `fhirclient.js`), is never written to the repository, PDFs or shared files, and is cleared by **Sign out**. The SMART Health Link's 32-byte decryption key is generated in the browser and kept in the part of the link after `#`, which browsers do not send to servers.
- **Recording:** the demo video uses synthetic sandbox patients only and does not show access tokens, the `code` in the sign-in redirect URL, or the full check-in link as text. The QR code shown in the video holds synthetic data only and was stopped during the recording, so it no longer opens.
- **Caregivers:** a caregiver gets access through **People I trust**, with the patient's consent. The demo does not prove the person is who the patient says they are, or an authorised representative. A real app would verify proxy access through the patient portal.
- **Patient-entered data:** personal and check-in details, the smoking and alcohol answers, the Review my list answers and the My activity list are saved only in the browser's `localStorage` and deleted on **Sign out**. The details and answers are sent only when the patient includes them in a QR code; the activity list is never sent. Two things are kept after sign-out, neither holding health data: the date CarryCare was last opened for each patient, so What's new can compare on the next visit; and the **People I trust** list (names, roles, dates and each link's management token, never the link itself), so the patient can still withdraw access later.
- **MRN masking:** the MRN shows only its last 4 characters (`••••6e3c`) until the patient selects **Show**, so it isn't exposed on a shared screen or in a recording; it is never read aloud.
- **Safe rendering:** every value from the FHIR server is added to the page with `textContent`, never `innerHTML`. No health data goes in URLs or the browser console.
- **Limitations:** read-only (no create, update or delete), so personal-detail updates and Review my list answers don't change the official record. They travel with the shared summary instead, and a clinician needs to review them before adding anything to the EHR. Other limits: the review covers medications and allergies, not conditions; sandbox and synthetic data only; no identity verification (a real Kill the Clipboard app verifies identity at IAL2/AAL2); the SMART Health Link uses the public demonstration server `api.vaxx.link`, which supports the manifest flow but not the `U` flag.
- **Copyright and trademarks:** the footer shows the copyright year and the HL7, FHIR and LOINC notices (see [Copyright and licenses](#copyright-and-licenses)).
- **AI assistance:** parts of this app and README were written with an AI assistant (Claude) and reviewed by the author. `prompts/` holds the prompt used for an earlier version.

## Requirement 6: "Kill the Clipboard" feature

**Requirement 6: Applicable. This is the app's main purpose.** The patient's check-in pass replaces the paper intake form. It follows the draft *Patient-Shared Health Document via SMART Health Links* spec from the CMS Kill the Clipboard work group (https://ktc-spec.github.io/).

**How patients share their information:** the patient chooses which sections to share and how long the link lasts, then shows the QR code at the front desk or copies the link into a clinic's online check-in. The QR code is a SMART Health Link: an encrypted pointer, not the data itself. The clinic scans it, downloads the encrypted file, and gets the record as structured FHIR plus one readable PDF. The patient can stop sharing at any time.

**How it reduces repeated data entry:** the patient types their reason for visit, insurance and emergency contact **once**, in the app, instead of on a paper form at every clinic. With **Review my list** they also reconcile their medications and allergies once (still taking, stopped, taking differently, not allergic, plus anything missing), so the clinic starts from a list the patient has already checked. A clinician still reviews it before adding anything to the EHR. Allergies, conditions, medications, vaccines and results come straight from the record, so nobody re-types them. The clinic receives them as FHIR that its EHR can import, so front-desk staff don't re-key a paper form either.

**IPS and the CMS spec:** the starter app shared an International Patient Summary (IPS) document. CarryCare now shares the CMS `PatientSharedBundle`, because the Kill the Clipboard spec defines a `collection` Bundle of US Core resources with PDF copies rather than an IPS `document` Bundle. The sections it carries match the IPS sections: allergies, medications, problems, immunizations and results.

| Spec requirement | CarryCare |
| --- | --- |
| SMART Health Link with required `exp` | Every link expires: 15 minutes, 48 hours or 7 days. A live countdown shows the time left. |
| No passcode | No passcode is used. |
| Encrypted JWE (`alg: dir`, `enc: A256GCM`, `cty: application/fhir+json`) | Encrypted in the browser with `jose`, using a fresh 32-byte key. |
| `PatientSharedBundle`: Bundle `type: collection` with one Patient and the shared content | Built by `buildSharedBundle()` from the sections the patient ticks. |
| US Core Condition, MedicationRequest, AllergyIntolerance, Immunization | Included as read from the record, plus Observations (latest per test). |
| People I trust (consent) | Each person's own bundle also carries a `RelatedPerson` (name, role, relationship) and a `Consent` (`patient-privacy` scope, LOINC `59284-0`, `OPTIN` policy rule, `provision.type` *permit* with the access period, the person as `IRCP` information recipient, `action` *access*, and `class` listing the shared resource types). Both are tagged `PATAST`. They are **shared, not written** to the record: CarryCare stays read-only, and a clinic should verify a substitute decision-maker before recording one. Built by `consentResources()`. |
| Patient-asserted data | The Review my list answers are added as patient-reported resources tagged `PATAST`: a `MedicationStatement` for each reviewed medicine (`active`, `stopped` or `unknown`, with `informationSource` = the Patient, a note, and `derivedFrom` pointing at the record's `MedicationRequest` in the same bundle) and for each medicine the patient added; an `AllergyIntolerance` with `verificationStatus: refuted` for an allergy marked "Not allergic", and `unconfirmed` for each allergy the patient added. Built by `reviewResources()`. Smoking status or alcohol use the patient reports is a `social-history` Observation (LOINC `72166-2` or `11331-6`, SNOMED CT value) with the Patient as performer, built by `socialResources()`. |
| `PatientSharedDocumentReference` with a FHIR-rendered PDF (LOINC `60591-5`) | `buildSummaryPdf()` creates one readable PDF of every shared section. The personal and check-in details go at the end, under **Reported by the patient**. |
| Patient Story PDF (LOINC `51855-5`) | `buildPatientNotePdf()` is sent instead when the patient shares only their forms and no record sections. |
| Category `patient-shared`, `PATAST` security tag, subject and author = the Patient | Set in `sharedDocument()`. |
| Patient can revoke the link | **Stop sharing now** (and Sign out) sends `DELETE /api/shl/{id}` in `revokeLink()`. |
| Ahead-of-time check-in | **Copy link for online check-in** with the 48-hour option. |
| `U` flag (link resolves directly to one file) | **Not yet.** The free demo server only supports the standard manifest flow, so the link has no flag. The CMS reference scanner (`CMSgov/kill-the-clipboard-qr-code-reader`) reads both flows. |

**What works now:** choosing what to share; QR codes that expire after 15 minutes, 48 hours or 7 days, with a live countdown; **Stop sharing now**; a copy-link button for online check-in; **People I trust**: per-person links with a role, chosen sections, an end date, **Withdraw access** and an access history; the patient's Review my list answers included as patient-reported resources; a readable PDF alongside the FHIR data. Scanning the QR code with a phone opens the shared summary in a SMART Health Link viewer.

**Planned improvements:** identity verification before sharing (a real Kill the Clipboard app verifies identity at IAL2/AAL2); the `U` flag, which needs a sharing server that supports it; a production sharing server in place of the public demo; and combining records from more than one health system into one reconciled summary.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Start page, redirect target and the whole app, numbered STEP 1 to STEP 8: summary, What's new, Last visit, Visit history, Review my list, forms, People I trust, PDFs, check-in pass, sharing and footer. |
| `launch.html` | Starts patient standalone sign-in with `FHIR.oauth2.authorize()`; supports `?demo=1`, `?patient={id}` and `?picker=1`. |
| `demo-patients.js` | The demo patient list on the start page. Edit it to change, add or reorder demo patients. |
| `health.html` | Static hosting check. |
| `docs/` | Screenshot for this README. |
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
  A-->>U: Patient Login, then Approve scopes
  A->>I: Redirect to index.html with ?code
  I->>A: Exchange code for token (PKCE)
  A-->>I: access_token + patient id

  Note over U,F: Review the record
  I->>F: Patient/{id}
  I->>F: Condition, AllergyIntolerance, MedicationRequest, Immunization ?patient=id
  I->>F: Encounter ?patient=id with _include (clinic, clinician, place)
  I->>F: Observation ?patient=id&category=laboratory,vital-signs&_sort=-date
  F-->>I: Bundles (up to 3 pages each), Medication via medicationReference
  I->>I: Filter current items, latest result per test, flags and trends

  I->>F: RelatedPerson, Consent, Observation (social history) ?patient=id

  Note over U,I: Review and forms (saved in this browser only)
  U->>I: Review my list (optional), Save my review
  U->>I: My personal details, My check-in details, Save

  Note over U,C: Check in
  U->>I: Check in now (or choose sections and expiry)
  I->>J: Build one PDF (60591-5 summary with patient-reported details)
  I->>I: Build PatientSharedBundle (type collection)
  I->>J: CompactEncrypt(Bundle), alg=dir, enc=A256GCM
  J-->>I: JWE (random 32-byte key)
  I->>V: POST /api/shl {exp}
  V-->>I: { id, managementToken }
  I->>V: POST /api/shl/{id}/file, Bearer managementToken, body: JWE
  I-->>U: Check-in pass with QR code and countdown
  C->>V: Scan QR, fetch manifest and encrypted file
  C->>C: Decrypt with key from the link, read FHIR and PDF
  C->>C: Clinician reviews the patient's answers before adding any to the EHR
  U->>I: Stop sharing now
  I->>V: DELETE /api/shl/{id}
```

## Publishing your own copy

1. Fork this repository, keeping `.nojekyll`.
2. In **Settings → Pages**, choose **Deploy from a branch**, **main**, **/(root)**, and save.
3. After a minute or two, open `https://<owner>.github.io/<repo>/`.
4. To change the demo patients, edit `demo-patients.js` (patient ids from https://patient-browser.smarthealthit.org, R4).

## Copyright and licenses

- © 2026 CarryCare.
- FHIR specification © 2011+ HL7, licensed under Creative Commons CC0 ([FHIR R4 license](https://hl7.org/fhir/R4/license.html)).
- HL7®, HEALTH LEVEL SEVEN® and FHIR® are trademarks owned by Health Level Seven International, registered with the United States Patent and Trademark Office. Their use here does not constitute endorsement by HL7.
- LOINC® is a registered United States trademark of Regenstrief Institute, Inc.

References: [SMART App Launch](https://hl7.org/fhir/smart-app-launch/) · [FHIR R4](https://hl7.org/fhir/R4/) · [US Core](https://hl7.org/fhir/us/core/) · [SMART Health Links](https://hl7.org/fhir/uv/smart-health-cards-and-links/links-specification.html) · [Patient-Shared Health Document (Kill the Clipboard)](https://ktc-spec.github.io/)
