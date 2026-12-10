import { ReviewItemPrice } from "./ReviewItemPrice";
import type { Plan } from "../../types/bundle-steps/steps";

type ReviewPlanItemProps = {
  plan: Plan;
};

/**
 * Renders the selected monitoring plan row.
 * Splits the plan name into two colored spans for visual emphasis
 * (first word in primary text, rest in brand primary).
 */
export function ReviewPlanItem({ plan }: ReviewPlanItemProps) {
  const finalPrice = plan.discountPrice ?? plan.mainPrice;
  const hasDiscount = plan.discountPrice !== null;

  const planNameWords = plan.name.split(" ");
  return (
    <div className="flex items-center justify-between pb-[10px]">
      <div className="flex min-w-0 items-center gap-[3px]">
        {/* Decorative icon; the plan name is announced as text below. */}
        <img
          src={"/src/assets/icons/review-plan.png"}
          alt=""
          aria-hidden="true"
          className="size-[14px] shrink-0 object-contain md:size-[26px] min-[1025px]:size-[20px]"
        />

        <p className="font-primary capitalize text-[14px] font-bold leading-none tracking-[-0.002em] text-text-primary md:text-[20px] min-[1025px]:text-[16px]">
          {planNameWords.length === 1 ? (
            <span className="text-primary">{plan.name}</span>
          ) : (
            <>
              <span className="text-text-primary">{planNameWords[0]} </span>
              <span className="text-primary">
                {planNameWords.slice(1).join(" ")}
              </span>
            </>
          )}
        </p>
      </div>

      <ReviewItemPrice
        originalPrice={plan.mainPrice}
        finalPrice={finalPrice}
        quantity={1}
        hasDiscount={hasDiscount}
      />
    </div>
  );
}