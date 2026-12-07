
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
      type="button"
      onClick={onClick}
      className="step-button"
    >
      {children}
    </button>
  );
};

export default StepNavigationButton;
