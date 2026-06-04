import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import type { AnalyzeFileResponse, BackendProvider, SanitizeFileResponse } from '@metadata-sanitizer/shared-types';

const API_BASE_URLS: Record<BackendProvider, string> = {
  nest: 'http://localhost:3000',
  java: 'http://localhost:8080'
};

@Injectable({ providedIn: 'root' })
export class MetadataApiService {
  constructor(private readonly http: HttpClient) {}

  analyzeFile(backend: BackendProvider, file: File): Observable<AnalyzeFileResponse> {
    return this.http.post<AnalyzeFileResponse>(`${API_BASE_URLS[backend]}/files/analyze`, this.toFormData(file));
  }

  sanitizeFile(backend: BackendProvider, file: File): Observable<SanitizeFileResponse> {
    return this.http.post<SanitizeFileResponse>(`${API_BASE_URLS[backend]}/files/sanitize`, this.toFormData(file));
  }

  private toFormData(file: File): FormData {
    const formData = new FormData();
    formData.append('file', file);

    return formData;
  }
}
