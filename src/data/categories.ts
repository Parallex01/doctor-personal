export const categories = [
  { id: "all", label: "All Products" },
  { id: "medicines", label: "Medicines" },
  { id: "medical-devices", label: "Medical Devices" },
  { id: "first-aid", label: "First Aid" },
  { id: "personal-care", label: "Personal Care" },
  { id: "wellness", label: "Wellness" },
] as const;

export type CategoryFilterValue =
  (typeof categories)[number]["id"];