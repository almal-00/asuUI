import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentsFound } from './components-found';

describe('ComponentsFound', () => {
  let component: ComponentsFound;
  let fixture: ComponentFixture<ComponentsFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentsFound]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentsFound);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
