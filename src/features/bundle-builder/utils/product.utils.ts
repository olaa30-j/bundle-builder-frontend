type PriceData = {
  mainPrice: number;
  discountPrice: number | null;
  discountPercent?: number;
};

export function getProductPricing({
  mainPrice,
  discountPrice,
  discountPercent,
}: PriceData) {
  const hasDiscount =
    discountPrice !== null &&
    discountPrice < mainPrice;

  return {
    hasDiscount,
    savingAmount: hasDiscount
      ? mainPrice - discountPrice
      : 0,
    savingPercent: hasDiscount ? discountPercent ?? 0 : 0,
    finalPrice: hasDiscount ? discountPrice : mainPrice,
    originalPrice: mainPrice,
  };
}
