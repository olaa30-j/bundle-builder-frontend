
import { create } from "zustand";

// TYPES
import type {
  BundleActions,
  BundleState,
} from "../types/bundle.types";

import type { BundleStepId } from "../config/bundleSteps";

// =========================================
// CONSTANTS
// =========================================

// localStorage key and version used to identify and validate saved bundles.
const STORAGE_KEY = "security-bundle-builder";
const STORAGE_VERSION = 1;

// =========================================
// TYPES
// =========================================

// Structure of the bundle persisted in localStorage.
type SavedBundle = {
  version: number;
  savedAt: string;
  state: BundleState;
};

// Extended Zustand store combining bundle state, actions, and persistence controls.
type BundleStore = BundleState &
  BundleActions & {
    isSaved: boolean;
    checkoutErrorStep: BundleStepId | null;

    saveSystem: () => void;
    clearSavedSystem: () => void;
    setCheckoutErrorStep: (step: BundleStepId | null) => void;
  };

// Generic actions shared by all selectable product collections.
type CollectionActions<T> = {
  add: (item: T) => void;
  remove: (item: T) => void;
  update: (item: T, quantity: number) => void;
  set: (items: T[]) => void;
};

// Product identity types used internally by collection action factories.
type CameraItem = {
  cameraId: string;
  colorName?: string;
  quantity: number;
};

type SensorItem = {
  sensorId: string;
  quantity: number;
};

type AccessoryItem = {
  accessoryId: string;
  variantKey?: string;
  quantity: number;
};

// Zustand set function type used by the collection action factories.
type SetFn = (
  partial:
    | Partial<BundleStore>
    | ((state: BundleStore) => Partial<BundleStore>),
) => void;

// =========================================
// INITIAL STATE
// =========================================

// Default bundle configuration before the user makes any selections.
const initialState: BundleState = {
  activeStep: 1,
  selectedPlan: null,
  selectedCameras: [],
  selectedSensors: [],
  selectedAccessories: [],
};

// =========================================
// COLLECTION HELPERS
// =========================================

// Add an item only if no existing item matches its identity.
function addToCollection<T>(
  items: T[],
  item: T,
  isSame: (a: T, b: T) => boolean,
): T[] {
  return items.some((existing) => isSame(existing, item))
    ? items
    : [...items, item];
}

// Remove all items matching the provided identity condition.
function removeFromCollection<T>(
  items: T[],
  isSame: (item: T) => boolean,
): T[] {
  return items.filter((item) => !isSame(item));
}

// Update an item's quantity while preserving the original array
// when no changes are needed. Items with zero or negative quantity are removed.
function updateCollectionQuantity<T extends { quantity: number }>(
  items: T[],
  quantity: number,
  isSame: (item: T) => boolean,
  setQuantity: (item: T, quantity: number) => T,
): T[] {
  if (quantity <= 0) {
    return removeFromCollection(items, isSame);
  }

  let changed = false;

  const next = items.map((item) => {
    if (!isSame(item)) return item;
    if (item.quantity === quantity) return item;

    changed = true;
    return setQuantity(item, quantity);
  });

  return changed ? next : items;
}

// =========================================
// CAMERA ACTIONS
// =========================================

// Creates reusable CRUD operations for camera selections.
// A camera is uniquely identified by its ID and selected color.
function createCameraActions(set: SetFn): CollectionActions<CameraItem> {
  const isSame = (a: CameraItem, b: CameraItem) =>
    a.cameraId === b.cameraId && a.colorName === b.colorName;

  return {
    add: (camera) => {
      set((state) => {
        const next = addToCollection(state.selectedCameras, camera, isSame);
        return next === state.selectedCameras
          ? state
          : { selectedCameras: next };
      });
    },

    remove: (camera) => {
      set((state) => {
        const next = removeFromCollection(
          state.selectedCameras,
          (item) => isSame(item, camera),
        );
        return next.length === state.selectedCameras.length
          ? state
          : { selectedCameras: next };
      });
    },

    update: (camera, quantity) => {
      set((state) => {
        const next = updateCollectionQuantity(
          state.selectedCameras,
          quantity,
          (item) => isSame(item, camera),
          (item, q) => ({ ...item, quantity: q }),
        );
        return next === state.selectedCameras
          ? state
          : { selectedCameras: next };
      });
    },

    set: (cameras) => {
      set({ selectedCameras: cameras });
    },
  };
}

