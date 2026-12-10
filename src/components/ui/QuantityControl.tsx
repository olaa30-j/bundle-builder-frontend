import { Minus, Plus } from "lucide-react";

type QuantityControlProps = {
  quantity: number;
  maxQuantity: number;
  variant: "product" | "review";
  onIncrease: () => void;
  onDecrease: () => void;
  disabled?: boolean;
};

export function QuantityControl({
  quantity,
  maxQuantity,
  variant,
  onIncrease,
  onDecrease,
  disabled = false,
}: QuantityControlProps) {
  const isDecreaseDisabled = disabled || quantity <= 0;
  const isIncreaseDisabled = disabled || quantity >= maxQuantity;

  const isReview = variant === "review";

  return (
    <div
      // Groups the quantity buttons and identifies their purpose.
      role="group"
      aria-label="Quantity controls"
      className={[
        "inline-flex items-center justify-center",
        isReview
          ? "gap-[10px] px-0 py-1"
          : "gap-[10px] p-[7.5px_7px]",
      ].join(" ")}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={isDecreaseDisabled}
        onClick={onDecrease}
        className={[
          "flex size-5 shrink-0 items-center justify-center rounded-[4px]",
          "transition-colors",
          isReview
            ? isDecreaseDisabled
              ? "border border-gray-500 bg-gray-400 text-discount-review"
              : "border-0 bg-white text-gray-700 p-1.5"
            : isDecreaseDisabled
              ? "border-2 border-gray-300 bg-white text-gray-300"
              : "border-2 border-gray-300 bg-gray-300 text-gray-700",
          "disabled:cursor-not-allowed",
        ].join(" ")}
      >
        {/* The button's accessible name is provided by aria-label. */}
        <Minus size={8} strokeWidth={5} aria-hidden="true" />
      </button>

      <span
        // Announces quantity changes to screen reader users.
        aria-live="polite"
        aria-atomic="true"
        className={[
          isReview && disabled ? "text-discount-review" : "text-dark-gray",
          isReview
            ? "font-primary text-[14px] font-semibold leading-4"
            : "font-primary text-[16px] font-normal leading-5",
        ].join(" ")}
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={isIncreaseDisabled}
        onClick={onIncrease}
        className={[
          "flex size-5 shrink-0 items-center justify-center rounded-[4px]",
          "transition-colors",
          isReview
            ? isIncreaseDisabled
              ? "border border-gray-500 bg-gray-400 text-discount-review"
              : "border-0 bg-white text-gray-700 p-1.5"
            : isIncreaseDisabled
              ? "border-2 border-gray-300 bg-white text-gray-300"
              : "border-2 border-gray-300 bg-gray-300 text-gray-700",
          "disabled:cursor-not-allowed",
        ].join(" ")}
      >
        {/* The button's accessible name is provided by aria-label. */}
        <Plus size={8} strokeWidth={5} aria-hidden="true" />
      </button>
    </div>
  );
}
