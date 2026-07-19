import { TestBed } from '@angular/core/testing';
import { BggCollectionService } from './bgg-collection';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('BggCollectionService', () => {
  let service: BggCollectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BggCollectionService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(BggCollectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
