
import { extraProtectionData } from "../../../../../data/bundle-steps";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import type { ExtraProtection } from "../../../types/bundle-steps/steps";
import { ExtraProtectionCard } from "../../cards/extra-prodection/ExtraProtectionCard";

const products = extraProtectionData as ExtraProtection[];

const ProtectionStep = () => {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const layout = isDesktop ? "horizontal" : "vertical";

  if (products.length === 0) {
    // Communicates the empty state as readable text.
    return (
      <p className="text-sm text-text-secondary">
        No extra protection products available.
      </p>
    );
  }

  // Groups the available protection products into a responsive layout.
  return (
    <div className="flex flex-wrap justify-center md:justify-start gap-[15px]">
      {products.map((product) => (
        <div
          key={product.id}
          className="lg:flex-1 lg:basis-[calc(50%-9.5px)]"
        >
          {/* ExtraProtectionCard handles its own accessible content and interactions. */}
          <ExtraProtectionCard
            product={product}
            layout={layout}
          />
        </div>
      ))}
    </div>
  );
};

export default ProtectionStep;
