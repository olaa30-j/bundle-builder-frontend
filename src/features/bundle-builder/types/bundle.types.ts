
import type { BundleStepId } from "../config/bundleSteps";

export type SelectedCamera = {
  cameraId: string;
  colorName?: string;
  quantity: number;
};

export type SelectedSensor = {
  sensorId: string;
  quantity: number;
};

export type SelectedAccessory = {
  accessoryId: string;
  variantKey?: string;
  quantity: number;
};

export type BundleState = {
  activeStep: BundleStepId | null;
  selectedPlan: string | null;
  selectedCameras: SelectedCamera[];
  selectedSensors: SelectedSensor[];
  selectedAccessories: SelectedAccessory[];
};

export type BundleActions = {
  setActiveStep: (step: BundleStepId | null) => void;

  setSelectedPlan: (planId: string | null) => void;

  setSelectedCameras: (cameras: SelectedCamera[]) => void;
  addCamera: (camera: SelectedCamera) => void;
  removeCamera: (cameraId: string, colorName?: string) => void;
  updateCamera: (
    cameraId: string,
    colorName: string | undefined,
    quantity: number
  ) => void;

  setSelectedSensors: (sensors: SelectedSensor[]) => void;
  addSensor: (sensor: SelectedSensor) => void;
  removeSensor: (sensorId: string) => void;
  updateSensor: (sensorId: string, quantity: number) => void;

  setSelectedAccessories: (accessories: SelectedAccessory[]) => void;
  addAccessory: (accessory: SelectedAccessory) => void;
  removeAccessory: (accessoryId: string, variantKey?: string) => void;
  updateAccessory: (
    accessoryId: string,
    variantKey: string | undefined,
    quantity: number
  ) => void;
};