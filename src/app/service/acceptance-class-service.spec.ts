import { TestBed } from '@angular/core/testing';

import { AcceptanceClassService } from './acceptance-class-service';

describe('AcceptanceClassService', () => {
  let service: AcceptanceClassService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcceptanceClassService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
