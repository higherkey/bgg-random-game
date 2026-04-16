import { Component, ChangeDetectionStrategy, output, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-xl mx-auto w-full relative z-20">
      <div class="card-stock rounded-sm p-6 sm:p-8 ambient-shadow relative rotate-[-1deg] hover:rotate-0 hover:-translate-y-1 transition-transform duration-300 border border-charcoal/5">
        
        <h2 class="text-3xl font-rulebook font-bold text-charcoal mb-6 border-b-2 border-charcoal/20 pb-2">Player Setup</h2>
        
        <div class="flex flex-col gap-4">
          <div class="flex flex-col gap-1">
            <label class="font-bold text-sm tracking-widest uppercase text-charcoal/70">BGG Username</label>
            <div class="flex gap-4">
              <input 
                type="text" 
                [(ngModel)]="username"
                (keyup.enter)="onSubmit()"
                class="flex-1 bg-transparent border-b-2 border-charcoal/30 text-xl font-bold py-2 px-1 focus:outline-none focus:border-velvet-purple transition-colors placeholder:text-charcoal/30 text-charcoal uppercase"
                placeholder="Name"
              >
              <button 
                (click)="onSubmit()"
                [disabled]="isLoading() || !username()"
                class="bg-charcoal text-bone-white font-bold px-6 py-2 rounded-sm shadow-[0_4px_0_theme(colors.velvet-purple)] active:shadow-[0_0px_0_theme(colors.velvet-purple)] active:translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm hover:bg-velvet-purple focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-velvet-purple"
              >
                Fetch
              </button>
            </div>
          </div>
        </div>

        @if (error()) {
          <div class="mt-4 p-3 bg-red-100 text-red-800 border-l-4 border-red-800 font-bold text-sm">
            {{ error() }}
          </div>
        }
      </div>
    </div>
  `
})
export class UserInput {
  isLoading = input<boolean>(false);
  error = input<string | null>(null);
  fetch = output<string>();

  username = model('');

  onSubmit() {
    if (this.username() && !this.isLoading()) {
      this.fetch.emit(this.username());
    }
  }
}
