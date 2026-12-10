
import { useEffect, useState } from "react";

import { useBundleStore } from "../../store/bundleStore";
import { bundleSteps, type BundleStepId } from "../../config/bundleSteps";
import type { BundleStepConfig } from "../../types/bundle-steps/bundle-steps.types";

import BuilderStep from "./BuilderStep";

const BuilderSteps = () => {
  const activeStep = useBundleStore((state) => state.activeStep);
  const setActiveStep = useBundleStore((state) => state.setActiveStep);

  const selectedPlan = useBundleStore((state) => state.selectedPlan);
  const selectedCameras = useBundleStore((state) => state.selectedCameras);
  const selectedSensors = useBundleStore((state) => state.selectedSensors);
  const selectedAccessories = useBundleStore(
    (state) => state.selectedAccessories
  );

  const checkoutErrorStep = useBundleStore(
    (state) => state.checkoutErrorStep
  );

  const setCheckoutErrorStep = useBundleStore(
    (state) => state.setCheckoutErrorStep
  );

  const [errors, setErrors] = useState<
    Partial<Record<BundleStepId, string>>
  >({});

  const availableSteps = bundleSteps.filter(
    (step) => step.available
  );

  const selectedCounts = {
    cameras: selectedCameras.length,
    plan: selectedPlan ? 1 : 0,
    sensors: selectedSensors.length,
    extraProtection: selectedAccessories.length,
  };

  // Clear local validation errors when a valid selection is made.
  useEffect(() => {
    setErrors((prev) => {
      const updated = { ...prev };
      let hasChanged = false;

      availableSteps.forEach((step) => {
        if (
          step.required &&
          selectedCounts[step.key] > 0 &&
          updated[step.id]
        ) {
          delete updated[step.id];
          hasChanged = true;
        }
      });

      return hasChanged ? updated : prev;
    });
  }, [
    selectedPlan,
    selectedCameras,
    selectedSensors,
    selectedAccessories,
  ]);

  // Clear checkout error when the missing selection is completed.
  useEffect(() => {
    if (!checkoutErrorStep) return;

    const step = availableSteps.find(
      (item) => item.id === checkoutErrorStep
    );

    if (
      step &&
      selectedCounts[step.key] > 0
    ) {
      setCheckoutErrorStep(null);
    }
  }, [
    checkoutErrorStep,
    selectedPlan,
    selectedCameras,
    selectedSensors,
    selectedAccessories,
    setCheckoutErrorStep,
  ]);

  const handleStepToggle = (stepNumber: BundleStepId) => {
    setActiveStep(
      activeStep === stepNumber ? null : stepNumber
    );
  };

  const handleNext = (step: BundleStepConfig) => {
    const selectedCount = selectedCounts[step.key];

    if (step.required && selectedCount === 0) {
      setErrors((prev) => ({
        ...prev,
        [step.id]: "Please select at least one option.",
      }));

      return;
    }

    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[step.id];
      return updated;
    });

    const currentIndex = availableSteps.findIndex(
      (item) => item.id === step.id
    );

    const nextStep = availableSteps[currentIndex + 1];

    if (nextStep) {
      setActiveStep(nextStep.id);
    } else {
      setActiveStep(null);
      // TODO: Handle bundle completion.
    }
  };

  return (
    // Groups all builder steps in a single container.
    <div className="flex flex-col">
      {availableSteps.map((step) => {
        const currentIndex = availableSteps.findIndex(
          (item) => item.id === step.id
        );

        const nextStep = availableSteps[currentIndex + 1];
        const selectedCount = selectedCounts[step.key];

        const StepComponent = step.component;

        const error =
          errors[step.id] ??
          (checkoutErrorStep === step.id
            ? "Please select at least one option."
            : undefined);

        return (
          // Each step receives its own validation state and navigation handlers.
          <BuilderStep
            key={step.id}
            stepNumber={step.id}
            title={step.title}
            icon={step.icon}
            isExpanded={activeStep === step.id}
            selectedCount={selectedCount}
            required={step.required}
            selectionMode={step.selectionMode}
            nextStepTitle={nextStep?.title}
            isLastStep={!nextStep}
            error={error}
            onToggle={() => handleStepToggle(step.id)}
            onNext={() => handleNext(step)}
          >
            {/* Renders the content belonging to the current step. */}
            <StepComponent />
          </BuilderStep>
        );
      })}
    </div>
  );
};

export default BuilderSteps;