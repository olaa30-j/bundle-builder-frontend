
import { Check } from "lucide-react";

import { getProductPricing } from "../../../utils/product.utils";
import type { Plan } from "../../../types/bundle-steps/steps";

type PlanCardProps = {
  plan: Plan;
  isSelected: boolean;
  onSelect: (planId: string) => void;
};

export function PlanCard({
  plan,
  isSelected,
  onSelect,
}: PlanCardProps) {
  const pricing = getProductPricing({
    mainPrice: plan.mainPrice,
    discountPrice: plan.discountPrice,
  });

  return (
    <article
      // Identifies the plan card and its selection status to assistive technology.
      aria-label={`${plan.name} plan${isSelected ? ", selected" : ""}`}
      className={`
        flex h-full flex-col justify-between
        rounded-main border-[2px] bg-white p-[11px]
        transition-colors
        ${
          isSelected
            ? "border-border-primary"
            : "border-transparent"
        }
      `}
    >
      <div>
        <div className="mb-2.5 flex items-center justify-between gap-2 relative">
          <div>
            {plan.badge && (
              <span className="badge">
                {plan.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(plan.id)}
            aria-label={`Select ${plan.name}`}
            aria-pressed={isSelected}
            className={`
              flex size-5 shrink-0 items-center justify-center
              rounded-full border-2 transition-colors
              ${
                isSelected
                  ? "border-primary bg-primary text-white"
                  : "border-gray-300 bg-white"
              }
            `}
          >
            {isSelected && (
              // The icon is decorative; the button already has an accessible name.
              <Check
                className="size-3"
                strokeWidth={3}
                aria-hidden="true"
              />
            )}
          </button>
        </div>

        <h3 className="heading-h5">
          {plan.name}
        </h3>

        <p className="label-b my-[8px] leading-relaxed text-text-secondary">
          {plan.description}
        </p>

        <div className="mt-3 flex items-baseline gap-1.5 border-t border-gray-200 pt-3">
          <span className={`price-final ${pricing.finalPrice === 0 ? "text-primary font-bold" : ""}`}>
            {pricing.finalPrice === 0
              ? "FREE"
              : `$${pricing.finalPrice}`}
          </span>

          <span className="label-b text-text-secondary">
            /{plan.billingCycle}
          </span>

          {pricing.hasDiscount && (
            <del className="price-original ml-auto">
              ${pricing.originalPrice}
            </del>
          )}
        </div>

        <ul className="mt-3 space-y-1.5">
          {plan.features.map((feature, index) => (
            <li
              key={`${plan.id}-${index}`}
              className="flex items-start gap-1.5 text-[11px] leading-snug text-text-secondary"
            >
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-primary"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelect(plan.id)}
        // Exposes the current selection state to screen readers.
        aria-pressed={isSelected}
        className={`
          mt-4 w-full rounded-lg py-1.5
          text-center text-xs font-semibold transition-colors
          ${
            isSelected
              ? "bg-primary text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }
        `}
      >
        {isSelected ? "Selected" : "Select Plan"}
      </button>
    </article>
  );
}