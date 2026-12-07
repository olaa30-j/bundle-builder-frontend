import type { BundleStep } from "./bundle-steps/bundle-steps.types";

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
  quantity: number;
};

export type BundleState = {
  activeStep: 1 | 2 | 3 | 4 | null;

  selectedPlan: string | null;

  selectedCameras: SelectedCamera[];

  selectedSensors: SelectedSensor[];

  selectedAccessories: SelectedAccessory[];
};

export type BundleActions = {
  // Step
  setActiveStep: (step: BundleStep | null) => void;

  // Plan
  setSelectedPlan: (planId: string | null) => void;

  // Cameras
  setSelectedCameras: (cameras: SelectedCamera[]) => void;
  addCamera: (camera: SelectedCamera) => void;
  removeCamera: (cameraId: string, colorName?: string) => void;
  updateCamera: (
    cameraId: string,
    colorName: string | undefined,
    quantity: number
  ) => void;

  // Sensors
  setSelectedSensors: (sensors: SelectedSensor[]) => void;
  addSensor: (sensor: SelectedSensor) => void;
  removeSensor: (sensorId: string) => void;
  updateSensor: (sensorId: string, quantity: number) => void;

  // Accessories
  setSelectedAccessories: (accessories: SelectedAccessory[]) => void;
  addAccessory: (accessory: SelectedAccessory) => void;
  removeAccessory: (accessoryId: string) => void;
  updateAccessory: (accessoryId: string, quantity: number) => void;
};