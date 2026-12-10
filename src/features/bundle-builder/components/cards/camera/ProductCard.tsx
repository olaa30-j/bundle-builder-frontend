
import { useState } from "react";

// COMPONENTS
import { ProductCardDetails } from "./ProductCardDetails";
import { ProductCardImage } from "./ProductCardImage";

// STORE
import { useBundleStore } from "../../../store/bundleStore";

// UTILITIES
import { getProductPricing } from "../../../utils/product.utils";


import type {
  CameraProduct,
  CameraVariant,
} from "../../../types/bundle-steps/steps/camera.types";


// =========================================
// TYPES
// =========================================

export type ProductCardLayout = "vertical" | "horizontal";

export type ProductCardProps = {
  product: CameraProduct;
  layout?: ProductCardLayout;
};

// =========================================
// COMPONENT
// =========================================

export function ProductCard({
  product,
  layout = "vertical",
}: ProductCardProps) {
  // -----------------------------------------
  // LAYOUT & PRODUCT CONFIGURATION
  // -----------------------------------------

  const isVertical = layout === "vertical";
  const hasVariants = (product.variants?.length ?? 0) > 0;

  // -----------------------------------------
  // VARIANT SELECTION
  // -----------------------------------------

  // Initialize the selected variant with the first available option.
  const [selectedVariant, setSelectedVariant] =
    useState<CameraVariant | null>(product.variants?.[0] ?? null);

  const colorName = selectedVariant?.color.name;

  // Determine the maximum available quantity based on the selected variant.
  const maxQuantity = hasVariants
    ? selectedVariant?.quantity ?? 0
    : product.quantity ?? 0;

  // -----------------------------------------
  // BUNDLE STORE
  // -----------------------------------------

  // Get the selected camera matching the current product and color.
  const selectedCamera = useBundleStore((state) =>
    state.selectedCameras.find(
      (camera) =>
        camera.cameraId === product._id &&
        camera.colorName === colorName
    )
  );

  const addCamera = useBundleStore((state) => state.addCamera);
  const updateCamera = useBundleStore((state) => state.updateCamera);

  const quantity = selectedCamera?.quantity ?? 0;

  // Check whether any variant of this product has been added to the bundle.
  const isProductSelected = useBundleStore((state) =>
    state.selectedCameras.some(
      (camera) => camera.cameraId === product._id
    )
  );

  // -----------------------------------------
  // QUANTITY HANDLERS
  // -----------------------------------------

  // Add the camera to the bundle or increase its existing quantity.
  const handleIncrease = () => {
    if (quantity >= maxQuantity) return;

    if (quantity === 0) {
      addCamera({
        cameraId: product._id,
        colorName,
        quantity: 1,
      });
      return;
    }

    updateCamera(product._id, colorName, quantity + 1);
  };

  // Decrease the quantity of the selected camera.
  const handleDecrease = () => {
    if (quantity <= 0) return;

    updateCamera(product._id, colorName, quantity - 1);
  };

  // -----------------------------------------
  // PRICING
  // -----------------------------------------

  // Calculate pricing using the selected variant when available.
  const pricing = hasVariants
    ? getProductPricing({
        mainPrice: selectedVariant?.mainPrice ?? 0,
        discountPrice: selectedVariant?.discountPrice ?? null,
        discountPercent: selectedVariant?.discountPercent,
      })
    : getProductPricing({
        mainPrice: product.mainPrice ?? 0,
        discountPrice: product.discountPrice,
      });

  // -----------------------------------------
  // RENDER
  // -----------------------------------------

  return (
    <article
      // Provides a descriptive name for the product card.
      className={`
        card-layout
        ${isProductSelected ? "card-selected" : "card-unselected"}
        ${
          isVertical
            ? "h-[331.1px] w-[224px] flex-col px-[11px] py-[15px]"
            : "h-[173px] w-full flex-row p-[11px] max-w-[361.5px] lg:mx-auto"
        }
      `}
      aria-label={`${product.name} product card`}
      // Note: aria-selected is intended for selectable widgets such as options in a listbox.
      aria-selected={isProductSelected}
    >
      {/* Product image and discount badge */}
      <ProductCardImage
        imageUrl={selectedVariant?.imageUrl ?? product.imageUrl}
        productName={product.name}
        savingPercent={
          pricing.hasDiscount ? pricing.savingPercent : undefined
        }
        layout={layout}
      />

      {/* Product information, variants, pricing and quantity controls */}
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
          getVariantKey={(variant) => variant.color.name}
          getVariantLabel={(variant) => variant.color.name}
          getVariantImage={(variant) => variant.imageUrl}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
        />
      </div>
    </article>
  );
}
