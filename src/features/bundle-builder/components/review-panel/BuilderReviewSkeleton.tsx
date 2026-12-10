const SkeletonBlock = ({
  className = "",
}: {
  className?: string;
}) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-[5px] bg-white ${className}`}
  />
);

const SkeletonSection = ({
  rows = 1,
}: {
  rows?: number;
}) => (
  <section className="review-section-layout py-[15px]" aria-hidden="true">
    <SkeletonBlock className="mb-[12px] h-[13px] w-[75px]" />

    <div className="flex flex-col gap-[14px]">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-[10px]"
        >
          {/* Match the real product thumbnail size (42px) to avoid layout shift. */}
          <SkeletonBlock className="size-[42px] shrink-0 rounded-[7px]" />

          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <SkeletonBlock className="h-[13px] w-[80%]" />
            <SkeletonBlock className="h-[10px] w-[45%]" />
          </div>

          <SkeletonBlock className="h-[27px] w-[65px]" />

          <SkeletonBlock className="h-[16px] w-[45px]" />
        </div>
      ))}
    </div>
  </section>
);

/**
 * Skeleton mirrors the real review panel layout so the transition
 * from loading -> loaded does not cause layout shift.
 *
 * Screen readers get a `role="status"` announcement while data loads;
 * the visual skeleton blocks themselves are hidden from AT.
 */
const BuilderReviewSkeleton = () => {
  return (
    <aside
      aria-label="Loading security system review"
      aria-busy="true"
      aria-live="polite"
      role="status"
      className="review-panel min-h-[200px]"
    >
      <p className="sr-only">Loading review…</p>

      <p className="label-a pb-[5px] md:hidden lg:block" aria-hidden="true">
        review
      </p>

      <div className="pt-[20px] px-[5px] w-full" aria-hidden="true">
        <div className="mb-[10px] flex flex-col gap-[10px]">
          <SkeletonBlock className="h-[28px] w-[75%] md:h-[35px]" />
          <SkeletonBlock className="h-[12px] w-full md:h-[16px]" />
          <SkeletonBlock className="h-[12px] w-[85%] md:h-[16px]" />
        </div>

        <SkeletonSection rows={2} />
        <SkeletonSection rows={2} />
        <SkeletonSection rows={1} />
        <SkeletonSection rows={1} />

        <div className="flex items-center justify-between gap-4 pt-[20px]">
          <SkeletonBlock className="h-[65px] w-[78px] md:w-[131px]" />

          <div className="flex flex-col items-end gap-[10px]">
            <SkeletonBlock className="h-[20px] w-[110px]" />
            <SkeletonBlock className="h-[27px] w-[90px]" />
          </div>
        </div>

        <SkeletonBlock className="mt-[15px] h-[14px] w-full" />
        <SkeletonBlock className="mt-[15px] h-[48px] w-full rounded-full" />
        <SkeletonBlock className="mx-auto mt-[12px] h-[14px] w-[55%]" />
      </div>
    </aside>
  );
};

export default BuilderReviewSkeleton;