import { useQuery } from "@tanstack/react-query";
import type { Model, ModelsResponse } from "@/lib/models-data";

export async function fetchModels(): Promise<Model[]> {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models");
    if (!response.ok) {
      throw new Error("Failed to fetch models");
    }
    const data: ModelsResponse = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching models:", error);
    return [];
  }
}

export function useGetAllModels() {
  return useQuery({
    queryKey: ["models"],
    queryFn: fetchModels,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
