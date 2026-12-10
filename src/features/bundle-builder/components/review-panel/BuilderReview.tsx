
import { useState } from "react";

import { plansData } from "../../../../data/bundle-steps";
import type { Plan } from "../../types/bundle-steps/steps";

import { bundleSteps } from "../../config/bundleSteps";
import { useBundleStore } from "../../store/bundleStore";
import { useReviewItems } from "../../hooks/useReviewItems";

import CheckoutButton from "./CheckoutButton";
import CheckoutSuccessModal from "./CheckoutSuccessModal";

import { ReviewSection } from "./ReviewSection";
import { ReviewProductItem } from "./ReviewProductItem";
import { ReviewPlanItem } from "./ReviewPlanItem";
import { ReviewItemPrice } from "./ReviewItemPrice";
import BuilderReviewSkeleton from "./BuilderReviewSkeleton";

type BuilderReviewProps = {
  onCheckout?: () => Promise<void> | void;
};

/**
 * BuilderReview renders the order summary panel: selected cameras, sensors,
 * accessories, plan, totals, and checkout/save actions.
 *
 * It validates that all required, available bundle steps have at least one
 * selection before allowing checkout; if a step is missing, it navigates the
 * user back to that step and surfaces the error.
 */
const BuilderReview = ({ onCheckout }: BuilderReviewProps) => {
  const [isCheckoutPending, setIsCheckoutPending] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const {
    cameraItems,
    sensorItems,
    accessoryItems,
    totalOriginalPrice,
    totalFinalPrice,
    totalSavings,
    isPending,
    isError,
    error,
  } = useReviewItems();

  const {
    selectedPlan,
    selectedCameras,
    selectedSensors,
    selectedAccessories,
    updateCamera,
    updateSensor,
    updateAccessory,
    isSaved,
    saveSystem,
    clearSavedSystem,
    setActiveStep,
    setCheckoutErrorStep,
  } = useBundleStore();

  const selectedPlanData = (plansData as Plan[]).find(
    (plan) => plan.id === selectedPlan
  );

  /**
   * Persist the current system and clear any stale checkout error so the UI
   * reflects the latest user action.
   */
  const handleSaveSystem = () => {
    saveSystem();
    setCheckoutError("");
  };

  const handleCheckout = async () => {
    setCheckoutError("");
    setCheckoutErrorStep(null);

    const selectedCounts = {
      cameras: selectedCameras.length,
      plan: selectedPlan ? 1 : 0,
      sensors: selectedSensors.length,
      extraProtection: selectedAccessories.length,
    };

    // Validate required bundle steps before checkout. If a required step is
    // empty, send the user back to it instead of failing at the API level.
    const missingStep = bundleSteps.find(
      (step) =>
        step.available &&
        step.required &&
        selectedCounts[step.key] === 0
    );

    if (missingStep) {
      setCheckoutErrorStep(missingStep.id);
      setActiveStep(missingStep.id);
      return;
    }

    try {
      setIsCheckoutPending(true);

      await onCheckout?.();
      clearSavedSystem();
      setIsSuccessOpen(true);
    } catch (error) {
      console.error("Checkout failed:", error);

      setCheckoutError(
        "Checkout failed. Your system is still saved."
      );
    } finally {
      setIsCheckoutPending(false);
    }
  };

  // Avoid layout jank by rendering a mirrored skeleton while review data loads.
  if (isPending) {
    return <BuilderReviewSkeleton />;
  }

  if (isError) {
    return (
      <aside
        aria-label="Order review"
        className="bg-primary-light rounded-main pt-[15px] pb-[20px] px-section-x h-screen"
      >
        <p role="alert" className="text-sm text-red-500">
          {error?.message ?? "Unable to load camera data."}
        </p>
      </aside>
    );
  }

  return (
    <>
      <aside
        aria-label="Order review"
        className="review-panel min-h-[100px] h-fit"
      >
        <p className="label-a pb-[5px] md:hidden lg:block" aria-hidden="true">
          review
        </p>

        <div className="pt-[20px] px-[5px]">
          <div>
            {/* h2 for the panel title; section titles use h3 for correct hierarchy. */}
            <h2 className="font-primary font-semibold text-[22px] tracking-[0.6px] text-text-primary md:text-[28px] pb-[5px]">
              Your security system
            </h2>

            <p className="font-primary font-medium tracking-[0.6px] leading-[130%] mb-[10px] text-text-primary-opacity text-[12px] md:text-[16px] lg:text-[14px]">
              Review your personalized protection system designed to keep what matters most safe.
            </p>
          </div>

          {/* Cameras */}
          <ReviewSection title="Cameras">
            {cameraItems.length ? (
              cameraItems.map(
                ({
                  selected,
                  product,
                  image,
                  pricing,
                  maxQuantity,
                }) => (
                  <ReviewProductItem
                    key={`${selected.cameraId}-${selected.colorName ?? ""}`}
                    image={image}
                    name={product.name}
                    quantity={selected.quantity}
                    maxQuantity={maxQuantity}
                    finalPrice={pricing.finalPrice}
                    originalPrice={pricing.originalPrice}
                    hasDiscount={pricing.hasDiscount}
                    onIncrease={() =>
                      updateCamera(
                        selected.cameraId,
                        selected.colorName,
                        selected.quantity + 1
                      )
                    }
                    onDecrease={() =>
                      updateCamera(
                        selected.cameraId,
                        selected.colorName,
                        selected.quantity - 1
                      )
                    }
                  />
                )
              )
            ) : (
              <p className="empty-state">
                No cameras selected yet.
              </p>
            )}
          </ReviewSection>

          {/* Sensors */}
          <ReviewSection title="Sensors">
            {sensorItems.length ? (
              sensorItems.map(
                ({ selected, product, pricing, isFree }) => (
                  <ReviewProductItem
                    key={selected.sensorId}
                    image={product.image}
                    name={product.name}
                    quantity={selected.quantity}
                    maxQuantity={product.maxQuantity}
                    finalPrice={pricing.finalPrice}
                    originalPrice={pricing.originalPrice}
                    hasDiscount={pricing.hasDiscount}
                    free={isFree}
                    required={product.isRequired}
                    onIncrease={() =>
                      updateSensor(
                        selected.sensorId,
                        selected.quantity + 1
                      )
                    }
                    onDecrease={() =>
                      updateSensor(
                        selected.sensorId,
                        selected.quantity - 1
                      )
                    }
                  />
                )
              )
            ) : (
              <p className="empty-state">
                No sensors selected yet.
              </p>
            )}
          </ReviewSection>

          {/* Accessories */}
          <ReviewSection title="Accessories">
            {accessoryItems.length ? (
              accessoryItems.map(
                ({
                  selected,
                  product,
                  variant,
                  pricing,
                  maxQuantity,
                }) => (
                  <ReviewProductItem
                    key={`${selected.accessoryId}-${selected.variantKey ?? ""}`}
                    image={
                      variant?.imageUrl ??
                      product.imageUrl ??
                      "/src/assets/icons/notfound.jfif"
                    }
                    name={
                      variant
                        ? `${product.name} (${variant.value})`
                        : product.name
                    }
                    quantity={selected.quantity}
                    maxQuantity={maxQuantity}
                    finalPrice={pricing.finalPrice}
                    originalPrice={pricing.originalPrice}
                    hasDiscount={pricing.hasDiscount}
                    onIncrease={() =>
                      updateAccessory(
                        selected.accessoryId,
                        selected.variantKey,
                        selected.quantity + 1
                      )
                    }
                    onDecrease={() =>
                      updateAccessory(
                        selected.accessoryId,
                        selected.variantKey,
                        selected.quantity - 1
                      )
                    }
                  />
                )
              )
            ) : (
              <p className="empty-state">
                No accessories selected yet.
              </p>
            )}
          </ReviewSection>

          {/* Plan */}
          <ReviewSection title="Plan">
            {selectedPlanData ? (
              <ReviewPlanItem plan={selectedPlanData} />
            ) : (
              <p className="empty-state">
                No plan selected yet.
              </p>
            )}
          </ReviewSection>

          {/* Free Item */}
          <ReviewSection>
            <div className="review-item-row pb-[10px]">
              <div className="flex min-w-0 items-center gap-[12px]">
                <img
                  src="/src/assets/icons/delivery.png"
                  alt=""
                  aria-hidden="true"
                  className="size-[29px] shrink-0 object-contain bg-white p-[6px] rounded-[5px]"
                />

                <p className="title-product-review">
                  Fast Shipping
                </p>
              </div>

              <ReviewItemPrice
                originalPrice={5.99}
                finalPrice={0}
                quantity={1}
                hasDiscount
                free
              />
            </div>
          </ReviewSection>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-[4px] pt-[20px]">
          <div className="flex flex-row md:flex-col lg:flex-row justify-between">
            <div className="flex flex-row items-center gap-0 md:gap-[25px] lg:gap-0 md:mb-[16px] lg:mb-0">
              {/* Image */}
              <div className="w-[78px] shrink-0 md:w-[131px] lg:w-[78px]">
                <img
                  src="/src/assets/icons/free.png"
                  alt="30-day hassle-free returns"
                />
              </div>

              {/* Text - Tablet only */}
              <div className="hidden flex-col justify-between py-[25.5px] md:flex lg:hidden">
                <h3 className="font-primary text-[18px] font-semibold leading-[110%] tracking-[0.6px] align-middle">
                  30-day hassle-free returns
                </h3>

                <p className="font-primary text-[18px] font-normal leading-[110%] tracking-[0.6px] align-middle">
                  If you're not totally in love with the product, we will refund you 100%.
                </p>
              </div>
            </div>

            <div className="flex gap-[8px] flex-col md:flex-row lg:flex-col items-end md:items-start md:justify-between lg:justify-start lg:items-end">
              <p className="badge-2 w-fit">
                as low as $19.19/mo
              </p>

              {/* Total Price — announced politely when quantities change. */}
              <div
                className="flex items-center gap-[8px]"
                aria-live="polite"
                aria-atomic="true"
              >
                {totalSavings > 0 && (
                  <span className="price-original-text">
                    ${totalOriginalPrice.toFixed(2)}
                  </span>
                )}

                <span className="price-highlight">
                  ${totalFinalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Total Savings */}
          {totalSavings > 0 && (
            <p className="mt-[10px] font-primary text-[12px] font-semibold leading-[120%] tracking-[-0.06px] text-accent md:text-[14px] lg:text-[12px] text-center">
              Congrats! You’re saving ${totalSavings.toFixed(2)} on your security bundle!
            </p>
          )}

          <CheckoutButton
            onClick={handleCheckout}
            disabled={isCheckoutPending}
            aria-busy={isCheckoutPending}
          >
            {isCheckoutPending ? "Processing..." : "Checkout"}
          </CheckoutButton>

          <button
            type="button"
            onClick={handleSaveSystem}
            aria-pressed={isSaved}
            className=""
          >
            <span
              className="save-system-text hover:text-blue-600 mt-[4px]"
              aria-live="polite"
            >
              {isSaved ? "System Saved" : "Save my system for later"}
            </span>
          </button>

          {checkoutError && (
            <p
              role="alert"
              className="text-center text-sm text-red-600"
            >
              {checkoutError}
            </p>
          )}
        </div>
      </aside>

      <CheckoutSuccessModal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
      />
    </>
  );
};

export default BuilderReview;