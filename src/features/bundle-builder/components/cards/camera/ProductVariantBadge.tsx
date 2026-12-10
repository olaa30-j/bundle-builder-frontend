type ProductVariantBadgeProps = {
  imageUrl: string;
  name: string;
  isSelected?: boolean;
};

export function ProductVariantBadge({
  imageUrl,
  name,
  isSelected = false,
}: ProductVariantBadgeProps) {
  return (
    <div
      className={`
        inline-flex items-center rounded-variant
        border-[0.5px] w-full
        ${
          isSelected
            ? "border-accent bg-accent-light"
            : "border-gray-300 bg-white"
        }
      `}
    >
      {/* Provides alternative text describing the variant image. */}
      <img
        src={imageUrl}
        alt={name}
        className="size-7 shrink-0 object-cover"
      />

      {/* Displays the variant name as readable text. */}
      <span className="font-[Gilroy-Medium] py-[8px] text-[10px] leading-[100%] tracking-[0.6px] text-text-primary">
        {name}
      </span>
    </div>
  );
}