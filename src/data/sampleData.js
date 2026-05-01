export const SEED = [
  {
    id: 1,
    name: "Complete Blood Count",
    date: "12 Mar 2026",
    doctor: "Dr. Meera Sharma",
    status: "Ready",
    type: "Blood",
    size: "1.2 MB",
    starred: true,
    results: [
      { param: "Hemoglobin", value: "13.8", unit: "g/dL", ref: "13.0–17.0", flag: "normal" },
      { param: "WBC Count", value: "11.2", unit: "10³/µL", ref: "4.5–11.0", flag: "high" },
      { param: "Platelets", value: "210", unit: "10³/µL", ref: "150–400", flag: "normal" },
      { param: "RBC Count", value: "4.6", unit: "10⁶/µL", ref: "4.5–5.5", flag: "normal" },
      { param: "Hematocrit", value: "41.2", unit: "%", ref: "40–50", flag: "normal" },
      { param: "MCV", value: "88", unit: "fL", ref: "80–100", flag: "normal" },
    ]
  },
  {
    id: 2,
    name: "Thyroid Profile",
    date: "08 Feb 2026",
    doctor: "Dr. Suresh Iyer",
    status: "Ready",
    type: "Thyroid",
    size: "0.8 MB",
    starred: false,
    results: [
      { param: "T3", value: "0.9", unit: "ng/mL", ref: "0.8–2.0", flag: "normal" },
      { param: "T4", value: "7.2", unit: "µg/dL", ref: "5.1–14.1", flag: "normal" },
      { param: "TSH", value: "6.8", unit: "µIU/mL", ref: "0.4–4.0", flag: "high" },
    ]
  },
  {
    id: 3,
    name: "Lipid Profile",
    date: "22 Jan 2026",
    doctor: "Dr. Ananya Rao",
    status: "Ready",
    type: "Cardiology",
    size: "1.0 MB",
    starred: false,
    results: [
      { param: "Total Cholesterol", value: "198", unit: "mg/dL", ref: "<200", flag: "normal" },
      { param: "HDL", value: "42", unit: "mg/dL", ref: ">40", flag: "normal" },
      { param: "LDL", value: "130", unit: "mg/dL", ref: "<130", flag: "normal" },
      { param: "Triglycerides", value: "185", unit: "mg/dL", ref: "<150", flag: "high" },
    ]
  },
  {
    id: 4,
    name: "HbA1c",
    date: "15 Jan 2026",
    doctor: "Dr. Priya Nair",
    status: "Processing",
    type: "Diabetes",
    size: "—",
    starred: false,
    results: []
  },
  {
    id: 5,
    name: "Liver Function Test",
    date: "02 Dec 2025",
    doctor: "Dr. Meera Sharma",
    status: "Ready",
    type: "Liver",
    size: "1.4 MB",
    starred: true,
    results: [
      { param: "SGOT (AST)", value: "32", unit: "U/L", ref: "10–40", flag: "normal" },
      { param: "SGPT (ALT)", value: "28", unit: "U/L", ref: "7–56", flag: "normal" },
      { param: "Bilirubin", value: "0.9", unit: "mg/dL", ref: "0.2–1.2", flag: "normal" },
      { param: "ALP", value: "92", unit: "U/L", ref: "44–147", flag: "normal" },
    ]
  },
  {
    id: 6,
    name: "Vitamin D & B12",
    date: "10 Nov 2025",
    doctor: "Dr. Suresh Iyer",
    status: "Ready",
    type: "Vitamins",
    size: "0.6 MB",
    starred: false,
    results: [
      { param: "Vitamin D3", value: "18", unit: "ng/mL", ref: "20–50", flag: "low" },
      { param: "Vitamin B12", value: "210", unit: "pg/mL", ref: "200–900", flag: "normal" },
    ]
  },
];