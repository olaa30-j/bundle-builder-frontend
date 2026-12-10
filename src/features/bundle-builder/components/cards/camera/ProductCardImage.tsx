
type ProductCardImageProps = {
  imageUrl: string;
  productName: string;
  savingPercent?: number;
  layout?: "vertical" | "horizontal";
};

export function ProductCardImage({
  imageUrl,
  productName,
  savingPercent,
  layout = "vertical",
}: ProductCardImageProps) {
  const isHorizontal = layout === "horizontal";

  return (
    <div
      className={`
        relative min-w-0 overflow-hidden rounded-lg 
        ${
          isHorizontal
            ? "h-full w-[100px] shrink-0"
            : "min-h-0 flex-1"
        }
      `}
    >
      {/* Descriptive alt text allows screen readers to identify the product image. */}
      <img
        src={imageUrl}
        alt={productName}
        className="h-full w-full object-contain"
      />

      {/* Discount information is displayed as text and can be read by screen readers. */}
      {savingPercent !== undefined && savingPercent > 0 && (
        <span className="badge">
          Save {savingPercent}%
        </span>
      )}
    </div>
  );
}