// =========================================
// SENSOR ACTIONS
// =========================================

// Creates CRUD operations for sensors.
// Each sensor is uniquely identified by its ID.
function createSensorActions(set: SetFn): CollectionActions<SensorItem> {
  const isSame = (a: SensorItem, b: SensorItem) =>
    a.sensorId === b.sensorId;

  return {
    add: (sensor) => {
      set((state) => {
        const next = addToCollection(state.selectedSensors, sensor, isSame);
        return next === state.selectedSensors
          ? state
          : { selectedSensors: next };
      });
    },

    remove: (sensor) => {
      set((state) => {
        const next = removeFromCollection(
          state.selectedSensors,
          (item) => isSame(item, sensor),
        );
        return next.length === state.selectedSensors.length
          ? state
          : { selectedSensors: next };
      });
    },

    update: (sensor, quantity) => {
      set((state) => {
        const next = updateCollectionQuantity(
          state.selectedSensors,
          quantity,
          (item) => isSame(item, sensor),
          (item, q) => ({ ...item, quantity: q }),
        );
        return next === state.selectedSensors
          ? state
          : { selectedSensors: next };
      });
    },

    set: (sensors) => {
      set({ selectedSensors: sensors });
    },
  };
}

// =========================================
// ACCESSORY ACTIONS
// =========================================

// Creates CRUD operations for accessories.
// Different variants of the same accessory are treated as separate selections.
function createAccessoryActions(set: SetFn): CollectionActions<AccessoryItem> {
  const isSame = (a: AccessoryItem, b: AccessoryItem) =>
    a.accessoryId === b.accessoryId && a.variantKey === b.variantKey;

  return {
    add: (accessory) => {
      set((state) => {
        const next = addToCollection(
          state.selectedAccessories,
          accessory,
          isSame,
        );
        return next === state.selectedAccessories
          ? state
          : { selectedAccessories: next };
      });
    },

    remove: (accessory) => {
      set((state) => {
        const next = removeFromCollection(
          state.selectedAccessories,
          (item) => isSame(item, accessory),
        );
        return next.length === state.selectedAccessories.length
          ? state
          : { selectedAccessories: next };
      });
    },

    update: (accessory, quantity) => {
      set((state) => {
        const next = updateCollectionQuantity(
          state.selectedAccessories,
          quantity,
          (item) => isSame(item, accessory),
          (item, q) => ({ ...item, quantity: q }),
        );
        return next === state.selectedAccessories
          ? state
          : { selectedAccessories: next };
      });
    },

    set: (accessories) => {
      set({ selectedAccessories: accessories });
    },
  };
}

// =========================================
// PERSISTENCE
// =========================================

// Restore the previously saved bundle from localStorage.
// Returns the initial state when no valid saved bundle is available.
function getSavedBundle(): {
  state: Partial<BundleState>;
  isSaved: boolean;
} {
  // localStorage is unavailable during server-side rendering.
  if (typeof window === "undefined") {
    return { state: {}, isSaved: false };
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return { state: {}, isSaved: false };
    }

    const parsed: SavedBundle = JSON.parse(saved);

    // Discard saved data created with an incompatible storage version.
    if (parsed.version !== STORAGE_VERSION || !parsed.state) {
      localStorage.removeItem(STORAGE_KEY);
      return { state: {}, isSaved: false };
    }

    return {
      state: {
        ...initialState,
        ...parsed.state,
      },
      isSaved: true,
    };
  } catch {
    // Remove corrupted or unreadable data to prevent repeated parsing errors.
    localStorage.removeItem(STORAGE_KEY);
    return { state: {}, isSaved: false };
  }
}

// Restore persisted data before initializing the Zustand store.
const savedBundle = getSavedBundle();

