type ReviewItemPriceProps = {
  originalPrice: number;
  finalPrice: number;
  quantity: number;
  hasDiscount: boolean;
  free?: boolean;
};

/**
 * Displays the price for a single line item.
 * Shows the original price (struck through) only when a discount applies,
 * and renders "FREE" for zero-cost items.
 *
 * An aggregated `aria-label` on the wrapper lets screen readers announce the
 * full price context (final + original) as a single unit.
 */
export function ReviewItemPrice({
  originalPrice,
  finalPrice,
  quantity,
  hasDiscount,
  free = false,
}: ReviewItemPriceProps) {
  const finalLabel = free ? "Free" : `$${(finalPrice * quantity).toFixed(2)}`;
  const originalLabel = `$${(originalPrice * quantity).toFixed(2)}`;

  const ariaLabel = hasDiscount
    ? `Price: ${finalLabel}, was ${originalLabel}`
    : `Price: ${finalLabel}`;

  return (
    <div
      aria-label={ariaLabel}
      className={`flex w-fit shrink-0 flex-col items-end md:flex-row lg:flex-col md:gap-[10px] lg:gap-0`}
    >
      {hasDiscount && (
        <del
          className="review-original-price"
          aria-label={`Original price ${originalLabel}`}
        >
          {originalLabel}
        </del>
      )}

      <span
        className="review-highlight-price"
        aria-label={free ? "Free" : `Current price ${finalLabel}`}
      >
        {free ? "FREE" : finalLabel}
      </span>
    </div>
  );
}