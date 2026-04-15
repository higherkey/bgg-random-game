import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError, timer } from 'rxjs';
import { catchError, map, switchMap, takeWhile, tap } from 'rxjs/operators';

export interface Game {
  id: string;
  name: string;
  thumbnail: string;
  image: string;
  minPlayers: number;
  maxPlayers: number;
  playTime: number;
  weight: number;
}

@Injectable({
  providedIn: 'root'
})
export class BggCollectionService {
  private http = inject(HttpClient);
  
  // Signals for state management
  collection = signal<Game[]>([]);
  isLoading = signal<boolean>(false);
  isProcessing = signal<boolean>(false);
  error = signal<string | null>(null);

  private readonly STORAGE_KEY = 'bgg_collection_cache';

  constructor() {
    this.loadFromLocalStorage();
  }

  fetchCollection(username: string): Observable<Game[]> {
    this.isLoading.set(true);
    this.isProcessing.set(false);
    this.error.set(null);

    return this.pollCollection(username).pipe(
      tap(games => {
        this.collection.set(games);
        this.saveToLocalStorage(games);
        this.isLoading.set(false);
        this.isProcessing.set(false);
      }),
      catchError(err => {
        this.error.set(err.error?.error || 'Failed to fetch collection');
        this.isLoading.set(false);
        this.isProcessing.set(false);
        return throwError(() => err);
      })
    );
  }

  private pollCollection(username: string): Observable<Game[]> {
    return this.http.get<any>(`/api/collection?username=${encodeURIComponent(username)}`, { observe: 'response' }).pipe(
      switchMap(response => {
        if (response.status === 202) {
          this.isProcessing.set(true);
          // Wait 5 seconds and poll again
          return timer(5000).pipe(
            switchMap(() => this.pollCollection(username))
          );
        }
        return of(response.body as Game[]);
      })
    );
  }

  private saveToLocalStorage(games: Game[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
        timestamp: Date.now(),
        data: games
      }));
    }
  }

  private loadFromLocalStorage(): void {
    if (typeof window !== 'undefined') {
      const cached = localStorage.getItem(this.STORAGE_KEY);
      if (cached) {
        const { data } = JSON.parse(cached);
        this.collection.set(data);
      }
    }
  }

  clearCache(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.STORAGE_KEY);
      this.collection.set([]);
    }
  }
}
