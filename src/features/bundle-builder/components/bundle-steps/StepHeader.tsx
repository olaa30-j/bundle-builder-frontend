
import { Triangle } from "lucide-react";

type StepHeaderProps = {
  stepNumber: number;
  title: string;
  icon: string;
  isExpanded: boolean;
  selectedCount: number;
  onToggle: () => void;
};

const StepHeader = ({
  stepNumber,
  title,
  icon,
  isExpanded,
  selectedCount,
  onToggle,
}: StepHeaderProps) => {
  return (
    // A native button makes the step header keyboard-accessible.
    <button
      type="button"
      onClick={onToggle}
      // Announces whether the step content is expanded or collapsed.
      aria-expanded={isExpanded}
      className="flex w-full flex-col text-left"
    >
      {/* Provides the current step number and total number of steps. */}
      <span className="label-a px-section-x pb-[5px] border-b-[0.5px] border-text-primary">
        STEP {stepNumber} OF 4
      </span>

      <div className={`flex w-full items-center justify-between gap-2 mt-[20px] px-section-x ${isExpanded ? "mb-0" : "mb-[20px]"}`}>
        {/* Icon + Title */}
        <div className="flex items-center gap-2">
          {/* Decorative icon; hidden from screen readers because the title provides the meaning. */}
          <img
            src={icon}
            alt=""
            aria-hidden="true"
            className="size-5 shrink-0 object-contain md:size-[30px] lg:size-[26px]"
          />

          {/* The heading identifies the current builder step. */}
          <h2 className="text-dark-gray">
            {title}
          </h2>
        </div>

        {/* Selected count + Chevron */}
        <span className="flex shrink-0 items-center gap-[4px]">
          {/* Announces the number of selected items when selections exist. */}
          {selectedCount > 0 && (
            <span className="font-primary font-medium text-[14px] leading-a text-center text-primary">
              {selectedCount} selected
            </span>
          )}

          {/* Decorative indicator; expanded state is already announced by aria-expanded. */}
          <Triangle
            color="var(--color-primary)"
            fill="var(--color-primary)"
            width={10}
            aria-hidden="true"
            className={`transition-transform duration-200 mt-1 ${isExpanded ? "" : "rotate-180"
              }`}
          />
        </span>
      </div>
    </button>
  );
};

export default StepHeader;