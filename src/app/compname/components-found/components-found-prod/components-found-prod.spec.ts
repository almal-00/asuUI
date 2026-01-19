import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentsFoundProd } from './components-found-prod';

describe('ComponentsFoundProd', () => {
  let component: ComponentsFoundProd;
  let fixture: ComponentFixture<ComponentsFoundProd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentsFoundProd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentsFoundProd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
