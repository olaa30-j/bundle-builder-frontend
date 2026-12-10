
import { CheckCircle2, X } from "lucide-react";

type CheckoutSuccessModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const CheckoutSuccessModal = ({
  isOpen,
  onClose,
}: CheckoutSuccessModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-success-title"
        aria-describedby="checkout-success-description"
        className="relative w-full max-w-[450px] rounded-main bg-white p-6 text-center shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close success message"
          className="absolute right-4 top-4 text-gray transition-colors hover:text-primary"
        >
          <X size={20} />
        </button>

        <div className="mx-auto mb-5 flex size-[72px] items-center justify-center rounded-full bg-green-50">
          <CheckCircle2
            size={40}
            strokeWidth={1.8}
            className="text-green-600"
            aria-hidden="true"
          />
        </div>

        <h2
          id="checkout-success-title"
          className="mb-3 font-secondary text-xl font-bold text-text-primary"
        >
          Your order has been submitted!
        </h2>

        <p
          id="checkout-success-description"
          className="mb-6 text-sm leading-relaxed text-gray"
        >
          Your request has been received successfully. Our team will review
          your order and get back to you.
        </p>

        <div className="mb-6 rounded-main bg-green-50 px-4 py-3">
          <p className="text-sm font-medium text-green-600">
            Your order is pending review.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-quantity bg-primary py-[14px] font-secondary text-[16px] font-bold text-white transition-colors duration-200 hover:bg-border-primary"
        >
          Thank You
        </button>
      </div>
    </div>
  );
};

export default CheckoutSuccessModal;