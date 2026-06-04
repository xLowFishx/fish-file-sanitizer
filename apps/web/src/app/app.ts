import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SanitizerComponent } from './features/sanitizer/sanitizer.component';

@Component({
  selector: 'app-root',
  imports: [SanitizerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {}
