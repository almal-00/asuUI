import { TestBed } from '@angular/core/testing';

import { OkeiService } from './okei-service';

describe('Okei', () => {
  let service: OkeiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OkeiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
