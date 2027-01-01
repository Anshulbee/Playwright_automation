
export interface CartItem {
  id: number;
  name: string;
  unitPrice: number; // e.g., 500 (numeric makes math assertions easy)
  quantity: number;  // e.g., 1
}