
import cameraIcon from "../../../assets/icons/camera.png";
import planIcon from "../../../assets/icons/plan.png";
import sensorIcon from "../../../assets/icons/sensor.png";
import extraProtectionIcon from "../../../assets/icons/accessories.png";
import { CamerasStep } from "../components/bundle-steps/steps/CamerasStep";
import PlanStep from "../components/bundle-steps/steps/PlanStep";
import SensorsStep from "../components/bundle-steps/steps/SensorsStep";
import ProtectionStep from "../components/bundle-steps/steps/ProtectionStep";


export const bundleSteps = [
  {
    id: 1,
    key: "cameras",
    title: "Choose your cameras",
    icon: cameraIcon,
    component: CamerasStep,
    required: true,
    selectionMode: "multi",
    available: true,
  },
  {
    id: 2,
    key: "plan",
    title: "Choose your plan",
    icon: planIcon,
    component: PlanStep,
    required: true,
    selectionMode: "single",
    available: true,
  },
  {
    id: 3,
    key: "sensors",
    title: "Choose your sensors",
    icon: sensorIcon,
    component: SensorsStep,
    required: true,
    selectionMode: "multi",
    available: true,
  },
  {
    id: 4,
    key: "extraProtection",
    title: "Add extra protection",
    icon: extraProtectionIcon,
    component: ProtectionStep,
    required: false,
    selectionMode: "multi",
    available: true,
  },
] as const;

export type BundleStepId = (typeof bundleSteps)[number]["id"];