import { TestBed } from '@angular/core/testing';

import { ProdSiteService } from './prod-site-service';

describe('ProdSiteService', () => {
  let service: ProdSiteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProdSiteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
