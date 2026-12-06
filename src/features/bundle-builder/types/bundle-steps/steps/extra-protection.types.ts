export type ExtraProtectionSpecs = {
  capacity?: string;
  speedClass?: string;
  recordingHours?: string;
  length?: string;
  weatherRating?: string;
  compatibility?: string;
  material?: string;
  duration?: string;
  replacement?: string;
};

export type ExtraProtection = {
  id: string;
  name: string;
  badge: string | null;
  description: string;
  mainPrice: number;
  discountPrice: number | null;
  quantity?: number;
  maxQuantity?: number;
  selectionMode?: "toggle";
  isDefaultSelected?: boolean;
  specs: ExtraProtectionSpecs;
};