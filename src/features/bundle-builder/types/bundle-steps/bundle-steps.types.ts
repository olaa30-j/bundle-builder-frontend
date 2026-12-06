// ////////////////////// config step props //////////////////////// //
export type BundleStep = 1 | 2 | 3 | 4;

export type SelectionMode = "single" | "multi";

export type BundleStepConfig = {
  id: BundleStep;
  key: "cameras" | "plan" | "sensors" | "extraProtection";
  title: string;
  required: boolean;
  selectionMode: SelectionMode;
  available: boolean;
};