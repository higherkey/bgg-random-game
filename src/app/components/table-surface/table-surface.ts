import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-table-surface',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen w-full relative felt-texture py-8 px-4 sm:px-8">
      <div class="max-w-[1400px] mx-auto h-full flex flex-col gap-12 relative z-10">
        <ng-content></ng-content>
      </div>
      <!-- Ambient light effect -->
      <div class="fixed top-0 left-0 w-full h-full pointer-events-none bg-[radial-gradient(ellipse_at_top_center,_rgba(255,255,255,0.05)_0%,_rgba(0,0,0,0.4)_100%)] z-0"></div>
    </div>
  `
})
export class TableSurface {}
