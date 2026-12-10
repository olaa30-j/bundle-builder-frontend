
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
  error?: string;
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
  error,
  onToggle,
  onNext,
  children,
}: BuilderStepProps) => {
  return (
    // Each builder step is a separate semantic section.
    <section
      className={`rounded-main ${
        isExpanded ? "bg-primary-light py-[15px]" : "py-0"
      }`}
      data-required={required}
      data-selection-mode={selectionMode}
    >
      <div
        className={
          isExpanded
            ? ""
            : "border-b-[0.5px] border-text-primary mt-[13px]"
        }
      >
        {/* StepHeader should expose its expanded/collapsed state to assistive technology. */}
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
        // Only the expanded step content is rendered.
        <div className="px-section-x">
          <div className="py-[15px]">
            {children}
          </div>

          {error && (
            // Announces validation errors to screen reader users.
            <p
              role="alert"
              className="mb-4 text-sm font-medium text-red-600 text-center"
            >
              {error}
            </p>
          )}

          <div className="text-center">
            {/* Navigation button moves the user to the next step or finishes the builder. */}
            <StepNavigationButton onClick={onNext}>
              {isLastStep ? "Finished" : `Next: ${nextStepTitle}`}
            </StepNavigationButton>
          </div>
        </div>
      )}
    </section>
  );
};

export default BuilderStep;