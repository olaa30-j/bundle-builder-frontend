import type { CamerasResponse } from "../types/bundle-steps/steps";

export const getCameras = async (): Promise<CamerasResponse> => {
  const response = await fetch("https://bundle-builder-backend-az1z-lime.vercel.app/api/products");

  if (!response.ok) {
    throw new Error("Failed to fetch cameras");
  }

  return response.json();
};                               