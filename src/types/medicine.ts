export type MedicineCategory =
  | "medicines"
  | "medical-devices"
  | "first-aid"
  | "personal-care"
  | "wellness";

export interface Medicine {
  id: string;
  slug: string;
  name: string;
  category: MedicineCategory;
  description: string;
  price: number;
  mrp: number;
  image: string;
  packSize: string;
  prescriptionRequired: boolean;
  inStock: boolean;
}

export interface CartEntry {
  productId: string;
  quantity: number;
}