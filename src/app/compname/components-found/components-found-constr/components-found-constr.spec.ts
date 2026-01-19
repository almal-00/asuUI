import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentsFoundConstr } from './components-found-constr';

describe('ComponentsFoundConstr', () => {
  let component: ComponentsFoundConstr;
  let fixture: ComponentFixture<ComponentsFoundConstr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentsFoundConstr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentsFoundConstr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
