import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BggCollectionService } from './services/bgg-collection';
import { TableSurface } from './components/table-surface/table-surface';
import { UserInput } from './components/user-input/user-input';
import { CollectionShelf } from './components/collection-shelf/collection-shelf';
import { RandomizerStage } from './components/randomizer-stage/randomizer-stage';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TableSurface, UserInput, CollectionShelf, RandomizerStage],
  template: `
    <app-table-surface>
      
      <!-- Top Section: Input -->
      <app-user-input 
        [isLoading]="bgg.isLoading()" 
        [error]="bgg.error()"
        (fetch)="onFetch($event)">
      </app-user-input>

      <!-- Middle Section: Collection Shelf -->
      @if (bgg.collection().length > 0) {
        <app-collection-shelf [games]="bgg.collection()"></app-collection-shelf>
        
        <!-- Bottom Section: Randomizer -->
        <app-randomizer-stage 
          [games]="bgg.collection()"
          [isProcessing]="bgg.isProcessing()">
        </app-randomizer-stage>
      }

      @if (bgg.isProcessing()) {
        <div class="text-center font-rulebook text-xl text-bone-white/80 animate-pulse mt-8">
          Dusting off the boxes... (BGG is gathering your collection)
        </div>
      }

    </app-table-surface>
  `,
})
export class AppComponent {
  bgg = inject(BggCollectionService);

  onFetch(username: string) {
    if (!username) return;
    this.bgg.fetchCollection(username).subscribe();
  }
}

