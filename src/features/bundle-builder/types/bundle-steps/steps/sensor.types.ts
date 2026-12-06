export type SensorSpecs = {
  range?: string;
  batteryLife?: string;
  connectivity?: string;
  backupBattery?: string;
  siren?: string;
  packSize?: number;
  mounting?: string;
  tempAccuracy?: string;
  humidityRange?: string;
  waterResistance?: string;
  detection?: string;
};

export type Sensor = {
  id: string;
  name: string;
  badge: string | null;
  description: string;
  mainPrice: number;
  discountPrice: number | null;
  quantity: number;
  maxQuantity: number;
  requiresHub?: boolean;
  isFreeWithSensors?: boolean;
  isRequired?: boolean;
  specs: SensorSpecs;
};