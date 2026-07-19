import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Game } from '../../services/bgg-collection';
import { GameBox } from '../game-box/game-box';

@Component({
  selector: 'app-collection-shelf',
  standalone: true,
  imports: [CommonModule, GameBox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full relative z-10 my-4">
      <h3 class="text-bone-white font-rulebook text-2xl font-bold mb-4 drop-shadow-md px-4 sm:px-0">Your Collection ({{games().length}})</h3>
      
      <!-- Actual shelf rendering -->
      <div class="relative w-full overflow-hidden pb-12 pt-4">
        <!-- The physical wooden shelf plank beneath the games -->
        <div class="absolute bottom-10 left-0 w-full h-4 bg-charcoal/80 rounded-sm shadow-xl z-0 border-t border-bone-white/10"></div>
        
        <!-- Horizontally scrolling games -->
        <div class="flex gap-4 overflow-x-auto pb-8 pt-2 px-8 snap-x snap-mandatory relative z-10 scrollbar-hide" style="scrollbar-width: none;">
          @for (game of games(); track game.id) {
            <div class="snap-center shrink-0">
              <app-game-box [game]="game"></app-game-box>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class CollectionShelf {
  games = input.required<Game[]>();
}
