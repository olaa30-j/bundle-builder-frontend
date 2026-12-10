
type StepNavigationButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
};

const StepNavigationButton = ({
  children,
  onClick,
}: StepNavigationButtonProps) => {
  return (
    <button
      // Native button provides keyboard accessibility (Enter and Space).
      type="button"
      onClick={onClick}
      className="
        rounded-[7px]
        border
        border-primary
        px-6
        py-[5px]
        text-primary
        text-[18px]
        font-semibold
        leading-6
        text-center
        hover:bg-primary
        hover:text-white
        cursor-pointer
      "
    >
      {/* Visible button text is also used as its accessible name. */}
      {children}
    </button>
  );
};

export default StepNavigationButton;