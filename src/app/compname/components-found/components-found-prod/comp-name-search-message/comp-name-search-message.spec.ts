import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompNameSearchMessage } from './comp-name-search-message';

describe('CompNameSearchMessage', () => {
  let component: CompNameSearchMessage;
  let fixture: ComponentFixture<CompNameSearchMessage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompNameSearchMessage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompNameSearchMessage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
