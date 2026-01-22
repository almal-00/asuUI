import { TestBed } from '@angular/core/testing';

import { CompNameFoundFormService } from './comp-name-found-form-service';

describe('CompNameFoundFormService', () => {
  let service: CompNameFoundFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompNameFoundFormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
