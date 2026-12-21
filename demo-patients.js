// ---------------------------------------------------------------------------
// CarryCare demo patients: EDIT THIS LIST to choose who appears on the
// start page and the sign-in page.
//
// Each patient needs:
//   id        The Patient id on the SMART Health IT R4 sandbox.
//             Find more at https://patient-browser.smarthealthit.org (choose R4),
//             open a patient and copy the id.
//   name      The name to show on the button.
//   about     One short line saying what the record is good for.
//   featured  (optional) true for the main "Try the demo patient" button.
//             Only the first featured patient is used.
//
// All of these are synthetic (made-up) patients. Never add real people.
// ---------------------------------------------------------------------------
window.CARRYCARE_DEMO_PATIENTS = [
  {
    id: "76d2fa2d-66a6-4823-8dab-52cd70822844",
    name: "Mrs. Reyna Ziemann",
    about: "Adult, born 1974. Allergies, 7 active conditions, current medications, vaccines, blood pressure and cholesterol results.",
    featured: true
  },
  {
    id: "79c96478-7878-4703-9e94-b999f2bc3295",
    name: "Mr. Tony Douglas",
    about: "Adult, born 1972. Ongoing conditions, current medications and a long history of vital signs and lab results.",
  },
  {
    id: "58f620b1-910c-41b8-81cf-f8c7afd828b6",
    name: "Ms. Karena Pfeffer",
    about: "Young adult, born 1994. Several current medications and recent results.",
  },
  {
    id: "523ce6ff-60bd-4d69-a8b4-9770f0e8e9f7",
    name: "Ossie Rodriguez",
    about: "Child, born 2014. A long vaccine history, for the parent and caregiver story.",
  }
];
