
import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { Theme } from '../services/core/app-state.service';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center gap-2 sm:gap-3">
      <div class="flex items-center gap-1.5 sm:gap-2">
        <label for="theme-select" class="hidden sm:block text-xs app-text-muted">Theme:</label>
        <select 
          id="theme-select"
          aria-label="Diagram theme"
          class="bg-[var(--btn-bg)] border border-[var(--border-color)] rounded-md text-xs min-h-[34px] sm:min-h-[30px] py-1 px-2 text-[var(--text-main)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-secondary)] max-w-[110px] sm:max-w-none transition-colors"
          (change)="onThemeChange($event)"
          [value]="selectedTheme()">
          @for (theme of themes(); track theme) {
            <option [value]="theme">{{ theme.charAt(0).toUpperCase() + theme.slice(1) }}</option>
          }
        </select>
      </div>
  
      <button 
        (click)="openExport.emit()"
        [disabled]="disabledExport()"
        aria-label="Export diagram"
        title="Export diagram"
        class="disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-2.5 sm:px-3 py-1.5 min-h-[34px] sm:min-h-[30px] rounded-md transition-colors shadow-sm shrink-0"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
        <span>Export</span>
      </button>

      @if (isRendering()) {
        <div class="flex items-center space-x-1.5 text-[var(--accent-secondary)] text-xs" aria-live="polite">
          <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="hidden sm:inline">Rendering</span>
        </div>
      }
    </div>
  `
})
export class AppToolbarComponent {
  selectedTheme = input.required<Theme>();
  themes = input.required<readonly Theme[]>();
  isRendering = input.required<boolean>();
  disabledExport = input.required<boolean>();

  themeChange = output<Theme>();
  openExport = output<void>();

  onThemeChange(e: Event) {
    this.themeChange.emit((e.target as HTMLSelectElement).value as Theme);
  }
}
