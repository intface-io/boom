export interface ModelArchitecture {
  input_modalities: string[];
  output_modalities: string[];
  tokenizer: string;
  instruct_type?: string;
}

export interface ModelTopProvider {
  is_moderated: boolean;
  context_length: number;
  max_completion_tokens: number;
}

export interface ModelPricing {
  prompt: string;
  completion: string;
  image?: string;
  request?: string;
  web_search?: string;
  internal_reasoning?: string;
  input_cache_read?: string;
  input_cache_write?: string;
}

export interface Model {
  id: string;
  name: string;
  created: number;
  description: string;
  architecture: ModelArchitecture;
  top_provider: ModelTopProvider;
  pricing: ModelPricing;
  canonical_slug: string;
  context_length: number;
  hugging_face_id: string;
  per_request_limits: null;
  supported_parameters: string[];
}

export interface ModelsResponse {
  data: Model[];
}
