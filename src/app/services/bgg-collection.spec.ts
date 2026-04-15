import { TestBed } from '@angular/core/testing';

import { BggCollection } from './bgg-collection';

describe('BggCollection', () => {
  let service: BggCollection;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BggCollection);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
