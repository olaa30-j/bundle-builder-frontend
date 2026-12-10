import BuilderSteps from "../../features/bundle-builder/components/bundle-steps/BuilderSteps"
import BuilderReview from "../../features/bundle-builder/components/review-panel/BuilderReview"

const BundleBuilderPage = () => {
  return (
    <div className="bundle-page-layout">
      <h1 className="text-h1 font-bold text-center pb-[7px] md:hidden">
        Let's get started!
      </h1>
      <BuilderSteps />
      <BuilderReview />
    </div>
  )
}

export default BundleBuilderPage