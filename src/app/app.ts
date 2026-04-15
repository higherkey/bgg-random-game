import { Component, inject, OnInit } from '@angular/core';
import { BggCollectionService } from './services/bgg-collection';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-bgg-orange p-8 font-mono">
      <div class="max-w-4xl mx-auto bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-8">
        <h1 class="text-4xl font-black mb-4 uppercase">BGG Random Game</h1>
        <p class="text-xl mb-8">PHASE 1: INFRASTRUCTURE TEST</p>

        <div class="flex gap-4 mb-8">
          <input 
            #usernameInput
            type="text" 
            placeholder="BGG USERNAME" 
            class="border-4 border-black p-4 flex-grow font-bold uppercase"
          >
          <button 
            (click)="fetch(usernameInput.value)"
            class="bg-black text-white px-8 py-4 font-bold hover:bg-white hover:text-black hover:border-black border-4 border-black transition-colors"
          >
            FETCH
          </button>
        </div>

        @if (bgg.isLoading()) {
          <div class="p-4 bg-yellow-200 border-4 border-black mb-4 animate-pulse font-bold uppercase">
            @if (bgg.isProcessing()) {
              BGG IS PACKING YOUR BOXES (PROCESSING)...
            } @else {
              FETCHING FROM PROXY...
            }
          </div>
        }

        @if (bgg.error()) {
          <div class="p-4 bg-red-500 text-white border-4 border-black mb-4 font-bold uppercase">
            ERROR: {{ bgg.error() }}
          </div>
        }

        @if (bgg.collection().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            @for (game of bgg.collection().slice(0, 10); track game.id) {
              <div class="border-4 border-black p-4 bg-white flex gap-4 items-center">
                <img [src]="game.thumbnail" class="w-16 h-16 object-cover border-2 border-black" alt="">
                <div>
                  <h3 class="font-bold uppercase line-clamp-1">{{ game.name }}</h3>
                  <p class="text-sm uppercase">{{ game.minPlayers }}-{{ game.maxPlayers }} PLAYERS</p>
                </div>
              </div>
            }
          </div>
          <p class="mt-4 font-bold italic uppercase">...AND {{ bgg.collection().length - 10 }} MORE GAMES</p>
        }
      </div>
    </div>
  `,
})
export class AppComponent implements OnInit {
  bgg = inject(BggCollectionService);

  ngOnInit() {
    console.log('Phase 1 Infrastructure Active (SPA Mode)');
  }

  fetch(username: string) {
    if (!username) return;
    this.bgg.fetchCollection(username).subscribe();
  }
}