// =========================================
// ZUSTAND STORE
// =========================================

// Centralized store for managing bundle selections, navigation,
// checkout validation state, and persistence.
export const useBundleStore = create<BundleStore>((set) => {
  // Initialize collection-specific actions using shared generic helpers.
  const cameras = createCameraActions(set);
  const sensors = createSensorActions(set);
  const accessories = createAccessoryActions(set);

  return {
    // Restore saved selections while retaining defaults for missing fields.
    ...initialState,
    ...savedBundle.state,

    isSaved: savedBundle.isSaved,
    checkoutErrorStep: null,

    // -----------------------------------------
    // PERSISTENCE ACTIONS
    // -----------------------------------------

    // Enable automatic persistence of the current bundle.
    saveSystem: () => {
      set({ isSaved: true });
    },

    // Remove the persisted bundle and reset the store to its initial state.
    clearSavedSystem: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEY);
      }

      set({
        ...initialState,
        isSaved: false,
        checkoutErrorStep: null,
      });
    },

    // Set the bundle step that needs attention during checkout validation.
    setCheckoutErrorStep: (step) => {
      set({ checkoutErrorStep: step });
    },

    // -----------------------------------------
    // NAVIGATION & PLAN ACTIONS
    // -----------------------------------------

    setActiveStep: (step) => {
      set({ activeStep: step });
    },

    setSelectedPlan: (planId) => {
      set({ selectedPlan: planId });
    },

    // -----------------------------------------
    // CAMERA ACTIONS
    // -----------------------------------------

    setSelectedCameras: cameras.set,

    addCamera: (camera) => {
      cameras.add({
        cameraId: camera.cameraId,
        colorName: camera.colorName,
        quantity: camera.quantity,
      });
    },

    removeCamera: (cameraId, colorName) => {
      cameras.remove({ cameraId, colorName, quantity: 0 });
    },

    updateCamera: (cameraId, colorName, quantity) => {
      cameras.update({ cameraId, colorName, quantity: 0 }, quantity);
    },

    // -----------------------------------------
    // SENSOR ACTIONS
    // -----------------------------------------

    setSelectedSensors: sensors.set,

    addSensor: (sensor) => {
      sensors.add({
        sensorId: sensor.sensorId,
        quantity: sensor.quantity,
      });
    },

    removeSensor: (sensorId) => {
      sensors.remove({ sensorId, quantity: 0 });
    },

    updateSensor: (sensorId, quantity) => {
      sensors.update({ sensorId, quantity: 0 }, quantity);
    },

    // -----------------------------------------
    // ACCESSORY ACTIONS
    // -----------------------------------------

    setSelectedAccessories: accessories.set,

    addAccessory: (accessory) => {
      accessories.add({
        accessoryId: accessory.accessoryId,
        variantKey: accessory.variantKey,
        quantity: accessory.quantity,
      });
    },

    removeAccessory: (accessoryId, variantKey) => {
      accessories.remove({ accessoryId, variantKey, quantity: 0 });
    },

    updateAccessory: (accessoryId, variantKey, quantity) => {
      accessories.update(
        { accessoryId, variantKey, quantity: 0 },
        quantity,
      );
    },
  };
});

// =========================================
// AUTO PERSISTENCE SUBSCRIPTION
// =========================================

// Keep localStorage synchronized with the store whenever it changes.
// Persistence starts only after the user explicitly saves the bundle.
useBundleStore.subscribe((state) => {
  if (!state.isSaved || typeof window === "undefined") {
    return;
  }

  // Persist only the bundle data required to restore the user's selections.
  // UI-only state such as checkout errors and isSaved is intentionally excluded.
  const savedData: SavedBundle = {
    version: STORAGE_VERSION,
    savedAt: new Date().toISOString(),

    state: {
      activeStep: state.activeStep,
      selectedPlan: state.selectedPlan,
      selectedCameras: state.selectedCameras,
      selectedSensors: state.selectedSensors,
      selectedAccessories: state.selectedAccessories,
    },
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
  } catch (error) {
    console.error("Failed to save bundle:", error);
  }
});
