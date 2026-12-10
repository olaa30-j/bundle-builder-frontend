import { useEffect } from "react";
import { QuantityControl } from "../../../../../components/ui/QuantityControl";
import { useBundleStore } from "../../../store/bundleStore";
import type { Sensor } from "../../../types/bundle-steps/steps";
import { getProductPricing } from "../../../utils/product.utils";

type SensorCardProps = {
    sensor: Sensor;
    isProductSelected: boolean;
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
};

const specLabels: Record<string, string> = {
    range: "Range",
    batteryLife: "Battery Life",
    connectivity: "Connectivity",
    backupBattery: "Backup Battery",
    siren: "Siren",
    packSize: "Pack Size",
    mounting: "Mounting",
    tempAccuracy: "Temperature Accuracy",
    humidityRange: "Humidity Range",
    waterResistance: "Water Resistance",
    detection: "Detection",
};

export function SensorCard({
    sensor,
    isProductSelected,
    quantity,
    onIncrease,
    onDecrease,
}: SensorCardProps) {
    const selectedPlan = useBundleStore((state) => state.selectedPlan);
    const selectedSensors = useBundleStore((state) => state.selectedSensors);

    const addSensor = useBundleStore((state) => state.addSensor);
    const updateSensor = useBundleStore((state) => state.updateSensor);

    const isFree =
        sensor.freeWithPlans?.includes(selectedPlan ?? "") ?? false;

    const freeQuantity = isFree ? sensor.freeQuantity ?? 1 : 0;

    const selectedSensor = selectedSensors.find(
        (item) => item.sensorId === sensor.id
    );

    // Keep the free sensor synchronized with the selected plan.
    useEffect(() => {
        if (!isFree) return;

        if (!selectedSensor) {
            addSensor({
                sensorId: sensor.id,
                quantity: freeQuantity,
            });
            return;
        }

        if (selectedSensor.quantity !== freeQuantity) {
            updateSensor(sensor.id, freeQuantity);
        }
    }, [
        isFree,
        sensor.id,
        freeQuantity,
        selectedSensor,
        addSensor,
        updateSensor,
    ]);

    const { finalPrice, originalPrice, hasDiscount } = getProductPricing({
        mainPrice: sensor.mainPrice,
        discountPrice: isFree ? 0 : sensor.discountPrice,
    });

    return (
        <article
            // Identifies the product card as a distinct content section.
            aria-label={sensor.name}
            className={`card-layout flex-col relative ${
                isProductSelected ? "card-selected" : "card-unselected"
            }`}
        >
            <div>
                <img
                    src={sensor.image}
                    alt={sensor.name}
                    className="h-full w-[160px] shrink-0 object-contain mx-auto"
                />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
                {(isFree || sensor.badge) && (
                    <span className="badge top-2 left-2">
                        {isFree ? "Included Free" : sensor.badge}
                    </span>
                )}

                <h3 className="heading-h5 text-text-primary line-clamp-1">
                    {sensor.name}
                </h3>

                <p className="min-w-0 text-left">
                    <span className="product-description line-clamp-3">
                        {sensor.description}{" "}
                        <a
                            // Replace the placeholder href with the actual details URL when available.
                            href="#"
                            aria-label={`Learn more about ${sensor.name}`}
                            className="product-description capitalize text-blue-600 underline"
                        >
                            Learn More
                        </a>
                    </span>
                </p>

                <div
                    // Groups each specification label with its corresponding value.
                    className="grid grid-cols-1 gap-[6px]"
                >
                    {Object.entries(sensor.specs).map(([key, value]) => (
                        <div
                            key={key}
                            className="flex min-w-0 flex-col gap-1 rounded-lg border border-gray-200 bg-gray-200/40 px-3 py-2"
                        >
                            <span className="text-xs font-medium text-text-secondary">
                                {specLabels[key] ?? key}
                            </span>

                            <span className="text-sm font-semibold leading-snug text-text-primary">
                                {value}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-[2px] review-item-row">
                    <QuantityControl
                        variant="product"
                        quantity={isFree ? freeQuantity : quantity}
                        maxQuantity={sensor.maxQuantity}
                        onIncrease={onIncrease}
                        onDecrease={onDecrease}
                        disabled={isFree}
                    />

                    <div className="flex min-w-0 flex-col">
                        {hasDiscount && (
                            <del className="price-original">
                                ${originalPrice}
                            </del>
                        )}

                        <span className="price-final">${finalPrice}</span>

                        {isFree && freeQuantity > 0 && (
                            <span className="text-xs text-text-secondary">
                                {freeQuantity} included free
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
