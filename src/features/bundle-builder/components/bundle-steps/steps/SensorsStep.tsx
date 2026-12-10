
import { sensorsData } from "../../../../../data/bundle-steps";
import { useBundleStore } from "../../../store/bundleStore";
import type { Sensor } from "../../../types/bundle-steps/steps";
import { SensorCard } from "../../cards/sensor/SensorCard";

const sensors = sensorsData as Sensor[];

const SensorsStep = () => {
  // Retrieves the currently selected sensors from the global store.
  const selectedSensors = useBundleStore(
    (state) => state.selectedSensors,
  );

  // Store actions for adding, updating, and removing selected sensors.
  const addSensor = useBundleStore((state) => state.addSensor);
  const updateSensor = useBundleStore((state) => state.updateSensor);
  const removeSensor = useBundleStore((state) => state.removeSensor);

  return (
    // Displays sensor cards in a responsive grid.
    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-[15px]">
      {sensors.map((sensor) => {
        // Finds the selected sensor to retrieve its current quantity.
        const selectedSensor = selectedSensors.find(
          (selected) => selected.sensorId === sensor.id,
        );

        // Defaults to zero when the sensor has not been selected.
        const quantity = selectedSensor?.quantity ?? 0;
        const isProductSelected = quantity > 0;

        // Increases the sensor quantity without exceeding its maximum.
        const handleIncrease = () => {
          if (quantity >= sensor.maxQuantity) return;

          // Adds the sensor to the store when selected for the first time.
          if (quantity === 0) {
            addSensor({
              sensorId: sensor.id,
              quantity: 1,
            });
            return;
          }

          // Updates the quantity when the sensor is already selected.
          updateSensor(sensor.id, quantity + 1);
        };

        // Decreases the sensor quantity or removes it when it reaches zero.
        const handleDecrease = () => {
          if (quantity <= 0) return;

          // Removes the sensor from the store when its quantity reaches one.
          if (quantity === 1) {
            removeSensor(sensor.id);
            return;
          }

          // Updates the quantity when more than one item is selected.
          updateSensor(sensor.id, quantity - 1);
        };

        return (
          <SensorCard
            key={sensor.id}
            sensor={sensor}
            // Passes the selection state and quantity to the card.
            isProductSelected={isProductSelected}
            quantity={quantity}
            // Connects the card's quantity controls to the store actions.
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />
        );
      })}
    </div>
  );
};

export default SensorsStep;