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
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isExpanded}
      className="flex w-full flex-col text-left"
    >
      <span className="text-xs font-medium text-text-subtitle pb-[5px] border-b-[0.5px] border-text-primary">
        STEP {stepNumber} OF 4
      </span>

      <div className="flex w-full items-center justify-between gap-2 mt-[20px]">
        {/* Icon + Title */}
        <div className="flex items-center gap-2">
          <img
            src={icon}
            alt=""
            aria-hidden="true"
            className="size-5 shrink-0 object-contain md:size-[30px] lg:size-[26px]"
          />
          <h2 className="text-text-primary">
            {title}
          </h2>
        </div>

        {/* Selected count + Chevron */}
        <span className="flex shrink-0 items-center gap-2">
          {isExpanded && selectedCount > 0 && (
            <span className="text-sm text-gray-500">
              {selectedCount} selected
            </span>
          )}

          <Triangle
            size={12}
            color="var(--color-primary)"
            fill="var(--color-primary)"
            className={`transition-transform duration-200 ${isExpanded ? "" : "rotate-180"
              }`}
          />
        </span>
      </div>
    </button>
  );
};

export default StepHeader;