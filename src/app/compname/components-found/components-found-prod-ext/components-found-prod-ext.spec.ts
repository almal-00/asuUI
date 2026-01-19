import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentsFoundProdExt } from './components-found-prod-ext';

describe('ComponentsFoundProdExt', () => {
  let component: ComponentsFoundProdExt;
  let fixture: ComponentFixture<ComponentsFoundProdExt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentsFoundProdExt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentsFoundProdExt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
