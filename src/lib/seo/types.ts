export interface GroundingSource {
  title?: string;
  uri?: string;
}

export type ContentTone = 'conversion' | 'informative' | 'entertaining';
export type ContentLength = 'short' | 'medium' | 'long';

export interface GeneratedBlog {
  title: string;
  content: string;
  metaDescription: string;
  keywords: string[];
  cta: string;
  sources: GroundingSource[];
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  result: GeneratedBlog | null;
}
