import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentInSavedListIn } from './component-in-saved-list-in';

describe('ComponentInSavedListIn', () => {
  let component: ComponentInSavedListIn;
  let fixture: ComponentFixture<ComponentInSavedListIn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentInSavedListIn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentInSavedListIn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
