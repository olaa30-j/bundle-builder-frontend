
import { useCameras } from "../../../hooks/useCameras";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { ProductCard } from "../../cards/camera/ProductCard";
import { ProductCardSkeleton } from "../../cards/camera/ProductCardSkeleton";

const SKELETON_COUNT = 2;

export function CamerasStep() {
  const { data, isPending, isError, error } = useCameras();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const layout = isDesktop ? "horizontal" : "vertical";

  if (isPending) {
    return (
      // Announces the loading state to screen reader users.
      <div
        className="flex flex-wrap gap-[15px]"
        role="status"
        aria-label="Loading cameras"
      >
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div
            key={i}
            className="lg:flex-1 lg:basis-[calc(50%-9.5px)]"
          >
            {/* Skeleton is a visual placeholder, not actual product content. */}
            <ProductCardSkeleton layout={layout} />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    // Announces the error immediately as an important message.
    return <p role="alert">{error.message}</p>;
  }

  const products = data?.data ?? [];

  if (products.length === 0) {
    // Communicates the empty state to all users.
    return <p>No cameras available.</p>;
  }

  return (
    // Groups the available camera cards into one layout container.
    <div className="flex flex-wrap justify-center md:justify-start gap-[15px]">
      {products.map((product) => {
        return (
          <div
            key={product._id}
            className="lg:flex-1 lg:basis-[calc(50%-9.5px)]"
          >
            <ProductCard
              product={product}
              layout={layout}
            />
          </div>
        );
      })}
    </div>
  );
}