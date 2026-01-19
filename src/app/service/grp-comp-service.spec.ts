import { TestBed } from '@angular/core/testing';

import { GrpCompService } from './grp-comp-service';

describe('GrpCompService', () => {
  let service: GrpCompService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GrpCompService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
