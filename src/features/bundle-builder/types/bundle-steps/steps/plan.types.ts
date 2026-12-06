export type BillingCycle = "month";

export type Plan = {
  id: string;
  name: string;
  badge: string | null;
  tag: string;
  description: string;
  mainPrice: number;
  discountPrice: number | null;
  billingCycle: BillingCycle;
  perCamera?: boolean;
  // Backend will control whether the plan will be selected by default
  isDefaultSelected: boolean;
  features: string[];
};
