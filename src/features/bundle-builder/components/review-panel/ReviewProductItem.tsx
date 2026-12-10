import { QuantityControl } from "../../../../components/ui/QuantityControl";
import { ReviewItemPrice } from "./ReviewItemPrice";

type ReviewProductItemProps = {
  image: string;
  name: string;
  quantity: number;
  maxQuantity: number;
  finalPrice: number;
  originalPrice: number;
  hasDiscount: boolean;
  free?: boolean;
  required?: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
};

/**
 * Renders a single product row inside the review panel:
 * thumbnail, name, quantity controls, and line-item price.
 *
 * `required` items (e.g. mandatory sensors) are locked; the quantity control
 * is disabled and the row shows "(Required)" so users understand why.
 */
export function ReviewProductItem({
  image,
  name,
  quantity,
  maxQuantity,
  finalPrice,
  originalPrice,
  hasDiscount,
  free = false,
  required = false,
  onIncrease,
  onDecrease,
}: ReviewProductItemProps) {
  return (
    <div className="flex items-center gap-[12px] pb-[10px]">
      {/* Decorative thumbnail: the product name is already announced below,
          so keep alt empty and hide from AT to avoid duplicate reading. */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="size-[42px] shrink-0 rounded-[5px] bg-white object-contain"
      />

      <div className="min-w-0 flex-1">
        <p className="title-product-review">
          <span className="leading-2">{name}</span>
          {required && <span className="block">(Required)</span>}
        </p>
      </div>

      {/* Group label gives the +/- buttons context (product name) for AT.
          Ideally `QuantityControl` also accepts aria-labels per button. */}
      <div
        role="group"
        aria-label={`Quantity controls for ${name}${required ? ", required" : ""}`}
      >
        <QuantityControl
          quantity={quantity}
          maxQuantity={maxQuantity}
          variant="review"
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          disabled={required}
        />
      </div>

      <ReviewItemPrice
        originalPrice={originalPrice}
        finalPrice={finalPrice}
        quantity={quantity}
        hasDiscount={hasDiscount}
        free={free}
      />
    </div>
  );
}