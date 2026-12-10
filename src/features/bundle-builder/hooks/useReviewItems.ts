import {
  extraProtectionData,
  sensorsData,
} from "../../../data/bundle-steps";

import { useBundleStore } from "../store/bundleStore";

import type {
  CameraProduct,
  ExtraProtection,
  Sensor,
} from "../types/bundle-steps/steps";

import { getProductPricing } from "../utils/product.utils";
import { useCameras } from "./useCameras";

export function useReviewItems() {
  const { data, isPending, isError, error } = useCameras();

  const cameraProducts: CameraProduct[] = data?.data ?? [];

  const {
    selectedPlan,
    selectedCameras,
    selectedSensors,
    selectedAccessories,
  } = useBundleStore();

  // Cameras
  const cameraItems = selectedCameras
    .map((selected) => {
      const product = cameraProducts.find(
        (item) => item._id === selected.cameraId
      );

      if (!product) return null;

      const variant = product.variants?.find(
        (item) => item.color.name === selected.colorName
      );

      const pricing = variant
        ? getProductPricing({
            mainPrice: variant.mainPrice,
            discountPrice: variant.discountPrice,
            discountPercent: variant.discountPercent,
          })
        : getProductPricing({
            mainPrice: product.mainPrice ?? 0,
            discountPrice: product.discountPrice,
          });

      return {
        selected,
        product,
        image: variant?.imageUrl ?? product.imageUrl,
        pricing,
        maxQuantity: variant?.quantity ?? product.quantity ?? 0,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  // Sensors
  const sensorItems = selectedSensors
    .map((selected) => {
      const product = (sensorsData as Sensor[]).find(
        (item) => item.id === selected.sensorId
      );

      if (!product) return null;

      const isFree = product.freeWithPlans === selectedPlan;

      const pricing = getProductPricing({
        mainPrice: product.mainPrice,
        discountPrice: isFree ? 0 : product.discountPrice ?? null,
      });

      return {
        selected,
        product,
        pricing,
        isFree,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  // Accessories
  const accessoryItems = selectedAccessories
    .map((selected) => {
      const product = (extraProtectionData as ExtraProtection[]).find(
        (item) => item.id === selected.accessoryId
      );

      if (!product) return null;

      const variant = product.variants?.find(
        (item) => `${item.name}:${item.value}` === selected.variantKey
      );

      const pricing = variant
        ? getProductPricing({
            mainPrice: variant.mainPrice,
            discountPrice: variant.discountPrice,
            discountPercent: variant.discountPercent,
          })
        : getProductPricing({
            mainPrice: product.mainPrice ?? 0,
            discountPrice: product.discountPrice ?? null,
          });

      return {
        selected,
        product,
        variant,
        pricing,
        maxQuantity: variant?.quantity ?? product.quantity ?? 0,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  // Total pricing
  const allItems = [
    ...cameraItems,
    ...sensorItems,
    ...accessoryItems,
  ];

  const totalOriginalPrice = allItems.reduce(
    (total, item) =>
      total + item.pricing.originalPrice * item.selected.quantity,
    0
  );

  const totalFinalPrice = allItems.reduce(
    (total, item) =>
      total + item.pricing.finalPrice * item.selected.quantity,
    0
  );

  const totalSavings = Math.max(
    0,
    totalOriginalPrice - totalFinalPrice
  );

  return {
    cameraItems,
    sensorItems,
    accessoryItems,

    totalOriginalPrice,
    totalFinalPrice,
    totalSavings,

    isPending,
    isError,
    error,
  };
}