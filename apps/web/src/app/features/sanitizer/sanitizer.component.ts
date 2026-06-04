import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import type { AnalyzeFileResponse, BackendProvider, SanitizeFileResponse } from '@metadata-sanitizer/shared-types';
import { MetadataApiService } from '../../core/services/metadata-api.service';

type ApiResponse = AnalyzeFileResponse | SanitizeFileResponse;

@Component({
  selector: 'app-sanitizer',
  imports: [JsonPipe, MatButtonModule, MatProgressSpinnerModule, MatRadioModule],
  templateUrl: './sanitizer.component.html',
  styleUrl: './sanitizer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SanitizerComponent {
  readonly backend = signal<BackendProvider>('nest');
  readonly selectedFile = signal<File | null>(null);
  readonly response = signal<ApiResponse | null>(null);
  readonly error = signal<string | null>(null);
  readonly isLoading = signal(false);

  constructor(private readonly metadataApi: MetadataApiService) {}

  onBackendChange(backend: BackendProvider): void {
    this.backend.set(backend);
    this.response.set(null);
    this.error.set(null);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile.set(input.files?.item(0) ?? null);
    this.response.set(null);
    this.error.set(null);
  }

  analyze(): void {
    const file = this.requireFile();
    if (!file) {
      return;
    }

    this.runRequest(() => this.metadataApi.analyzeFile(this.backend(), file));
  }

  sanitize(): void {
    const file = this.requireFile();
    if (!file) {
      return;
    }

    this.runRequest(() => this.metadataApi.sanitizeFile(this.backend(), file));
  }

  private requireFile(): File | null {
    const file = this.selectedFile();

    if (!file) {
      this.error.set('Choose a file before calling the backend.');
    }

    return file;
  }

  private runRequest(requestFactory: () => Observable<ApiResponse>): void {
    this.isLoading.set(true);
    this.error.set(null);

    requestFactory().subscribe({
      next: (response) => {
        this.response.set(response);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set(`Could not reach the selected backend on ${this.backend() === 'nest' ? 'port 3000' : 'port 8080'}.`);
        this.isLoading.set(false);
      }
    });
  }
}
