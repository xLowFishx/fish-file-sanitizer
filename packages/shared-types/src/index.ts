export type BackendProvider = 'nest' | 'java';

export interface HealthResponse {
  status: 'ok';
  backend: BackendProvider;
}

export interface MetadataItem {
  key: string;
  value: string;
  removable: boolean;
}

export interface AnalyzeFileResponse {
  filename: string;
  backend: BackendProvider;
  metadata: MetadataItem[];
}

export interface SanitizeFileResponse {
  filename: string;
  backend: BackendProvider;
  sanitized: boolean;
  removed: string[];
  notRemoved: string[];
}
