import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Okei } from './okei-list';

describe('Okei', () => {
  let component: Okei;
  let fixture: ComponentFixture<Okei>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Okei]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Okei);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
