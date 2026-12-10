
type ProductCardSkeletonProps = {
  layout: "horizontal" | "vertical";
};

export function ProductCardSkeleton({
  layout,
}: ProductCardSkeletonProps) {
  const isHorizontal = layout === "horizontal";

  return (
    <article
      className={[
        "flex w-full overflow-hidden rounded-main bg-white p-[11px]",
        isHorizontal
          ? "h-[173px] flex-row"
          : "flex-col",
      ].join(" ")}
      // Hides the entire skeleton from screen readers because it is only a visual loading placeholder.
      aria-hidden="true"
    >
      {/* Product Image Placeholder */}
      <div
        className={[
          "shrink-0 animate-pulse rounded bg-gray-200",
          isHorizontal
            ? "aspect-square h-full"
            : "aspect-square w-full",
        ].join(" ")}
      />

      {/* Product Information Placeholders */}
      <div
        className={[
          "flex min-h-0 min-w-0 flex-1 flex-col gap-2",
          isHorizontal ? "pl-3" : "pt-3",
        ].join(" ")}
      >
        {/* Title Placeholder */}
        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />

        {/* Description Placeholder */}
        <div className="space-y-1.5">
          <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-gray-200" />
        </div>

        {/* Variants Placeholder */}
        <div className="flex flex-wrap gap-2">
          <div className="h-7 w-14 animate-pulse rounded-md bg-gray-200" />
          <div className="h-7 w-14 animate-pulse rounded-md bg-gray-200" />
        </div>

        {/* Price and Action Placeholders */}
        <div className="mt-auto flex items-center justify-between">
          <div className="h-5 w-16 animate-pulse rounded bg-gray-200" />
          <div className="h-8 w-20 animate-pulse rounded-md bg-gray-200" />
        </div>
      </div>
    </article>
  );
}
