import { useBundleStore } from "../../store/bundleStore";
import { bundleSteps, type BundleStepId } from "../../config/bundleSteps";
import BuilderStep from "./BuilderStep";

const BuilderSteps = () => {
    const activeStep = useBundleStore((state) => state.activeStep);
    const setActiveStep = useBundleStore((state) => state.setActiveStep);

    const selectedPlan = useBundleStore((state) => state.selectedPlan);
    const selectedCameras = useBundleStore((state) => state.selectedCameras);
    const selectedSensors = useBundleStore((state) => state.selectedSensors);
    const selectedAccessories = useBundleStore(
        (state) => state.selectedAccessories
    );

    const selectedCounts = {
        cameras: selectedCameras.length,
        plan: selectedPlan ? 1 : 0,
        sensors: selectedSensors.length,
        extraProtection: selectedAccessories.length,
    };

    const handleStepToggle = (stepNumber: BundleStepId) => {
        setActiveStep(activeStep === stepNumber ? null : stepNumber);
    };

    const handleNext = (step: (typeof bundleSteps)[number]) => {
        const selectedCount = selectedCounts[step.key];

        if (step.required && selectedCount === 0) {
            // Show validation message
            return;
        }

        const nextStep = bundleSteps.find(
            (item) => item.id === step.id + 1 && item.available
        );

        if (nextStep) {
            setActiveStep(nextStep.id);
        } else {
            setActiveStep(null)
        }
    };

    return (
        <div className="flex flex-col gap-4">
            {bundleSteps
                .filter((step) => step.available)
                .map((step) => {
                    const nextStep = bundleSteps.find(
                        (item) => item.id === step.id + 1 && item.available
                    );

                    return (
                        <BuilderStep
                            key={step.id}
                            stepNumber={step.id}
                            title={step.title}
                            icon={step.icon}
                            isExpanded={activeStep === step.id}
                            selectedCount={selectedCounts[step.key]}
                            required={step.required}
                            selectionMode={step.selectionMode}
                            nextStepTitle={nextStep?.title}
                            isLastStep={!nextStep}
                            onToggle={() => handleStepToggle(step.id)}
                            onNext={() => handleNext(step)}
                        >
                            <div>{step.title}</div>
                        </BuilderStep>
                    );
                })}
        </div>
    );
};

export default BuilderSteps;
