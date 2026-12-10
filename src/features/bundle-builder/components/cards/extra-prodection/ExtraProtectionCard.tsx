
import { useState } from "react";

import { getProductPricing } from "../../../utils/product.utils";
import { useBundleStore } from "../../../store/bundleStore";

import type {
  ExtraProtection,
  ExtraProtectionVariant,
} from "../../../types/bundle-steps/steps/extra-protection.types";

import { ProductCardImage } from "../camera/ProductCardImage";
import { ProductCardDetails } from "../camera/ProductCardDetails";

export type ProductCardLayout = "vertical" | "horizontal";

type ExtraProtectionCardProps = {
  product: ExtraProtection;
  layout?: ProductCardLayout;
};

export function ExtraProtectionCard({
  product,
  layout = "vertical",
}: ExtraProtectionCardProps) {
  const isVertical = layout === "vertical";
  const hasVariants = (product.variants?.length ?? 0) > 0;

  const [selectedVariant, setSelectedVariant] =
    useState<ExtraProtectionVariant | null>(
      product.variants?.[0] ?? null
    );

  const variantKey = selectedVariant
    ? `${selectedVariant.name}:${selectedVariant.value}`
    : undefined;

  const maxQuantity = hasVariants
    ? selectedVariant?.quantity ?? 0
    : product.maxQuantity ?? product.quantity ?? 0;

  const selectedProduct = useBundleStore((state) =>
    state.selectedAccessories.find(
      (item) =>
        item.accessoryId === product.id &&
        item.variantKey === variantKey
    )
  );

  const addAccessory = useBundleStore((state) => state.addAccessory);
  const updateAccessory = useBundleStore((state) => state.updateAccessory);

  const quantity = selectedProduct?.quantity ?? 0;

  const handleIncrease = () => {
    if (quantity >= maxQuantity) return;

    if (quantity === 0) {
      addAccessory({
        accessoryId: product.id,
        variantKey,
        quantity: 1,
      });
      return;
    }

    updateAccessory(product.id, variantKey, quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity <= 0) return;

    updateAccessory(product.id, variantKey, quantity - 1);
  };

  const pricing = hasVariants
    ? getProductPricing({
        mainPrice: selectedVariant?.mainPrice ?? 0,
        discountPrice: selectedVariant?.discountPrice ?? null,
        discountPercent: selectedVariant?.discountPercent,
      })
    : getProductPricing({
        mainPrice: product.mainPrice ?? 0,
        discountPrice: product.discountPrice ?? null,
      });

  const isProductSelected = useBundleStore((state) =>
    state.selectedAccessories.some(
      (item) => item.accessoryId === product.id
    )
  );

  return (
    <article
      // Identifies the product card by its accessible product name.
      aria-label={product.name}
      className={`card-layout ${
        isProductSelected ? "card-selected" : "card-unselected"
      }
        ${
          isVertical
            ? "h-[331.1px] w-[224px] flex-col px-[11px] py-[15px]"
            : "h-[173px] w-fit md:w-full max-w-[361.5px] flex-row p-[11px] lg:mx-auto"
        }
      `}
    >
      <ProductCardImage
        imageUrl={
          selectedVariant?.imageUrl ??
          product.imageUrl ??
          "/src/assets/icons/notfound.jfif"
        }
        productName={product.name}
        savingPercent={
          pricing.hasDiscount ? pricing.savingPercent : undefined
        }
        layout={layout}
      />

      <div
        className={`
          flex min-h-0 min-w-0 flex-1 items-center
          ${isVertical ? "pt-3" : "pl-3"}
        `}
      >
        <ProductCardDetails
          name={product.name}
          description={product.description}
          finalPrice={pricing.finalPrice}
          originalPrice={pricing.originalPrice}
          hasDiscount={pricing.hasDiscount}
          quantity={quantity}
          maxQuantity={maxQuantity}
          variants={product.variants ?? []}
          selectedVariant={selectedVariant}
          onVariantSelect={setSelectedVariant}
          getVariantKey={(variant) => `${variant.name}:${variant.value}`}
          getVariantLabel={(variant) => variant.value}
          getVariantImage={(variant) =>
            variant.imageUrl ??
            product.imageUrl ??
            "/src/assets/icons/notfound.jfif"
          }
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
        />
      </div>
    </article>
  );
}
