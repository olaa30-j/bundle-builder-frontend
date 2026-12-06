import { create } from "zustand";

import type {
  BundleActions,
  BundleState
} from "../types/bundle.types";

const initialState: BundleState = {
  activeStep: 1,
  selectedPlan: null,
  selectedCameras: [],
  selectedSensors: [],
  selectedAccessories: [],
};

type BundleStore = BundleState & BundleActions;

export const useBundleStore = create<BundleStore>((set) => ({
  ...initialState,

  // Step
  setActiveStep: (step) => {
    set({ activeStep: step });
  },

  // Plan
  setSelectedPlan: (planId) => {
    set({ selectedPlan: planId });
  },

  // Cameras
  setSelectedCameras: (cameras) => {
    set({ selectedCameras: cameras });
  },

  addCamera: (camera) => {
    set((state) => {
      const exists = state.selectedCameras.some(
        (item) =>
          item.cameraId === camera.cameraId &&
          item.colorName === camera.colorName
      );

      if (exists) return state;

      return {
        selectedCameras: [
          ...state.selectedCameras,
          camera,
        ],
      };
    });
  },

  removeCamera: (cameraId, colorName) => {
    set((state) => ({
      selectedCameras: state.selectedCameras.filter(
        (camera) =>
          !(
            camera.cameraId === cameraId &&
            camera.colorName === colorName
          )
      ),
    }));
  },

  updateCamera: (cameraId, colorName, quantity) => {
    set((state) => ({
      selectedCameras:
        quantity <= 0
          ? state.selectedCameras.filter(
              (camera) =>
                !(
                  camera.cameraId === cameraId &&
                  camera.colorName === colorName
                )
            )
          : state.selectedCameras.map((camera) =>
              camera.cameraId === cameraId &&
              camera.colorName === colorName
                ? { ...camera, quantity }
                : camera
            ),
    }));
  },

  // Sensors
  setSelectedSensors: (sensors) => {
    set({ selectedSensors: sensors });
  },

  addSensor: (sensor) => {
    set((state) => {
      const exists = state.selectedSensors.some(
        (item) => item.sensorId === sensor.sensorId
      );

      if (exists) return state;

      return {
        selectedSensors: [
          ...state.selectedSensors,
          sensor,
        ],
      };
    });
  },

  removeSensor: (sensorId) => {
    set((state) => ({
      selectedSensors: state.selectedSensors.filter(
        (sensor) => sensor.sensorId !== sensorId
      ),
    }));
  },

  updateSensor: (sensorId, quantity) => {
    set((state) => ({
      selectedSensors:
        quantity <= 0
          ? state.selectedSensors.filter(
              (sensor) => sensor.sensorId !== sensorId
            )
          : state.selectedSensors.map((sensor) =>
              sensor.sensorId === sensorId
                ? { ...sensor, quantity }
                : sensor
            ),
    }));
  },

  // Accessories
  setSelectedAccessories: (accessories) => {
    set({ selectedAccessories: accessories });
  },

  addAccessory: (accessory) => {
    set((state) => {
      const exists = state.selectedAccessories.some(
        (item) =>
          item.accessoryId === accessory.accessoryId
      );

      if (exists) return state;

      return {
        selectedAccessories: [
          ...state.selectedAccessories,
          accessory,
        ],
      };
    });
  },

  removeAccessory: (accessoryId) => {
    set((state) => ({
      selectedAccessories: state.selectedAccessories.filter(
        (accessory) =>
          accessory.accessoryId !== accessoryId
      ),
    }));
  },

  updateAccessory: (accessoryId, quantity) => {
    set((state) => ({
      selectedAccessories:
        quantity <= 0
          ? state.selectedAccessories.filter(
              (accessory) =>
                accessory.accessoryId !== accessoryId
            )
          : state.selectedAccessories.map((accessory) =>
              accessory.accessoryId === accessoryId
                ? { ...accessory, quantity }
                : accessory
            ),
    }));
  },
}));
