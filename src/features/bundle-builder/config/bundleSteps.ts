import cameraIcon from "../../../assets/icons/camera.png";
import planIcon from "../../../assets/icons/plan.png";
import sensorIcon from "../../../assets/icons/sensor.png";
import extraProtectionIcon from "../../../assets/icons/accessories.png";

export const bundleSteps = [
  {
    id: 1,
    key: "cameras",
    title: "Choose your cameras",
    icon: cameraIcon,
    required: true,
    selectionMode: "multi",
    available: true,
  },
  {
    id: 2,
    key: "plan",
    title: "Choose your plan",
    icon: planIcon,
    required: true,
    selectionMode: "single",
    available: true,
  },
  {
    id: 3,
    key: "sensors",
    title: "Choose your sensors",
    icon: sensorIcon,
    required: false,
    selectionMode: "multi",
    available: true,
  },
  {
    id: 4,
    key: "extraProtection",
    title: "Add extra protection",
    icon: extraProtectionIcon,
    required: false,
    selectionMode: "multi",
    available: true,
  },
] as const;

export type BundleStepId = (typeof bundleSteps)[number]["id"];