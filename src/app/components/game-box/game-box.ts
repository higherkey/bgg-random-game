import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Game } from '../../services/bgg-collection';

@Component({
  selector: 'app-game-box',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-32 sm:w-40 h-48 sm:h-56 relative group cursor-pointer perspective-[1000px] hover:-translate-y-4 hover:z-20 transition-all duration-300">
      <!-- Box rendering -->
      <div class="w-full h-full relative game-box-shadow rounded-sm overflow-hidden bg-charcoal/80 transition-transform duration-300 border border-charcoal/20 group-hover:shadow-2xl group-hover:rotate-y-[-5deg] group-hover:rotate-x-[5deg]">
        <!-- Box Art -->
        <img [src]="game().thumbnail || game().image" [alt]="game().name" class="w-full h-full object-cover">
        
        <!-- Realistic wear and tear overlay / lighting gradient -->
        <div class="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 pointer-events-none mix-blend-overlay"></div>
        <div class="absolute inset-0 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"></div>

        <!-- Cardboard edge reflection highlight -->
        <div class="absolute top-0 left-0 w-full h-px bg-white/30 backdrop-blur-sm pointer-events-none"></div>
        <div class="absolute top-0 left-0 w-px h-full bg-white/20 backdrop-blur-sm pointer-events-none"></div>
      </div>

      <!-- Player Count Tag (Physical token on hover) -->
      <div class="absolute -bottom-3 -right-3 bg-component-yellow text-charcoal font-bold font-data text-xs px-2 py-1 rounded-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 rotate-3 z-30 border border-charcoal/20 pointer-events-none">
        {{game().minPlayers}}-{{game().maxPlayers}} <span class="text-[0.65rem] tracking-tight">PLAYERS</span>
      </div>
    </div>
  `
})
export class GameBox {
  game = input.required<Game>();
}
