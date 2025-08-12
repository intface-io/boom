"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { MessageCircleMore } from "lucide-react";
import { type Model } from "@/lib/models-data";
import { useGetAllModels } from "@/queries/get-all-models";
import { Button } from "@/components/ui/button";

export default function ModelDetailPage() {
  const params = useParams();
  // Handle catch-all segments: modelId will be an array of strings
  const modelIdArray = params.modelId as string[] | undefined;
  const modelId = modelIdArray ? modelIdArray.join("/") : "";

  // Use TanStack Query to get all models
  const {
    data: models = [],
    isLoading: loading,
    error: queryError,
  } = useGetAllModels();

  // Find the specific model from the loaded data
  const model = React.useMemo(() => {
    const foundModel = models.find(
      (m: Model) => m.id === decodeURIComponent(modelId)
    );
    return foundModel || null;
  }, [models, modelId]);

  // Determine error state
  const error = queryError
    ? "Failed to load model information"
    : !loading && !model
    ? "Model not found"
    : null;

  // If no model ID, show placeholder
  if (!modelId) {
    return (
      <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
              Browse available models
            </h2>
            <p className="text-gray-500 dark:text-gray-500">
              Select a model from the sidebar to view its details and
              capabilities.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-6"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !model) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-600">{error || "Model not found"}</p>
        </div>
      </div>
    );
  }

  const formatPrice = (price: string) => {
    const num = parseFloat(price);
    if (num === 0) return "Free";
    if (num < 0.000001) return `$${(num * 1000000).toFixed(2)}/1M tokens`;
    if (num < 0.001) return `$${(num * 1000).toFixed(2)}/1K tokens`;
    return `$${num.toFixed(6)}/token`;
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl mt-20">
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{model.name}</h1>
            <p className="text-gray-600 text-lg">{model.description}</p>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <Link href={`/chat/${modelId}`} className="">
            <Button variant="outline">
              <MessageCircleMore className="w-4 h-4" />
              Start Chat
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
