import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompNameResultSearchMessage } from './comp-name-result-search-message';

describe('CompNameResultSearchMessage', () => {
  let component: CompNameResultSearchMessage;
  let fixture: ComponentFixture<CompNameResultSearchMessage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompNameResultSearchMessage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompNameResultSearchMessage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
