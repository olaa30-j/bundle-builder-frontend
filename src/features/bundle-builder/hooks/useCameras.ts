import { useQuery } from "@tanstack/react-query";
import { getCameras } from "../api/cameraApi";

export const useCameras = () => {
  return useQuery({
    queryKey: ["cameras"],
    queryFn: getCameras,
  });
};