import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type CheckoutButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children?: ReactNode;
  };

/**
 * Primary CTA for checkout.
 * Forwards all native button props (including `disabled` and `aria-busy`)
 * so callers can control pending/disabled states accessibly.
 */
const CheckoutButton = ({
  children = "Checkout",
  className = "",
  type = "button",
  ...props
}: CheckoutButtonProps) => {
  return (
    <button
      type={type}
      className={`w-full cursor-pointer rounded-quantity bg-primary py-[15px] text-center align-middle font-secondary text-[17px] font-bold leading-none tracking-normal text-white transition-colors duration-200 hover:bg-border-primary disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default CheckoutButton;