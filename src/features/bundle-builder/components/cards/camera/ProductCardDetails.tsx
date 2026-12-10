
import { QuantityControl } from "../../../../../components/ui/QuantityControl";
import { ProductVariantBadge } from "./ProductVariantBadge";

type ProductCardDetailsProps<T> = {
  name: string;
  description: string;
  finalPrice: number;
  originalPrice: number;
  hasDiscount: boolean;
  quantity: number;
  maxQuantity: number;
  variants: T[];
  selectedVariant: T | null;
  onVariantSelect: (variant: T) => void;
  getVariantKey: (variant: T) => string;
  getVariantLabel: (variant: T) => string;
  getVariantImage: (variant: T) => string;
  onIncrease: () => void;
  onDecrease: () => void;
};

export function ProductCardDetails<T>({
  name,
  description,
  finalPrice,
  originalPrice,
  hasDiscount,
  quantity,
  maxQuantity,
  variants,
  selectedVariant,
  onVariantSelect,
  getVariantKey,
  getVariantLabel,
  getVariantImage,
  onIncrease,
  onDecrease,
}: ProductCardDetailsProps<T>) {
  // Get the key of the currently selected variant for comparison.
  const selectedVariantKey = selectedVariant
    ? getVariantKey(selectedVariant)
    : null;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[8px]">
      {/* Product name is an h3 heading, making it identifiable to screen readers. */}
      <h3 className="heading-h5 text-text-primary line-clamp-1">
        {name}
      </h3>

      {/* Product description is provided as readable text. */}
      <p className="min-w-0 text-left product-description">
        <span className="line-clamp-2">
          {description}{" "}
        </span>
        <a
          href="#"
          // Provides a descriptive accessible name for the link.
          aria-label={`Learn more about ${name}`}
          className="capitalize text-blue-600 underline"
        >
          Learn More
        </a>
      </p>

      {/* Product Variants */}
      {variants.length > 0 && (
        <div className="variant-scroll">
          {/* Each variant is a button that exposes its selected state to assistive technology. */}
          <div className="grid w-max grid-flow-col grid-rows-1 gap-[6px] h-fit">
            {variants.map((variant) => {
              const variantKey = getVariantKey(variant);
              const isSelected = selectedVariantKey === variantKey;

              return (
                <button
                  key={variantKey}
                  type="button"
                  className="w-[62px]"
                  onClick={() => onVariantSelect(variant)}
                  // Announces whether this variant is currently selected.
                  aria-pressed={isSelected}
                  // Gives each variant button a descriptive accessible name.
                  aria-label={`Select ${getVariantLabel(variant)}`}
                >
                  <ProductVariantBadge
                    imageUrl={getVariantImage(variant)}
                    name={getVariantLabel(variant)}
                    isSelected={isSelected}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity controls and product pricing. */}
      <div className="mt-[2px] flex items-center justify-between gap-2">
        <QuantityControl
          variant="product"
          quantity={quantity}
          maxQuantity={maxQuantity}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />

        <div className="flex min-w-0 flex-col">
          {/* The del element indicates the original price when a discount exists. */}
          {hasDiscount && (
            <del className="price-original">
              ${originalPrice}
            </del>
          )}

          {/* Displays the current final product price. */}
          <span className="price-final">
            ${finalPrice}
          </span>
        </div>
      </div>
    </div>
  );
}
