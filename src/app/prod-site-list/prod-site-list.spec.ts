import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdSiteList } from './prod-site-list';

describe('ProdSiteList', () => {
  let component: ProdSiteList;
  let fixture: ComponentFixture<ProdSiteList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdSiteList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdSiteList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
