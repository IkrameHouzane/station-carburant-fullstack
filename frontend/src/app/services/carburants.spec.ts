import { TestBed } from '@angular/core/testing';

import { Carburants } from './carburants';

describe('Carburants', () => {
  let service: Carburants;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Carburants);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
