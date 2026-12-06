export const bundleSteps = [
  {
    id: 1,
    key: "cameras",
    title: "Choose your cameras",
    required: true,
    selectionMode: "multi",
    available: true,
  },
  {
    id: 2,
    key: "plan",
    title: "Choose your plan",
    required: true,
    selectionMode: "single",
    available: true,
  },
  {
    id: 3,
    key: "sensors",
    title: "Choose your sensors",
    required: false,
    selectionMode: "multi",
    available: true,
  },
  {
    id: 4,
    key: "extraProtection",
    title: "Add extra protection",
    required: false,
    selectionMode: "multi",
    available: true,
  },
] as const;