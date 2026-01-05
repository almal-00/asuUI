import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompNameSearch } from './comp-name-search';

describe('CompNameSearch', () => {
  let component: CompNameSearch;
  let fixture: ComponentFixture<CompNameSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompNameSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompNameSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
