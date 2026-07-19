import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Game } from '../../services/bgg-collection';
import { GameBox } from '../game-box/game-box';

@Component({
  selector: 'app-randomizer-stage',
  standalone: true,
  imports: [CommonModule, GameBox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full max-w-2xl mx-auto mt-8 flex flex-col items-center relative z-20">
      
      @if (!winner()) {
        <!-- Spinning State / Trigger -->
        <button 
          (click)="spin()"
          [disabled]="isProcessing() || isSpinning() || games().length === 0"
          class="group relative inline-flex items-center justify-center p-2 mt-4"
        >
          <!-- Focus/Highlight Box -->
          <div class="absolute inset-0 w-full h-full bg-component-yellow rotate-3 rounded-sm opacity-80 group-hover:rotate-6 transition-transform duration-300 ease-out z-0 border border-charcoal/30 shadow-md"></div>
          
          <div class="relative bg-charcoal text-component-yellow font-rulebook font-bold text-3xl px-12 py-6 rounded-sm shadow-xl active:translate-y-1 active:shadow-md transition-all duration-150 border-2 border-charcoal/20 z-10 flex items-center gap-4">
            @if (isSpinning()) {
              <span class="animate-pulse tracking-wide">Scanning the Shelf...</span>
            } @else {
              <span class="tracking-wide">Surprise Me!</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 group-hover:animate-bounce mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            }
          </div>
        </button>
      }

      @if (winner() && !isSpinning()) {
        <!-- The Result / Winner -->
        <div class="w-full card-stock p-8 ambient-shadow relative animate-[slideUp_0.6s_cubic-bezier(0.175,0.885,0.32,1.275)] mt-4 border border-charcoal/10 rounded-sm">
          <!-- "Winner" Paper Tag -->
          <div class="absolute -top-4 -right-4 bg-velvet-purple text-bone-white font-rulebook font-bold text-xl px-6 py-2 rotate-12 shadow-lg border border-charcoal/20 rounded-sm z-30">
            Selected!
          </div>
          
          <div class="flex flex-col sm:flex-row gap-8 items-center">
            <!-- Box placed on table -->
            <div class="w-48 shrink-0 rotate-[-2deg] my-2">
              <app-game-box [game]="winner()!"></app-game-box>
            </div>
            
            <div class="flex flex-col gap-4 text-charcoal flex-1 bg-white/40 p-6 rounded-sm border border-charcoal/5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
              <h2 class="font-rulebook text-3xl sm:text-4xl font-bold leading-tight">{{ winner()!.name }}</h2>
              
              <div class="flex flex-wrap gap-4 font-data mt-2">
                <div class="bg-charcoal/5 px-4 py-2 rounded-sm border border-charcoal/10 shadow-sm">
                  <span class="block text-xs font-bold uppercase tracking-wider text-charcoal/50">Players</span>
                  <span class="text-xl font-bold">{{ winner()!.minPlayers }} - {{ winner()!.maxPlayers }}</span>
                </div>
                <div class="bg-charcoal/5 px-4 py-2 rounded-sm border border-charcoal/10 shadow-sm">
                  <span class="block text-xs font-bold uppercase tracking-wider text-charcoal/50">Details</span>
                  <span class="text-xl font-bold">{{ winner()!.playTime }}<span class="text-sm">m</span>, {{ winner()!.weight | number:'1.1-2'}} Wt</span>
                </div>
              </div>

              <div class="mt-6 pt-6 border-t-2 border-charcoal/10 flex justify-end">
                <button 
                  (click)="spin()"
                  class="font-rulebook text-charcoal border-b-2 border-velvet-purple pb-1 hover:text-velvet-purple hover:border-charcoal transition-colors font-bold text-lg"
                >
                  Spin Another
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(60px) scale(0.9); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
  `]
})
export class RandomizerStage {
  games = input.required<Game[]>();
  isProcessing = input<boolean>(false);

  winner = signal<Game | null>(null);
  isSpinning = signal<boolean>(false);

  spin() {
    if (this.games().length === 0) return;
    
    this.isSpinning.set(true);
    this.winner.set(null);

    // Provide a physical feeling "suspense" duration
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * this.games().length);
      this.winner.set(this.games()[randomIndex]);
      this.isSpinning.set(false);
    }, 1500);
  }
}
