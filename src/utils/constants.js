export const NAVY = "#2D3580";
export const SKYBG = "#DDEEFF";

export const FLAG = {
  normal: {
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
    label: "Normal",
  },
  high: {
    bg: "bg-red-100",
    text: "text-red-600",
    dot: "bg-red-500",
    label: "High",
  },
  low: {
    bg: "bg-amber-100",
    text: "text-amber-700",
    dot: "bg-amber-400",
    label: "Low",
  },
};

// Replace emoji icons with simple text-based identifiers
export const TYPE_ICON = {
  Blood: "BT",
  Thyroid: "TH",
  Cardiology: "CR",
  Diabetes: "DB",
  Liver: "LV",
  Vitamins: "VT",
  Uploaded: "📄",
  Folder: "📁",
  default: "RP",
};

// Clean navigation items (no emojis)
export const NAV_ITEMS = [
  { key: "all", label: "All Reports", icon: "📁" },
  { key: "starred", label: "Starred", icon: "⭐" },
  { key: "blood", label: "Blood Tests" },
  { key: "thyroid", label: "Thyroid" },
  { key: "cardiology", label: "Cardiology" },
  { key: "diabetes", label: "Diabetes" },
  { key: "liver", label: "Liver" },
  { key: "vitamins", label: "Vitamins" },
  { key: "uploaded", label: "Uploaded", icon: "📄" },
];

export const ACCEPTED = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
];