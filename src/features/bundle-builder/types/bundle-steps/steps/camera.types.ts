export type CameraColor = {
  name: string;
  value: string;
};

export type CameraVariant = {
  color: CameraColor;
  imageUrl: string;
  mainPrice: number;
  discountPrice: number | null;
  quantity: number;
  discountPercent?: number;
};

export type CameraProduct = {
  _id: string;
  name: string;
  description: string;
  quantity?: number;
  imageUrl: string;
  mainPrice?: number;
  discountPrice: number | null;
  variants: CameraVariant[];
  createdAt: string;
  updatedAt: string;
  __v?: number;
};

export type CamerasResponse = {
  success: boolean;
  results: number;
  data: CameraProduct[];
};