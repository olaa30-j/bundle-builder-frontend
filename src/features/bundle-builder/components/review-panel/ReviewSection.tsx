import type { ReactNode } from "react";

type ReviewSectionProps = {
  title?: string;
  children: ReactNode;
};

/**
 * Groups related review items under an optional section header (h3),
 * keeping the panel's heading hierarchy consistent (h2 panel > h3 sections).
 */
export function ReviewSection({
  title,
  children,
}: ReviewSectionProps) {
  return (
    <section className="review-section-layout">
      { title && (
          <h3 className="mb-[8px] section-header">
            {title}
          </h3>
        )}

      {children}
    </section>
  );
}