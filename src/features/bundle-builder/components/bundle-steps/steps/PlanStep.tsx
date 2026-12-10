
import { plansData } from "../../../../../data/bundle-steps";
import { useBundleStore } from "../../../store/bundleStore";
import type { Plan } from "../../../types/bundle-steps/steps";
import { PlanCard } from "../../cards/plan/PlanCard";

const plans = plansData as Plan[];

const PlanStep = () => {
  const selectedPlan = useBundleStore(
    (state) => state.selectedPlan
  );

  const setSelectedPlan = useBundleStore(
    (state) => state.setSelectedPlan
  );

  return (
    // Groups the available plans into a responsive grid.
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {plans.map((plan) => (
        <PlanCard
          key={plan.id}
          plan={plan}
          // Passes the selected state to PlanCard.
          // PlanCard communicates this state through aria-pressed.
          isSelected={selectedPlan === plan.id}
          // Updates the selected plan when the user activates its button.
          onSelect={setSelectedPlan}
        />
      ))}
    </div>
  );
};

export default PlanStep;