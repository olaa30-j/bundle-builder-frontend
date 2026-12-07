
import StepHeader from "./StepHeader";
import type { BundleStepId } from "../../config/bundleSteps";
import StepNavigationButton from "./StepNavigationButton";

type BuilderStepProps = {
  stepNumber: BundleStepId;
  title: string;
  icon: string;
  isExpanded: boolean;
  selectedCount: number;
  required: boolean;
  selectionMode: "single" | "multi";
  nextStepTitle?: string;
  isLastStep: boolean;
  onToggle: () => void;
  onNext: () => void;
  children: React.ReactNode;
};

const BuilderStep = ({
  stepNumber,
  title,
  icon,
  isExpanded,
  selectedCount,
  required,
  selectionMode,
  nextStepTitle,
  isLastStep,
  onToggle,
  onNext,
  children,
}: BuilderStepProps) => {
  return (
    <section
      className="rounded-xl border border-gray-200"
      data-required={required}
      data-selection-mode={selectionMode}
    >
      <div className="p-4">
        <StepHeader
          stepNumber={stepNumber}
          title={title}
          icon={icon}
          isExpanded={isExpanded}
          selectedCount={selectedCount}
          onToggle={onToggle}
        />
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 p-4">
          {children}

          <StepNavigationButton onClick={onNext}>
            {isLastStep ? "Finished" : `Next: ${nextStepTitle}`}
          </StepNavigationButton>
        </div>
      )}
    </section>
  );
};

export default BuilderStep;
