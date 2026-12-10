export type ExtraProtectionVariant = {
  name: string;
  value: string;
  imageUrl?: string;
  mainPrice: number;
  discountPrice: number | null;
  quantity: number;
  discountPercent?: number;
};

export type ExtraProtection = {
  id: string;
  name: string;
  badge: string | null;
  description: string;
  imageUrl?: string;
  mainPrice?: number;
  discountPrice?: number | null;
  quantity?: number;
  maxQuantity?: number;
  variants: ExtraProtectionVariant[];
  selectionMode?: "toggle";
  isDefaultSelected?: boolean;
};
